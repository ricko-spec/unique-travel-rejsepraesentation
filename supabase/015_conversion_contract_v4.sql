-- ============================================================================
-- Migration 015 (Issue #98): konverteringsmålingens kontraktversion 3 → 4
-- ============================================================================
-- Baggrund: Unique Travel omlagde i HubSpot (mellem 22. og 23. okt. 2026) trinene
-- FØR tilbud ("Forsøgt kontaktet (1)/(2)" og "Følg op" fjernet; "Skal screenes",
-- "Afventer svar" og "Lead klar / godkendt" tilføjet; "Assigned" flyttet). Siden
-- har hver sync fejlet lukket med CONTRACT_DRIFT. Runtime-kontrakten i
-- src/lib/conversion/contract.ts er nu v4.
--
-- Hvorfor en aktiv måling må løftes: kun PRE_QUOTE-stages er ændret. Alle
-- QUOTE_OR_LATER- og udfaldsstages har samme id, label, lukke-flag og klasse,
-- så klassifikationen af eksisterende rækker (skrevet under v3) er uændret.
-- Næste sync genskriver alle observerede deals under v4.
--
-- Ingen DDL på data, ingen sletning. Kører i én transaktion. Idempotent: en
-- allerede løftet række (4) røres ikke. Afbryder, hvis en sync-kørsel er i gang.
-- Rollback: supabase/rollback/015_conversion_contract_v4_rollback.sql (sammen
-- med rollback af app-koden).
-- ============================================================================
begin;

do $$
begin
  if to_regclass('public.conversion_measurement_state') is null
     or to_regprocedure('public.conversion_commit_sync_run_v3(uuid, bigint, integer, timestamptz, boolean, jsonb)') is null then
    raise exception 'CONVERSION_015_REQUIRES_014';
  end if;
  if exists (select 1 from public.conversion_measurement_state where contract_version not in (3, 4)) then
    raise exception 'CONVERSION_015_UNEXPECTED_CONTRACT_VERSION';
  end if;
  if exists (select 1 from public.conversion_sync_runs where status = 'RUNNING' and lease_expires_at > now()) then
    raise exception 'CONVERSION_015_SYNC_RUN_IN_PROGRESS';
  end if;
end;
$$;

alter table public.conversion_measurement_state alter column contract_version set default 4;

update public.conversion_measurement_state
   set contract_version = 4
 where id = 1
   and contract_version = 3;

comment on column public.conversion_measurement_state.contract_version is
  'Skal være lig runtime CONTRACT_VERSION i src/lib/conversion/contract.ts (pt. 4, løftet af migration 015). Uoverensstemmelse ⇒ sync afvises (CONTRACT_VERSION_MISMATCH).';

commit;
