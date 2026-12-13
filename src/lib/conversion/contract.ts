// Vision 3.0 Fase 5, Gate B (Issue #80) — versioneret pipeline-/stage-/felt-
// kontrakt. Bindende fakta fra Gate A (Issue #78, PR #79), gentages IKKE som
// ny beslutning her — kun kodet som konstanter, så en fremtidig ændring i
// HubSpot (nyt stage-id, ny pipeline) bliver en eksplicit, versioneret
// kontraktdrift-hændelse (fail-closed sync), ikke en stille fejlklassifikation.
//
// CONTRACT_VERSION bumpes når og kun når et af felterne herunder ændres.
// conversion_measurement_state.contract_version SKAL være lig denne værdi —
// ellers afviser både sync-motoren og commit-RPC'en kørslen
// (CONTRACT_VERSION_MISMATCH). Enhver deal-række og sync-kørsel gemmer den
// kontraktversion den blev skrevet under.
//
// v2 (PR #81 review-runde 1): kvalifikation er et AKTUELT snapshot af dealens
// stage (ingen historisk dealstage-rekonstruktion — Gate A: UNUSABLE), og
// udfaldet følger den eksplicitte sandhedstabel i `classifyOutcomeSignal`.
// v3 (Gate C1, Issue #84): komplet stagekontrakt for alle 18 live-stages med
// forventet lukke-flag; nye klasser OUTCOME_WITHOUT_QUOTE_EVIDENCE og
// CLOSED_NO_QUOTE. Production-DB'ens default er bevidst stadig 2, så enhver
// non-dry-run fejler lukket (CONTRACT_VERSION_MISMATCH) indtil en senere,
// separat reviewet aktiveringsgate løfter versionen.
// v4 (Issue #98, 2026-12-07): Unique Travel omlagde i HubSpot (mellem 22. og 23.
// okt. 2026) trinene FØR tilbud: "Forsøgt kontaktet (1)", "Forsøgt kontaktet (2)"
// og "Følg op" er fjernet; "Skal screenes", "Afventer svar" og "Lead klar /
// godkendt" er tilføjet; "Assigned" er flyttet fra plads 1 til 4. Verificeret
// mod live-metadata (Get-ConversionStageMetadata.ps1, kørt af Ricko 2026-12-07).
// Alle tre nye stages er PRE_QUOTE og åbne; QUOTE_OR_LATER- og udfaldsstages er
// uændrede, så klassifikationen af eksisterende kohorterækker er uændret.
// Migration 015 løfter conversion_measurement_state.contract_version 3 → 4.
// v5 (2026-12-13): AI Booker (repo unique-travel-concierge, beslutning D-023) har
// tilføjet stage "Møde booket (AI)" (1512591884) mellem "Lead (Aktive)" og
// "Skal screenes". Den er åben og før tilbud (PRE_QUOTE); alle senere stages er
// rykket én plads ned i displayOrder, men har uændret id, label, lukke-flag og
// klasse. Verificeret mod live-metadata via Data Hub (HubSpot metadata discovery,
// run 49109763682, 2026-12-13). Migration 017 løfter contract_version 4 → 5.

export const CONTRACT_VERSION = 5;

/** Unique Travels HubSpot deal-pipeline. Live-bekræftet, Gate A §3.1 og Gate C1. */
export const HUBSPOT_PIPELINE_ID = "754595640";

/** "Tilbud sendt" — første kvalificerende punkt for tilbudskohorten. */
export const STAGE_QUOTE_SENT = "1098732868";

/**
 * "Opdateret tilbud" — tilbud eller senere; starter ALDRIG en ny kohorte og
 * nulstiller ALDRIG kohortestart eller eksponering (terminal tilstand i
 * reduceren + DB-trigger).
 */
export const STAGE_UPDATED_QUOTE = "1169407502";

