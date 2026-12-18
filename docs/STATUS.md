# STATUS

> Læs denne før hver arbejdsrunde. Kort og operationel — fuld PR-historik står i GitHub
> (lukkede PR'er, commits, diffs), ikke her. Opdatér ved hvert milepæl.
> Sidst opdateret: **2026-12-09** (projektleder: Claude, overdraget fra ChatGPT 2026-12-01)

## Nu

- **Production (`main` @ `93f31df`, merge af PR #97, 2026-10-30):** Vision 2.0 fase 1–5, Vision 3.0
  Fase 1B/1C/2/3/4, analyseområdet `/admin/brug` (PR #93), flerdages safari i dagsprogram (PR #95) og
  korrekt Merpris/Besparelse/Prisforskel (PR #97) er live. Verificér altid mod
  [commits på main](https://github.com/ricko-spec/unique-travel-rejsepraesentation/commits/main) og
  [Vercel-deploys](https://vercel.com/unique-travel/unique-travel-rejsepraesentation/deployments).
- **Live 2026-12-02 (`main` @ `14a8abd`):** PR #99 (kategorisk drift-årsag i konverteringssync),
  PR #100 (docs/roller) og PR #102 (**Områdeguide Japan**, Issue #101). Japan-rejseplaner viser nu
  "Om <område>" under hotelpunktet i rejseplanen for 24 godkendte områder (godkendt af Christian og
  Mille). Hotelafsnittet er uændret. Ét mellemliggende production-deploy fejlede på et midlertidigt
  Google Fonts-hentefejl i `next/font`; næste deploy med samme kode blev READY.
- **Brug (read-only, 2026-12-01):** appen bruges dagligt — 34–43 nye rejser/uge i november. DB: 10
  profiler, 611 rejser, 17 destinationer.
- **Konverteringsmåling kører igen** ([Issue #98](https://github.com/ricko-spec/unique-travel-rejsepraesentation/issues/98)):
  to årsager. (1) HubSpots pre-quote-stages blev omlagt 22.-23. okt.: rettet med kontrakt v4
  (PR #104) og migration 015. (2) Cron-routen fik svar fra Next.js' data cache (overlever deploys),
  også for RPC'er via POST, så kørslen ramte aldrig DB'en: rettet med no-store (PR #106).
  Første `SUCCEEDED` siden 22/10: 2026-12-09 03:50 UTC, 3.573 deals observeret, kontrakt 4.
  Kendt hul: deals der fik tilbud og lukkede mellem 23/10 og 9/12 er ikke med.
- **Skrifttyper (PR #107, 2026-12-08):** production viste Times 2.-8. dec. (fejlet Google
  Fonts-hent + genbrugt build-cache). Fontfiler ligger nu i `src/fonts` (next/font/local).
- **Dagligt driftstjek:** planlagt opgave hver morgen 06:23 (production, fonte, cron, deploys,
  runtime-fejl, Supabase-advisors); mail til Ricko kun ved problemer.
- **Hærdning (2026-12-07, PR #105 + migration 016, live):** strammere EXECUTE-grants på
  rate-limit-funktionen, unikt `advisor_match_name`, entydigt rådgivermatch, færre bookingnumre i
  logs/audit, fast recovery-origin i production.
- **P1 — kontaktknap mangler for kunder:** `ContactCTA` vises kun, når rejsens rådgiver matcher en
  profil med e-mail. Pr. 2026-12-01 har **2 sælgerprofiler intet `advisor_match_name`**, så **61
  rejser fra de sidste 60 dage vises uden kontaktmulighed**; yderligere 126 rejser mangler telefon
  (tre profiler uden telefonnummer). Match sker kun ved parse — eksisterende rejser kræver
  `scripts/backfill-advisor-contacts.mjs` (dry-run først; `--apply` = production-write, kræver OK).
- **Kendt driftsopfølgning:** production UI-smoketest af Vision 3.0 Fase 1C–4 er stadig ikke udført.
  Rejser med flerdages safari fra før PR #95 kan kræve manuel genbehandling.

Gate-historikken for konverteringsmålingen (Gate A → D) står i Issues #78, #80, #84, #86, #89 og
de tilhørende `docs/VISION-3.0-PHASE-5-*`-filer — den gentages ikke her.

## Seneste 3 relevante ændringer

1. **PR #97 (merget 2026-10-30, Issue #96):** hotelalternativ-noter klassificeres korrekt som
   Merpris/Besparelse; uklar retning ⇒ Prisforskel. Retter også eksisterende rejser i visningslaget.
2. **PR #95 (merget, Issue #94):** flerdages safari/rundrejse med underhoteller forsvinder ikke
   længere fra dagsprogrammet. Ældre rejser kan kræve genbehandling.
3. **PR #91 + #93 (merget):** daglig cron til konverteringssync (`vercel.json`, 03:00 UTC) og
   `/admin/brug` med fanerne Kundeadfærd, Intern brug og Konvertering.

Fuld historik: [lukkede/merged PR'er på GitHub](https://github.com/ricko-spec/unique-travel-rejsepraesentation/pulls?q=is%3Apr+is%3Amerged).

## Åbne beslutninger / risici

- **Vercel-projektet ligger på Hobby-planen** (verificeret 2026-12-01): runtime-logs gemmes kun 1
  time, cron-timing er upræcis og kan springes over ved forbrugsgrænser, og Hobby er efter Vercels
  vilkår til ikke-kommerciel brug. Beslutning om Pro: **KRÆVER RICKO**.
- **`main` har ingen branch protection** (verificeret 2026-12-01) — "ingen merge uden OK" er kun
  procesbåret. Aktivering (kræv PR + grøn CI): **KRÆVER RICKO**.

- **Preview deler production-DB/-Storage** — al preview-test rører ægte data.
- **Vercel preview er bag Vercel Authentication (SSO)** — render-verifikation sker lokalt
  (mod prod-DB) eller på production efter merge.
- **Storage bucket-config uden for drift-tjekket** (kendt blind vinkel).
- Repo er public — secrets/kundedata-disciplin er procesbåret, ikke teknisk håndhævet.
- **Drift-kontrollen kørte som MCP-ækvivalent** (samme `schema_snapshot()` + kanonisk sammenligning),
  fordi agentens worktree ikke har `.env.local`. Backup/PITR-status var ikke synlig for agenten
  (samme forbehold som Gate B2; migrationen er additiv og tabellerne tomme).
- **GitHub Actions (PR #81):** `.github/workflows/ci.yml` kører test, typecheck, lint og build på
  pull requests (`contents: read`, ingen secrets, ingen deploy). Findes på `main` siden PR #81.
- **Privacy-beslutning (Ricko, 2026-09-24):** risikoen ved sent opdagede delte bookingreferencer i
  konverteringsmålingen er accepteret for den interne admin-visning — se `docs/DECISIONS.md`.
- Øvrige åbne beslutninger (KRÆVER RICKO): `docs/DECISIONS.md` § Åbne beslutninger.
  Prioriteret backlog: `docs/ROADMAP.md`.

## Drift (ingen kode)

- Mille: opret Japan/Kenya/Mauritius-destinationer + billeder i production.

## Næste handling

1. **Ricko:** kør `scripts/operator/Get-ConversionStageMetadata.ps1` (read-only, kræver ny
   godkendelse jf. ACCESS_MATRIX) og tjek Vercel → Settings → Cron Jobs + Usage (Issue #98).
2. **Ricko:** review/merge af PR #99 (drift-diagnose).
3. **Sælgere:** udfyld rådgivernavn, telefon og navn på `/admin/profil`; derefter backfill-dry-run
   og — med OK — `--apply`.
4. Beslutninger: Vercel Pro, branch protection på `main`.
