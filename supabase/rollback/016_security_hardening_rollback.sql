-- ROLLBACK for migration 016, IKKE en migration. Kun efter Rickos godkendelse.
-- Brug kun ved driftsfejl efter 016.
begin;
grant execute on function public.increment_rate_limit(text, timestamptz) to public, anon, authenticated;
drop index if exists public.profiles_advisor_match_name_unique;
commit;
