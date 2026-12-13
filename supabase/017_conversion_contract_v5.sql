-- ============================================================================
-- Migration 017: konverteringsmålingens kontraktversion 4 → 5
-- ============================================================================
-- Baggrund: AI Booker (unique-travel-concierge, D-023) har 2026-12-11/12
-- tilføjet HubSpot-stagen "Møde booket (AI)" (1512591884) mellem "Lead (Aktive)"
-- og "Skal screenes". Siden fejler sync lukket med CONTRACT_DRIFT
-- (stage_unknown_live). Runtime-kontrakten i src/lib/conversion/contract.ts er nu v5.
--
-- Hvorfor en aktiv måling må løftes: den nye stage er PRE_QUOTE og åben; alle
-- øvrige stages har samme id, label, lukke-flag og klasse (kun displayOrder er
-- rykket). Klassifikationen af eksisterende rækker er uændret. Næste sync
-- genskriver alle observerede deals under v5.
--
-- Ingen DDL på data, ingen sletning. Kører i én transaktion. Idempotent: en
-- allerede løftet række (5) røres ikke. Afbryder, hvis en sync-kørsel er i gang.
-- Rollback: supabase/rollback/017_conversion_contract_v5_rollback.sql (sammen
-- med rollback af app-koden).
-- ============================================================================
begin;

do $$
begin
  if to_regclass('public.conversion_measurement_state') is null
     or to_regprocedure('public.conversion_commit_sync_run_v3(uuid, bigint, integer, timestamptz, boolean, jsonb)') is null then
    raise exception 'CONVERSION_017_REQUIRES_014';
  end if;
  if exists (select 1 from public.conversion_measurement_state where contract_version not in (4, 5)) then
    raise exception 'CONVERSION_017_UNEXPECTED_CONTRACT_VERSION';
  end if;
  if exists (select 1 from public.conversion_sync_runs where status = 'RUNNING' and lease_expires_at > now()) then
    raise exception 'CONVERSION_017_SYNC_RUN_IN_PROGRESS';
  end if;
end;
$$;

alter table public.conversion_measurement_state alter column contract_version set default 5;

update public.conversion_measurement_state
   set contract_version = 5
 where id = 1
   and contract_version = 4;

comment on column public.conversion_measurement_state.contract_version is
  'Skal være lig runtime CONTRACT_VERSION i src/lib/conversion/contract.ts (pt. 5, løftet af migration 017). Uoverensstemmelse ⇒ sync afvises (CONTRACT_VERSION_MISMATCH).';

commit;
