-- ============================================================================
-- Migration 016: hærdning af grants og rådgivermatch (2026-12-07)
-- ============================================================================
-- 1) Stram EXECUTE-grants på rate-limit-funktionen, så kun service_role
--    (serverkoden i src/lib/rate-limit.ts) kan kalde den.
-- 2) Unikt, case-insensitivt index på profiles.advisor_match_name, så
--    rådgivermatch altid er entydigt. Guard afbryder hvis der findes dubletter.
--
-- Ingen sletning af data. Idempotent. Kører i én transaktion.
-- Rollback: supabase/rollback/016_security_hardening_rollback.sql
-- ============================================================================
begin;

revoke execute on function public.increment_rate_limit(text, timestamptz) from public, anon, authenticated;
grant execute on function public.increment_rate_limit(text, timestamptz) to service_role;

do $$
begin
  if exists (
    select 1 from public.profiles
     where nullif(btrim(advisor_match_name), '') is not null
     group by lower(btrim(advisor_match_name))
    having count(*) > 1
  ) then
    raise exception 'SECURITY_016_DUPLICATE_ADVISOR_MATCH_NAME';
  end if;
end;
$$;

create unique index if not exists profiles_advisor_match_name_unique
  on public.profiles (lower(btrim(advisor_match_name)))
  where nullif(btrim(advisor_match_name), '') is not null;

commit;
