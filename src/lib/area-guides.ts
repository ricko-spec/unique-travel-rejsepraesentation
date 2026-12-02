// Issue #101 — Områdeguide (pilot Japan).
//
// Kurateret, GODKENDT indhold om et område (fx "Om Kyoto"), som vises under
// hotelopholdet på kundesiden. Bevidst adskilt fra rejsens fakta: intet her
// kommer fra TravelWire-PDF'en, intet her ændrer trip-data, og teksten må
// aldrig påstå, at noget er inkluderet (se docs/DECISIONS.md, 2026-12-01).
//
// Matching er fail-closed: kun et EKSAKT alias-match på et komma-segment af
// hotellets location tæller — ingen substring-gæt, ingen fuzzy matching. Ukendt
// område ⇒ ingen boks. Kun guides for et land, rejsens destination nævner.

export type AreaGuide = {
  slug: string;
  country: string;
  name: string;
  aliases: readonly string[];
  intro: string;
  experiences: readonly string[];
  note?: string;
  /** Kun godkendte guides vises i production. Godkendelse sker via PR. */
  approved: boolean;
};

export type ResolvedAreaGuide = AreaGuide & { draft: boolean };

/** NFC, små bogstaver, uden diakritika (ō→o), sammenfoldet whitespace. */
export function normalizeAreaKey(s: string): string {
  return s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .normalize("NFC")
    .toLowerCase()
    .replace(/[\s ]+/g, " ")
    .trim();
}

/** Hver komma-adskilt del af en location, normaliseret ("Kyoto, Japan" → ["kyoto", "japan"]). */
function locationSegments(location: string): string[] {
  return location
    .split(",")
    .map(normalizeAreaKey)
    .filter((s) => s.length > 0);
}

function destinationIncludesCountry(destination: string, country: string): boolean {
  const c = normalizeAreaKey(country);
  return destination
    .split(/[&,/]| og /)
    .map(normalizeAreaKey)
    .some((part) => part === c);
}

export function matchAreaGuide(
  location: string | null | undefined,
  destination: string | null | undefined,
  guides: readonly AreaGuide[],
  opts: { includeDrafts: boolean },
): ResolvedAreaGuide | null {
  if (!location || !destination) return null;
  const segments = locationSegments(location);
  if (segments.length === 0) return null;
  for (const seg of segments) {
    for (const g of guides) {
      if (!g.approved && !opts.includeDrafts) continue;
      if (!destinationIncludesCountry(destination, g.country)) continue;
      if (g.aliases.some((a) => normalizeAreaKey(a) === seg)) return { ...g, draft: !g.approved };
    }
  }
  return null;
}

/**
 * Én guide pr. hotel (samme rækkefølge som hotels). Et område vises kun ved
 * FØRSTE hotel, der matcher det — Tokyo ved både ankomst og hjemrejse giver én boks.
 */
export function resolveHotelAreaGuides(
  hotels: readonly { location?: string | null }[],
  destination: string | null | undefined,
  guides: readonly AreaGuide[],
  opts: { includeDrafts: boolean },
): (ResolvedAreaGuide | null)[] {
  const seen = new Set<string>();
  return hotels.map((h) => {
    const g = matchAreaGuide(h.location, destination, guides, opts);
    if (!g || seen.has(g.slug)) return null;
    seen.add(g.slug);
    return g;
  });
}

/** Udkast vises kun i preview/lokal udvikling (bag Vercel-login), aldrig i production. */
export function includeDraftAreaGuides(env: { VERCEL_ENV?: string; NODE_ENV?: string }): boolean {
  if (env.VERCEL_ENV === "production") return false;
  return env.VERCEL_ENV === "preview" || env.NODE_ENV === "development";
}

/** Ord, der antyder inklusion/booking — teksterne må aldrig indeholde dem (testet). */
export const FORBIDDEN_INCLUSION_PHRASES = [
  "inkluderet",
  "inklusive",
  "indgår i",
  "er booket",
  "vi har booket",
  "garanteret",
  "garanti",
] as const;

/**
 * Rejseplan-varianten (Rickos ønske 2026-12-02): områdeguiden vises i
 * tidslinjen under hotelpunktet, ikke i hotelafsnittet. Hotelpunkter har ingen
 * location, så vi finder hotellet via navnet: hotelnavnet (normaliseret, mindst
 * 4 tegn) skal indgå i punktets titel. Længste navn vinder; intet match giver
 * ingen boks. Et område vises kun ved første hotelpunkt i rejseplanen.
 */
export function resolveTimelineAreaGuides(
  itinerary: readonly { type: string; title?: string | null }[],
  hotels: readonly { name?: string | null; location?: string | null }[],
  destination: string | null | undefined,
  guides: readonly AreaGuide[],
  opts: { includeDrafts: boolean },
): (ResolvedAreaGuide | null)[] {
  const named = hotels
    .map((h) => ({ key: normalizeAreaKey(h.name ?? ""), location: h.location }))
    .filter((h) => h.key.length >= 4)
    .sort((a, b) => b.key.length - a.key.length);
  const seen = new Set<string>();
  return itinerary.map((item) => {
    if (item.type !== "hotel" || !item.title) return null;
    const title = normalizeAreaKey(item.title);
    const hotel = named.find((h) => title.includes(h.key));
    if (!hotel) return null;
    const g = matchAreaGuide(hotel.location, destination, guides, opts);
    if (!g || seen.has(g.slug)) return null;
    seen.add(g.slug);
    return g;
  });
}
