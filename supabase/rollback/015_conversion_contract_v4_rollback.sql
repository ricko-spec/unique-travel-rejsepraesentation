-- ============================================================================
-- ROLLBACK for migration 015 (Issue #98), IKKE en migration.
-- ============================================================================
-- Køres kun efter Rickos eksplicitte godkendelse og SAMMEN med en rollback af
-- app-koden til CONTRACT_VERSION = 3. Sænker singleton og default 4 → 3.
-- Rækker skrevet under v4 genskrives under v3 ved næste sync (samme klasser).
-- Afbryder, hvis en sync-kørsel er i gang.
-- ============================================================================
begin;

do $$
begin
  if exists (select 1 from public.conversion_sync_runs where status = 'RUNNING' and lease_expires_at > now()) then
    raise exception 'CONVERSION_015_ROLLBACK_SYNC_RUN_IN_PROGRESS';
  end if;
end;
$$;

alter table public.conversion_measurement_state alter column contract_version set default 3;

update public.conversion_measurement_state
   set contract_version = 3
 where id = 1
   and contract_version = 4;

comment on column public.conversion_measurement_state.contract_version is
  'Skal være lig runtime CONTRACT_VERSION i src/lib/conversion/contract.ts (pt. 3, løftet af migration 014). Uoverensstemmelse ⇒ sync afvises (CONTRACT_VERSION_MISMATCH).';

commit;
