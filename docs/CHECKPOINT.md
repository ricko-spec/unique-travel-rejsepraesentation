# CHECKPOINT

> Kort hand-off til næste session — **overskrives** ved meningsfulde milepæle (se `docs/WORKING_MODE.md` §5).
> Ikke en anmodning om godkendelse. Operationel status (hvad er live) står i `docs/STATUS.md`.

**Sidst opdateret:** 2026-12-01 (projektoverdragelse til Claude som projektleder; P0-diagnose)

## Branch / HEAD

- **Production `main`:** `93f31dfb0f885b0ac111c0e68b0387a9dc0b63f7` (merge af PR #97, 2026-10-30).
- **Åbne PR'er:** #99 `fix/conversion-drift-diagnostics` (drift-årsag, Issue #98) og denne docs-PR.
  Head-SHA og CI står i PR'erne. **Intet merget.**

## Production-tilstand (read-only, 2026-12-01)

`conversion_measurement_state`: `ACTIVE`, kontrakt 3, start 2026-09-28. 35 sync-kørsler i alt
(20 `SUCCEEDED`, 15 `FAILED`). Sidste `SUCCEEDED` 2026-10-22 03:50 UTC; sidste kørsel 2026-11-07
(`CONTRACT_DRIFT`). Appen i øvrigt i normal drift. Vercel: Hobby-plan, ingen log-historik ud over 1 time.

## Næste handling

Se `docs/STATUS.md` § Næste handling. Ingen manuel sync, ingen HubSpot-/DB-write, ingen merge uden
Rickos eksplicitte OK.
