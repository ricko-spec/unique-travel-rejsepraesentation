import { describe, expect, it } from "vitest";
import {
  FORBIDDEN_INCLUSION_PHRASES,
  includeDraftAreaGuides,
  matchAreaGuide,
  normalizeAreaKey,
  resolveHotelAreaGuides,
  resolveTimelineAreaGuides,
  type AreaGuide,
} from "./area-guides";
import { AREA_GUIDES } from "@/content/area-guides";

const g = (slug: string, aliases: string[], approved = true, country = "Japan"): AreaGuide => ({
  slug, country, name: slug, aliases, intro: "x", experiences: [], approved,
});
const GUIDES = [g("tokyo", ["Tokyo"]), g("fuji", ["Kawaguchiko", "Fujikawaguchiko"]), g("draft", ["Nara"], false)];
const PROD = { includeDrafts: false };

describe("normalizeAreaKey", () => {
  it("ignorerer store/små bogstaver, diakritika og whitespace", () => {
    expect(normalizeAreaKey("  Tōdai-ji  ")).toBe("todai-ji");
    expect(normalizeAreaKey("KYOTO")).toBe("kyoto");
  });
});

describe("matchAreaGuide — fail-closed", () => {
  it("matcher eksakt alias på et komma-segment", () => {
    expect(matchAreaGuide("Tokyo, Japan", "Japan", GUIDES, PROD)?.slug).toBe("tokyo");
    expect(matchAreaGuide("Fujikawaguchiko", "Japan", GUIDES, PROD)?.slug).toBe("fuji");
  });
  it("gætter aldrig på delstrenge", () => {
    expect(matchAreaGuide("Tokyo Bay Area", "Japan", GUIDES, PROD)).toBeNull();
    expect(matchAreaGuide("Nara Park Hotel", "Japan", GUIDES, { includeDrafts: true })).toBeNull();
  });
  it("kræver at rejsens destination nævner guidens land", () => {
    expect(matchAreaGuide("Tokyo", "Thailand", GUIDES, PROD)).toBeNull();
    expect(matchAreaGuide("Tokyo", "Japan & Korea, Rep. Korea", GUIDES, PROD)?.slug).toBe("tokyo");
    expect(matchAreaGuide("Tokyo", "Japanese Alps", GUIDES, PROD)).toBeNull();
  });
  it("ikke-godkendte guides vises kun når udkast er tilladt", () => {
    expect(matchAreaGuide("Nara", "Japan", GUIDES, PROD)).toBeNull();
    expect(matchAreaGuide("Nara", "Japan", GUIDES, { includeDrafts: true })).toMatchObject({ slug: "draft", draft: true });
  });
  it("tom/manglende location eller destination ⇒ null", () => {
    expect(matchAreaGuide(null, "Japan", GUIDES, PROD)).toBeNull();
    expect(matchAreaGuide("Tokyo", null, GUIDES, PROD)).toBeNull();
  });
});

describe("resolveHotelAreaGuides", () => {
  it("viser et område kun ved første hotel", () => {
    const r = resolveHotelAreaGuides([{ location: "Tokyo" }, { location: "Kawaguchiko" }, { location: "Tokyo, Japan" }], "Japan", GUIDES, PROD);
    expect(r.map((x) => x?.slug ?? null)).toEqual(["tokyo", "fuji", null]);
  });
});

describe("includeDraftAreaGuides", () => {
  it("aldrig i production, kun preview/udvikling", () => {
    expect(includeDraftAreaGuides({ VERCEL_ENV: "production", NODE_ENV: "development" })).toBe(false);
    expect(includeDraftAreaGuides({ VERCEL_ENV: "preview" })).toBe(true);
    expect(includeDraftAreaGuides({ NODE_ENV: "development" })).toBe(true);
    expect(includeDraftAreaGuides({ NODE_ENV: "production" })).toBe(false);
  });
});