/**
 * Hvordan en AKTUEL dealstage fortolkes (v3, Gate C1). Afgøres udelukkende af
 * dealens stage på observationstidspunktet — aldrig af historik.
 *
 *  - PRE_QUOTE: åben; tilbud endnu ikke sendt. Deal forbliver ELIGIBLE_PENDING.
 *  - QUOTE_OR_LATER: "Tilbud sendt"/"Opdateret tilbud". Første prospektive
 *    observation her optager dealen (kohortestart = observationen).
 *  - OUTCOME_WITHOUT_QUOTE_EVIDENCE: en senere fase eller et udfald (solgt,
 *    billetter, afslag, aflyst, på rejse, hjemvendt) — åben ELLER lukket — der
 *    IKKE beviser, at "Tilbud sendt" er observeret. En ny eller pending deal,
 *    der første gang ses her, udelukkes (EXCLUDED/
 *    CLOSED_BEFORE_QUALIFIED_OBSERVATION) og optages aldrig. (Erstatter v2's
 *    CLOSED_AMBIGUOUS, som kun kunne udtrykke lukkede stages.)
 *  - CLOSED_NO_QUOTE: lukket UDEN tilbud (Screenet, Dubletter, Test Leads). Ved
 *    baseline PRE_START_EXISTING; derefter ELIGIBLE_PENDING — optages aldrig på
 *    denne stage alene, kun hvis dealen senere observeres i QUOTE_OR_LATER.
 */
export type StageClass = "PRE_QUOTE" | "QUOTE_OR_LATER" | "OUTCOME_WITHOUT_QUOTE_EVIDENCE" | "CLOSED_NO_QUOTE";

/**
 * Én stage i kontrakten: klasse + den live-metadata, klassen er begrundet i.
 * `closed` (= metadata.isClosed), `label` (sammenlignes normaliseret),
 * `displayOrder` og `archived` verificeres alle mod live — en omdøbt, flyttet
 * eller (af)arkiveret stage er kontraktdrift, fordi klassifikationen (fx
 * "før Tilbud sendt" ⇒ PRE_QUOTE) bygger på netop navn og placering.
 */
export type StageContractEntry = {
  class: StageClass;
  closed: boolean;
  label: string;
  displayOrder: number;
  archived: boolean;
  /** Sand for Dubletter/Test Leads: en ALLEREDE optaget deal, der ses her, markeres INVALIDATED_DUPLICATE_OR_TEST. */
  invalidatesEnrollment?: true;
};

/** Én live-stage, som adapteren leverer den (kun de felter kontrakten verificerer). */
export type LiveStage = { id: string; closed: boolean; label: string; displayOrder: number; archived: boolean };

export type PipelineStageContract = {
  pipelineId: string;
  /** `true` når HVER live-stage er klassificeret. `false` ⇒ enhver sync fejler lukket (CONTRACT_INCOMPLETE). */
  complete: boolean;
  stages: Readonly<Record<string, StageContractEntry>>;
};

/**
 * v3: komplet klassifikation af alle 18 (v5: 19) live-stages i pipeline 754595640
 * (read-only metadata hentet af Ricko 2026-09-25, Issue #84). `closed` er
 * stagens metadata.isClosed; hver deals hs_is_closed skal matche den, og den
 * live stage-liste (id, closed, normaliseret label, displayOrder, archived)
 * skal matche kontrakten 1:1 — ellers kontraktdrift (Codex-review 5318246169). Vurderingen pr. stage er dokumenteret i
 * docs/VISION-3.0-PHASE-5-GATE-C1.md.
 */
