// Issue #98: migration 015 (kontrakt 3 → 4) kørt mod RIGTIG Postgres (pglite)
// oven på 013 + 014, inkl. en AKTIV måling med eksisterende v3-rækker.
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { PGlite } from "@electric-sql/pglite";
import { describe, expect, it } from "vitest";
import { CONTRACT_VERSION } from "./contract";

const ROOT = join(__dirname, "..", "..", "..");
const SQL_013 = readFileSync(join(ROOT, "supabase", "013_conversion_measurement.sql"), "utf8");
const SQL_014 = readFileSync(join(ROOT, "supabase", "014_conversion_post_enrollment_v3.sql"), "utf8");
const SQL_015 = readFileSync(join(ROOT, "supabase", "015_conversion_contract_v4.sql"), "utf8");
const SQL_015_RB = readFileSync(join(ROOT, "supabase", "rollback", "015_conversion_contract_v4_rollback.sql"), "utf8");
const ROLES = `
  create role anon nologin; create role authenticated nologin; create role service_role nologin bypassrls;
  grant usage on schema public to anon, authenticated, service_role;
  alter default privileges in schema public grant all on tables to anon, authenticated, service_role;
  alter default privileges in schema public grant all on functions to anon, authenticated, service_role;
  alter default privileges in schema public grant all on sequences to anon, authenticated, service_role;
`;
const TIMEOUT = 120_000;
const T0 = new Date(Date.now() - 2 * 86_400_000);
const T1 = new Date(Date.now() - 60_000);
const key = (n: number) => n.toString(16).padStart(64, "0");
const row = (n: number, at: Date, version: number) => ({
  deal_key: key(n), booking_match_key: null, first_seen_at: T0.toISOString(), last_observed_at: at.toISOString(),
  first_qualified_observation_at: null, exposure_group: null, exposure_frozen_at: null, eligibility_status: "ELIGIBLE_PENDING",
  exclusion_reason: null, booking_conflict_detected_at: null, outcome_status: "NOT_BOOKED", first_booked_at: null,
  lost_observed_at: null, outcome_conflict_observed_at: null, contract_version: version,
});

async function activeV3WithRows(): Promise<PGlite> {
  const db = new PGlite();
  await db.exec(ROLES);
  await db.exec(SQL_013);
  await db.exec(SQL_014);
  await db.exec("insert into public.conversion_measurement_state (id) values (1)");
  await db.exec("update public.conversion_measurement_state set status = 'ACTIVE'");
  await sync(db, T0, [row(1, T0, 3), row(2, T0, 3)], 3, true);
  return db;
}

async function sync(db: PGlite, at: Date, rows: object[], version: number, baseline = false) {
  await db.exec("set role service_role");
  try {
    const b = await db.query<{ run_id: string; sync_generation: number }>("select * from public.conversion_begin_sync_run($1, 600)", [version]);
    const { run_id, sync_generation } = b.rows[0];
    try {
      return (await db.query("select * from public.conversion_commit_sync_run_v3($1,$2,$3,$4,$5,$6::jsonb)", [run_id, sync_generation, version, at.toISOString(), baseline, JSON.stringify(rows)])).rows[0];
    } catch (e) {
      await db.query("select public.conversion_fail_sync_run($1, 'COMMIT_REJECTED')", [run_id]);
      throw e;
    }
  } finally {
    await db.exec("reset role");
  }
}
const state = async (db: PGlite) => (await db.query<{ contract_version: number; status: string }>("select contract_version, status from public.conversion_measurement_state")).rows[0];
const versions = async (db: PGlite) => (await db.query<{ v: number }>("select contract_version v from public.conversion_deal_cohort order by deal_key")).rows.map((r) => r.v);

describe("migration 015: kontrakt 3 → 4 på en aktiv måling", () => {
  it("runtime-kontrakten er mindst 4", () => expect(CONTRACT_VERSION).toBeGreaterThanOrEqual(4));

  it("løfter singleton og default til 4, rører ikke status eller rækker, og er idempotent", { timeout: TIMEOUT }, async () => {
    const db = await activeV3WithRows();
    await db.exec(SQL_015);
    expect(await state(db)).toEqual({ contract_version: 4, status: "ACTIVE" });
    expect(await versions(db)).toEqual([3, 3]);
    const def = await db.query<{ column_default: string }>("select column_default from information_schema.columns where table_name='conversion_measurement_state' and column_name='contract_version'");
    expect(def.rows[0].column_default).toBe("4");
    await db.exec(SQL_015);
    expect(await state(db)).toEqual({ contract_version: 4, status: "ACTIVE" });
  });

  it("efter 015 afvises v3-kørsler, og en v4-kørsel genskriver eksisterende v3-rækker", { timeout: TIMEOUT }, async () => {
    const db = await activeV3WithRows();
    await db.exec(SQL_015);
    await expect(sync(db, T1, [row(1, T1, 3)], 3)).rejects.toThrow(/CONTRACT_VERSION_MISMATCH/);
    await sync(db, T1, [row(1, T1, 4), row(2, T1, 4), row(3, T1, 4)], 4);
    expect(await versions(db)).toEqual([4, 4, 4]);
  });

  it("afbryder hvis en sync-kørsel er i gang (ingen ændring)", { timeout: TIMEOUT }, async () => {
    const db = await activeV3WithRows();
    await db.exec("set role service_role");
    await db.query("select * from public.conversion_begin_sync_run(3, 600)");
    await db.exec("reset role");
    await expect(db.exec(SQL_015)).rejects.toThrow(/CONVERSION_015_SYNC_RUN_IN_PROGRESS/);
    await db.exec("rollback").catch(() => undefined);
    expect((await state(db)).contract_version).toBe(3);
  });

  it("rollback sænker til 3 igen", { timeout: TIMEOUT }, async () => {
    const db = await activeV3WithRows();
    await db.exec(SQL_015);
    await db.exec(SQL_015_RB);
    expect(await state(db)).toEqual({ contract_version: 3, status: "ACTIVE" });
  });
});
