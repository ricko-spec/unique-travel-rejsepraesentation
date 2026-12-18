# CHECKPOINT

> Kort hand-off til næste session — **overskrives** ved meningsfulde milepæle (se `docs/WORKING_MODE.md` §5).
> Ikke en anmodning om godkendelse. Operationel status (hvad er live) står i `docs/STATUS.md`.

**Sidst opdateret:** 2026-12-09 (PR #103, #104 og #105 merget; migration 015 og 016 live)

## Branch / HEAD

- **Production `main`:** `14a8abd` (PR #102, områdeguide i rejseplanen). Forrige: `93f31df` (PR #97).
- **Merget 2026-12-02 med Rickos OK:** #99 (drift-diagnose), #100 (docs/roller), #102 (områdeguide Japan).
- **Merget derefter med Rickos OK:** #103, #104 (kontrakt v4 + migration 015), #105 (hærdning + migration 016).
- **Merget 2026-12-08 med Rickos OK:** #106 (no-store i konverteringssync), #107 (lokale fontfiler).
- **Konverteringssync:** `SUCCEEDED` 2026-12-09 03:50 UTC (første siden 22/10).

## Production-tilstand (read-only, 2026-12-01)

`conversion_measurement_state`: `ACTIVE`, kontrakt 3, start 2026-09-28. 35 sync-kørsler i alt
(20 `SUCCEEDED`, 15 `FAILED`). Sidste `SUCCEEDED` 2026-10-22 03:50 UTC; sidste kørsel 2026-11-07
(`CONTRACT_DRIFT`). Appen i øvrigt i normal drift. Vercel: Hobby-plan, ingen log-historik ud over 1 time.

## Næste handling

Se `docs/STATUS.md` § Næste handling. Ingen manuel sync, ingen HubSpot-/DB-write, ingen merge uden
Rickos eksplicitte OK.
