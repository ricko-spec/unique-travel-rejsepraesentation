# AGENTS.md — fælles agent-regler

Gælder for ALLE AI-agenter der arbejder på dette projekt: Claude (projektleder), Claude Code
og evt. ChatGPT som second opinion. Ved konflikt mellem denne fil og andre projekt-/repo-instruktioner vinder
denne fil inden for projektets arbejdsregler. System-, platform- og sikkerhedsregler går
altid forud. Kilder: `docs/PROJECT_PROFILE.md` (tilstand) og `docs/SYSTEM-ARKITEKTUR.md` (teknik).

## Roller

| Rolle | Ansvar |
|---|---|
| **Ricko** | Produktejer. Eneste der godkender merge, deploy og beslutninger markeret KRÆVER RICKO |
| **Claude (projektleder)** | Siden 2026-12-01: plan, prioritering, issues, specs, status til Ricko. Kører implementeringen via Claude Code (kode, tests, PR'er) — merger og deployer aldrig uden Rickos OK |
| **Claude Code** | Implementering: kode, migrationer, checks, preview-deploys via branch-push. Se `CLAUDE.md` |
| **ChatGPT** | Ikke længere i loopet (projektledelse overdraget til Claude 2026-12-01). Kan bruges som uafhængig second opinion efter Rickos valg |
| **Mille** | Drift af destinationsbilleder (eneste bruger af upload-flowet). Ikke en agent |

## Opgavegrundlag og token-disciplin

- En **GitHub issue eller PR er opgavens grundlag** — undgå store copy/paste-prompts uden om GitHub.
- Ved sessionstart: læs `docs/STATUS.md` + den aktuelle issue/PR + de filer opgaven navngiver.
  **Scan ikke hele repoet** "for en sikkerheds skyld" — issue/PR-scopet afgrænser hvad der skal læses.
- Stop og spørg Ricko frem for at gætte videre, og frem for at gentage samme check eller
  handling uden ny information (se Stopbetingelser nedenfor).

## Kapitel-arbejdsform

Større opgaver køres som ét kapitel med ét resultat og én samlet leverance (analyse → implementering → tests →
rettelser → aflevering), med samlet behandling af reviewfund og checkpoints ved milepæle. Se
**`docs/WORKING_MODE.md`**. Arbejdsformen ændrer ikke stop- og godkendelsesreglerne i denne fil.

## Git-regler

1. **`main` = production.** Hvert push til main er en produktionsudgivelse (Vercel auto-deploy).
2. Alt arbejde sker på **feature-branches** fra opdateret `main`, i **git worktrees** —
   Desktop-checkoutet (`feature/individuelle-logins-profiles`) røres ikke.
3. Flow: branch → commits → push → Vercel-preview → **Rickos eksplicitte OK** → fast-forward-merge
   (foretrukket) → evt. branch-oprydning. Ingen merge uden OK. Ingen force-push til main.
4. `stash@{0}` ("image-library WIP") bevares indtil Ricko beslutter andet. Slet ikke branches
   uden eksplicit besked.
5. Commit-beskeder på dansk, beskrivende, med scope-prefix (`feat:`, `fix:`, `docs:`, `chore:`).

## Data- og adgangsgrænser

- Detaljeret matrix: `docs/ACCESS_MATRIX.md`. Kort version:
- **Preview-deploys deler production-DB og -Storage.** Alt du skriver via preview er ægte data.
- Projektets Supabase (`iunixfpthdftmkgpugex`) indeholder **Unique Travel-kundedata**
  (rejsende-navne, rejseplaner). Læs kun hvad opgaven kræver; kundedata må aldrig ende i
  repo, commits, logs, dokumenter eller chat-output ud over det nødvendige.
- **Forbudt for alle agenter:** THF/Unique Travels interne systemer — SharePoint, VPN,
  mail, fællesdrev. Ingen undtagelser; bed Ricko om evt. materiale derfra.
- **Secrets** (`ANTHROPIC_API_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, anon-nøgle, adgangskoder)
  må ALDRIG logges, printes, committes eller citeres — heller ikke delvist. Env-var-NAVNE er OK.
- Repoet er **public** — alt der committes er offentligt. Ingen screenshots, PDF'er eller kundedata.

## Databaseændringer

- Ny DDL = ny nummereret migrationsfil (`supabase/009_*.sql` og frem), idempotent, kørt live og
  committet **i samme ombæring** sammen med `node scripts/check-schema-drift.mjs --update-baseline`.
- Kendt blind vinkel: Storage-bucket-config fanges ikke af drift-tjekket — dokumentér bucket-ændringer
  eksplicit i commit + `docs/DECISIONS.md`.
- Ingen destruktive DB-operationer (DROP/DELETE/TRUNCATE på data) uden Rickos eksplicitte OK.

## Testkrav

**Vitest-suiten findes og skal køres** (`npm test` = `vitest run`, >130 tests i `src/lib/*.test.ts`).
Testniveau afhænger af ændringstype (docs-only → lib/logik → komponent/route → DB) — se
`docs/TESTING.md` for den præcise matrix, så fuld build/browsermatrix ikke køres uden grund.

## Stopbetingelser — stop og spørg Ricko når:

- En handling er svær at rulle tilbage (merge til main, DB-skema, sletning af data/branches/stash)
- En designbeslutning ikke er dækket af opgaven eller `docs/DECISIONS.md`
- Noget i virkeligheden modsiger dokumentationen eller opgavebeskrivelsen
- En opgave kræver adgang uden for `docs/ACCESS_MATRIX.md`
- Et check fejler og årsagen ikke er entydig
- Punkter markeret **KRÆVER RICKO** i roadmap/beslutningslog berøres

## Sandhedshierarki

Koden på `origin/main` > den levende DB > `docs/SYSTEM-ARKITEKTUR.md` > øvrige docs > hukommelse.
Verificér før du påstår. Opdatér dokumentationen når virkeligheden har ændret sig — i samme branch.
