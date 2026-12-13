-- ============================================================================
-- ROLLBACK for migration 017, IKKE en migration.
-- ============================================================================
-- Køres kun efter Rickos eksplicitte godkendelse og SAMMEN med en rollback af
-- app-koden til CONTRACT_VERSION = 4. Sænker singleton og default 5 → 4.
-- Rækker skrevet under v5 genskrives under v4 ved næste sync (samme klasser).
-- Afbryder, hvis en sync-kørsel er i gang.
-- ============================================================================
begin;

do $$
begin
  if exists (select 1 from public.conversion_sync_runs where status = 'RUNNING' and lease_expires_at > now()) then
    raise exception 'CONVERSION_017_ROLLBACK_SYNC_RUN_IN_PROGRESS';
  end if;
end;
$$;

alter table public.conversion_measurement_state alter column contract_version set default 4;

update public.conversion_measurement_state
   set contract_version = 4
 where id = 1
   and contract_version = 5;

comment on column public.conversion_measurement_state.contract_version is
  'Skal være lig runtime CONTRACT_VERSION i src/lib/conversion/contract.ts (pt. 4, løftet af migration 015). Uoverensstemmelse ⇒ sync afvises (CONTRACT_VERSION_MISMATCH).';

commit;
