import { NextResponse } from "next/server";
import { z } from "zod";
import { getSupabaseAnon, getSupabaseService } from "@/lib/supabase/server";
import { checkRateLimit } from "@/lib/rate-limit";
import { writeAudit, requestMeta } from "@/lib/audit";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const bodySchema = z.object({ email: z.string().email() });

// Svaret er ALTID det samme uanset om kontoen findes — ingen email-enumeration.
const GENERIC_MESSAGE =
  "Hvis kontoen findes, er der sendt en mail med et nulstillingslink.";

// Sender Supabase password-recovery-mail ("Glemt adgangskode?" på login-siden).
// Kræver ikke login. redirect_to peger på /admin/reset-password og SKAL stå i
// Supabase Auth' Redirect URL-allowlist — ellers falder GoTrue tilbage til
// Site URL og linket lander forkert.
export async function POST(req: Request) {
  const json = await req.json().catch(() => null);
  const parsed = bodySchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json({ error: "Indtast en gyldig email" }, { status: 400 });
  }
  const email = parsed.data.email.trim().toLowerCase();

  const { ip } = requestMeta();
  const service = getSupabaseService();

  // Samme budget som login (10 / 15 min pr. IP) — recovery-mails er ellers en
  // gratis spam-/probe-flade.
  const rl = await checkRateLimit(`recovery:${ip}`);
  if (!rl.allowed) {
    const minutes = Math.max(1, Math.ceil(rl.retryAfterSeconds / 60));
    return NextResponse.json(
      { error: `For mange forsøg. Prøv igen om ${minutes} minutter.` },
      { status: 429 },
    );
  }

  // aldrig Origin-headeren. Production bruger
  // en fast admin-origin; preview/lokal bruger deploymentets egen URL.
  const origin = recoveryRedirectOrigin(process.env.VERCEL_ENV, req.url);
  const { error } = await getSupabaseAnon().auth.resetPasswordForEmail(email, {
    redirectTo: `${origin}/admin/reset-password`,
  });
  if (error) {
    console.error("[recovery] resetPasswordForEmail error:", error.message);
    // Supabase' mail-rate-limit er PROJEKT-global (indbygget SMTP: 2 mails/
    // time) og siger intet om hvorvidt kontoen findes — den må derfor gerne
    // vises ærligt. Alle andre fejl (fx user not found) forbliver generisk
    // succes, så endpointet ikke kan bruges til email-enumeration.
    const isEmailRateLimit =
      error.status === 429 ||
      ("code" in error && error.code === "over_email_send_rate_limit") ||
      /email rate limit/i.test(error.message);
    if (isEmailRateLimit) {
      return NextResponse.json(
        {
          error:
            "Der er sendt for mange nulstillingsmails lige nu. Prøv igen om lidt, eller kontakt Ricko.",
        },
        { status: 429 },
      );
    }
  }

  await writeAudit(service, {
    actor: `admin:${email}`,
    action: "password_recovery_requested",
    resource: "password",
    metadata: { attempt_count: rl.attempts },
  });

  return NextResponse.json({ ok: true, message: GENERIC_MESSAGE });
}

const PRODUCTION_ADMIN_ORIGIN = "https://rejseplaner.uniquetravel.dk";

function recoveryRedirectOrigin(vercelEnv: string | undefined, requestUrl: string): string {
  return vercelEnv === "production" ? PRODUCTION_ADMIN_ORIGIN : new URL(requestUrl).origin;
}