describe("indholdet i AREA_GUIDES", () => {
  it("unikke slugs og ingen alias deles mellem to guides i samme land", () => {
    const slugs = AREA_GUIDES.map((a) => a.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    const seen = new Map<string, string>();
    for (const a of AREA_GUIDES) {
      for (const alias of a.aliases) {
        const k = `${a.country}|${normalizeAreaKey(alias)}`;
        expect(seen.get(k) ?? a.slug, `alias "${alias}"`).toBe(a.slug);
        seen.set(k, a.slug);
      }
    }
  });
  it("ingen tekst antyder inklusion, booking eller garanti", () => {
    for (const a of AREA_GUIDES) {
      const text = normalizeAreaKey([a.intro, ...a.experiences, a.note ?? ""].join(" "));
      for (const phrase of FORBIDDEN_INCLUSION_PHRASES) expect(text, `${a.slug}: "${phrase}"`).not.toContain(phrase);
    }
  });
  it("korte tekster: intro ≤ 420 tegn, højst 5 idéer", () => {
    for (const a of AREA_GUIDES) {
      expect(a.intro.length, a.slug).toBeLessThanOrEqual(420);
      expect(a.experiences.length, a.slug).toBeLessThanOrEqual(5);
    }
  });
  it("matcher alle overnatningsområder fra de eksisterende Japan-rejser (aggregat 2026-12-01)", () => {
    const observed = ["Tokyo", "Kyoto", "Fujikawaguchiko", "Osaka", "Kyoto, Japan", "Toyama", "Kanazawa", "Tokyo, Japan", "Tsuruga", "Yamanashi", "Matsumoto", "Gotemba, Japan", "Osaka, Japan", "Kawaguchiko", "Takayama", "Kobe", "Hiroshima", "Ishigaki"];
    for (const loc of observed) expect(matchAreaGuide(loc, "Japan", AREA_GUIDES, { includeDrafts: true }), loc).not.toBeNull();
  });
  it("Japan v2 er godkendt (Christian + Mille, 2026-12-02)", () => {
    expect(AREA_GUIDES.filter((a) => a.country === "Japan").every((a) => a.approved)).toBe(true);
  });
  it("ingen tankestreger (– eller —) i kundetekst", () => {
    for (const a of AREA_GUIDES) {
      const text = [a.name, a.intro, ...a.experiences, a.note ?? ""].join(" ");
      expect(text, a.slug).not.toMatch(/[\u2013\u2014]/);
    }
  });
});

describe("resolveTimelineAreaGuides (boksen i rejseplanen)", () => {
  const hotels = [
    { name: "Hotel Sakura", location: "Tokyo, Japan" },
    { name: "Lake View Inn", location: "Kawaguchiko" },
  ];
  const ti = (type: string, title: string) => ({ type, title });
  it("finder hotellet via navnet i titlen og viser kun ved første ophold", () => {
    const r = resolveTimelineAreaGuides(
      [ti("flight", "Fly til Tokyo"), ti("hotel", "Hotel Sakura, Tokyo"), ti("transfer", "Tog"), ti("hotel", "Lake View Inn"), ti("hotel", "Hotel Sakura")],
      hotels, "Japan", GUIDES, PROD,
    );
    expect(r.map((x) => x?.slug ?? null)).toEqual([null, "tokyo", null, "fuji", null]);
  });
  it("ukendt hotel, ikke-hotelpunkt eller forkert land giver ingen boks", () => {
    expect(resolveTimelineAreaGuides([ti("hotel", "Ukendt Hotel")], hotels, "Japan", GUIDES, PROD)).toEqual([null]);
    expect(resolveTimelineAreaGuides([ti("activity", "Hotel Sakura")], hotels, "Japan", GUIDES, PROD)).toEqual([null]);
    expect(resolveTimelineAreaGuides([ti("hotel", "Hotel Sakura")], hotels, "Thailand", GUIDES, PROD)).toEqual([null]);
  });
  it("korte hotelnavne (under 4 tegn) bruges ikke til matching", () => {
    expect(resolveTimelineAreaGuides([ti("hotel", "Inn i Tokyo")], [{ name: "Inn", location: "Tokyo" }], "Japan", GUIDES, PROD)).toEqual([null]);
  });
});