export const PIPELINE_STAGE_CONTRACT: PipelineStageContract = {
  pipelineId: HUBSPOT_PIPELINE_ID,
  complete: true,
  stages: {
    "1098732865": { class: "PRE_QUOTE", closed: false, label: "Lead (Aktive)", displayOrder: 0, archived: false },
    "1512591884": { class: "PRE_QUOTE", closed: false, label: "Møde booket (AI)", displayOrder: 1, archived: false },
    "1465224523": { class: "PRE_QUOTE", closed: false, label: "Skal screenes", displayOrder: 2, archived: false },
    "1465224524": { class: "PRE_QUOTE", closed: false, label: "Afventer svar", displayOrder: 3, archived: false },
    "1465224525": { class: "PRE_QUOTE", closed: false, label: "Lead klar / godkendt", displayOrder: 4, archived: false },
    "1098732866": { class: "PRE_QUOTE", closed: false, label: "Assigned", displayOrder: 5, archived: false },
    "1098732867": { class: "PRE_QUOTE", closed: false, label: "Lav tilbud", displayOrder: 6, archived: false },
    [STAGE_QUOTE_SENT]: { class: "QUOTE_OR_LATER", closed: false, label: "Tilbud sendt", displayOrder: 7, archived: false },
    [STAGE_UPDATED_QUOTE]: { class: "QUOTE_OR_LATER", closed: false, label: "Opdateret tilbud", displayOrder: 8, archived: false },
    "1098732870": { class: "OUTCOME_WITHOUT_QUOTE_EVIDENCE", closed: true, label: "Solgt", displayOrder: 9, archived: false },
    "1419023367": { class: "OUTCOME_WITHOUT_QUOTE_EVIDENCE", closed: true, label: "Solgt (I andet bookingnr.)", displayOrder: 10, archived: false },
    "1407668785": { class: "OUTCOME_WITHOUT_QUOTE_EVIDENCE", closed: true, label: "Billetter sendt", displayOrder: 11, archived: false },
    "1354831680": { class: "OUTCOME_WITHOUT_QUOTE_EVIDENCE", closed: true, label: "Afslag (Alle)", displayOrder: 12, archived: false },
    "1386314544": { class: "CLOSED_NO_QUOTE", closed: true, label: "Screenet", displayOrder: 13, archived: false },
    "1110279229": { class: "OUTCOME_WITHOUT_QUOTE_EVIDENCE", closed: false, label: "På rejse", displayOrder: 14, archived: false },
    "1110279231": { class: "OUTCOME_WITHOUT_QUOTE_EVIDENCE", closed: false, label: "Hjemvendt", displayOrder: 15, archived: false },
    "1110279230": { class: "OUTCOME_WITHOUT_QUOTE_EVIDENCE", closed: true, label: "Aflyst rejse (Alle)", displayOrder: 16, archived: false },
    "1110279232": { class: "CLOSED_NO_QUOTE", closed: true, label: "Dubletter", displayOrder: 17, archived: false, invalidatesEnrollment: true },
    "1110279233": { class: "CLOSED_NO_QUOTE", closed: true, label: "Test Leads", displayOrder: 18, archived: false, invalidatesEnrollment: true },
  },
};

/**
 * Normaliseret stage-label til sammenligning: Unicode NFC, trim og sammenfoldet
 * whitespace. Store/små bogstaver bevares bevidst (en ændring er fail-closed).
 */
export function normalizeStageLabel(label: string): string {
  return label.normalize("NFC").replace(/\s+/gu, " ").trim();
}

/**
 * Intern konsistens: PRE_QUOTE skal være åben, CLOSED_NO_QUOTE lukket, mindst én
 * QUOTE_OR_LATER; labels ikke-tomme og unikke (normaliseret); displayOrder
 * unikke heltal ≥ 0.
 */
export function stageContractViolation(c: PipelineStageContract): string | null {
  const entries = Object.values(c.stages);
  const labels = new Set<string>();
  const orders = new Set<number>();
  for (const e of entries) {
    if (e.class === "PRE_QUOTE" && e.closed) return "pre_quote_must_be_open";
    if (e.class === "CLOSED_NO_QUOTE" && !e.closed) return "closed_no_quote_must_be_closed";
    const label = typeof e.label === "string" ? normalizeStageLabel(e.label) : "";
    if (label === "") return "label_missing";
    if (labels.has(label)) return "label_duplicate";
    labels.add(label);
    if (!Number.isInteger(e.displayOrder) || e.displayOrder < 0) return "display_order_invalid";
    if (orders.has(e.displayOrder)) return "display_order_duplicate";
    orders.add(e.displayOrder);
    if (typeof e.archived !== "boolean") return "archived_invalid";
  }
  if (c.complete && !entries.some((e) => e.class === "QUOTE_OR_LATER")) return "no_qualifying_stage";
  return null;
}

/** TravelWire-bookingnummer-property. Semantik live-bekræftet, Gate A §3.1. */
export const BOOKING_NUMBER_PROPERTY = "unique_travel_bookingno";

/**
 * UT's eget salgs-status-felt — den ENESTE kilde til "Booket" (Gate A §3.1/§5:
 * "kun overgangen til det UT-ejede solgt/booket-signal tæller som Booket",
 * bevidst IKKE dealstage og derfor heller ikke `hs_is_closed_won`, som HubSpot
 * afleder af dealstage).
 */
export const DEAL_STATUS_PROPERTY = "unique_travel_dealstatus";
export const BOOKED_DEAL_STATUS_VALUES: readonly string[] = ["Solgt", "Billetter sendt"];

/** HubSpots egne tekniske lukke-flag — bruges KUN til datakvalitet (tabt/konflikt), aldrig til Booket. */
export const HUBSPOT_CLOSED_PROPERTY = "hs_is_closed";
export const HUBSPOT_CLOSED_WON_PROPERTY = "hs_is_closed_won";

