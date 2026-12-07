// increment_rate_limit må kun kaldes af service_role.
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { PGlite } from "@electric-sql/pglite";
import { describe, expect, it } from "vitest";

const ROOT = join(__dirname, "..", "..");
const SQL_005 = readFileSync(join(ROOT, "supabase", "005_rate_limits.sql"), "utf8");
const SQL_016 = readFileSync(join(ROOT, "supabase", "016_security_hardening.sql"), "utf8");
const ROLES = `
  create role anon nologin; create role authenticated nologin; create role service_role nologin bypassrls;
  grant usage on schema public to anon, authenticated, service_role;
  alter default privileges in schema public grant all on functions to anon, authenticated, service_role;
`;
const can = async (db: PGlite, role: string) =>
  (await db.query<{ ok: boolean }>(`select has_function_privilege('${role}', 'public.increment_rate_limit(text, timestamptz)', 'EXECUTE') ok`)).rows[0].ok;

describe("migration 016: rate-limit-funktionen er lukket for offentlige roller", () => {
  it("før: anon kan kalde den; efter: kun service_role", { timeout: 120_000 }, async () => {
    const db = new PGlite();
    await db.exec(ROLES);
    await db.exec(SQL_005);
    expect(await can(db, "anon")).toBe(true);
    const grants = SQL_016.split("\n").filter((l) => /^(revoke|grant) execute on function public\.increment_rate_limit/.test(l)).join("\n");
    expect(grants.split("\n")).toHaveLength(2);
    await db.exec(grants);
    expect(await can(db, "anon")).toBe(false);
    expect(await can(db, "authenticated")).toBe(false);
    expect(await can(db, "service_role")).toBe(true);
  });

  it("har dublet-guard før det unikke index på rådgivernavn", () => {
    const guard = SQL_016.indexOf("SECURITY_016_DUPLICATE_ADVISOR_MATCH_NAME");
    const index = SQL_016.indexOf("create unique index if not exists profiles_advisor_match_name_unique");
    expect(guard).toBeGreaterThan(0);
    expect(index).toBeGreaterThan(guard);
    expect(SQL_016).toMatch(/lower\(btrim\(advisor_match_name\)\)/);
  });
});
