import { describe, expect, it } from "vitest";
import { ALL_PRICE_VALUE_TEXT, priceValuePoints } from "./price-value";

describe("prisburgerens værdipunkter", () => {
  it("viser fire punkter, når rejsen har en rådgiver med e-mail", () => {
    const points = priceValuePoints({ advisorEmail: "x@uniquetravel.dk" });
    expect(points).toHaveLength(4);
    expect(points.some((p) => p.startsWith("Én personlig rejseekspert"))).toBe(true);
  });

  it("skjuler løftet om en personlig rejseekspert uden rådgiver", () => {
    for (const advisorEmail of [null, undefined, "", "  "]) {
      const points = priceValuePoints({ advisorEmail });
      expect(points).toHaveLength(3);
      expect(points.some((p) => p.includes("rejseekspert"))).toBe(false);
    }
  });

  it("indeholder ingen tankestreger", () => {
    for (const text of ALL_PRICE_VALUE_TEXT) expect(text).not.toMatch(/[–—]/);
  });
});