/** "Solgt (andet booking nr.)": salget er registreret på et andet bookingnummer — uafklaret, aldrig BOOKED/NOT_BOOKED. */
export const OTHER_REFERENCE_DEAL_STATUS = "Solgt (andet booking nr.)";

export type OutcomeSignal =
  | { kind: "valid"; booked: boolean; lostObserved: boolean; conflict: boolean; otherReferenceUnresolved: boolean }
  | { kind: "contract-drift" };

/**
 * Sandhedstabellen for udfald (én definition — migrationen, runbook og ADR
 * henviser hertil):
 *
 * | dealstatus i BOOKED_DEAL_STATUS_VALUES | hs_is_closed | hs_is_closed_won | Resultat                                    |
 * |----------------------------------------|--------------|------------------|---------------------------------------------|
 * | ja                                     | true         | true             | BOOKED                                      |
 * | ja                                     | false        | false            | BOOKED (UT-status er autoritativ)           |
 * | ja                                     | true         | false            | BOOKED + outcome-konflikt (datakvalitet)    |
 * | nej                                    | false        | false            | NOT_BOOKED (åben)                           |
 * | nej                                    | true         | false            | NOT_BOOKED + tabt/afvist (datakvalitet)     |
 * | nej                                    | true         | true             | NOT_BOOKED + outcome-konflikt (datakvalitet)|
 * | —                                      | false        | true             | umulig kombination ⇒ kontraktdrift (sync fejler lukket) |
 * | "Solgt (andet booking nr.)"            | vilkårlig    | vilkårlig        | UAFKLARET: hverken BOOKED/NOT_BOOKED/tabt; en optaget deal markeres BOOKED_OTHER_REFERENCE_UNRESOLVED og udgår af tæller OG nævner |
 *
 * Tabt/afvist og konflikter indgår ALDRIG i konverteringsprocenten; de vises
 * kun som (small-cell-beskyttet) datakvalitet.
 */
export function classifyOutcomeSignal(input: {
  dealStatusRaw: string | null;
  hubspotClosed: boolean;
  hubspotClosedWon: boolean;
}): OutcomeSignal {
  if (input.hubspotClosedWon && !input.hubspotClosed) return { kind: "contract-drift" };
  const status = input.dealStatusRaw === null ? null : input.dealStatusRaw.trim();
  if (status === OTHER_REFERENCE_DEAL_STATUS) {
    // Rickos beslutning: hverken booket, tabt eller konflikt — eksplicit uafklaret.
    return { kind: "valid", booked: false, lostObserved: false, conflict: false, otherReferenceUnresolved: true };
  }
  const sold = status !== null && BOOKED_DEAL_STATUS_VALUES.includes(status);
  if (sold) {
    return { kind: "valid", booked: true, lostObserved: false, conflict: input.hubspotClosed && !input.hubspotClosedWon, otherReferenceUnresolved: false };
  }
  return {
    kind: "valid",
    booked: false,
    lostObserved: input.hubspotClosed && !input.hubspotClosedWon,
    conflict: input.hubspotClosed && input.hubspotClosedWon,
    otherReferenceUnresolved: false,
  };
}

/** Bookingnummer-format: rene cifre-strenge (Analytics Bridge-kontrakten, samme normalisering). */
export const BOOKING_NUMBER_FORMAT_RE = /^\d+$/;

/** Konverterings-modningsvinduer (dage) — Gate B's brugerresultat, item 3. */
export const MATURITY_WINDOWS_DAYS = [30, 60, 90] as const;
export type MaturityWindowDays = (typeof MATURITY_WINDOWS_DAYS)[number];

/** Small-cell-privacy-tærskel — Gate B's adminvisning, item "celler under 10 undertrykkes". */
export const SMALL_CELL_THRESHOLD = 10;

/** Mindste længde på HMAC-secrets (openssl rand -hex 32 ⇒ 64 tegn). Kortere/tomme afvises før enhver læsning. */
export const MIN_SECRET_LENGTH = 32;

/** Seneste succesfulde sync ældre end dette ⇒ adminvisningen markerer data som forældet. */
export const STALE_AFTER_HOURS = 36;

/** Lease for en RUNNING sync-kørsel. Ældre RUNNING-rækker markeres ABANDONED af næste begin. */
export const SYNC_LEASE_SECONDS = 1800;
