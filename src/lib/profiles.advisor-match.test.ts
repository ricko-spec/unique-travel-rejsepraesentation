import { describe, expect, it, vi } from "vitest";

vi.mock("./supabase/server", () => ({ getSupabaseService: vi.fn(), getSupabaseServer: vi.fn() }));
vi.mock("./supabase/auth", () => ({}));

import { escapeLikePattern, pickUniqueAdvisorMatch } from "./profiles";

// rådgivermatch skal være entydigt og bogstaveligt.
describe("pickUniqueAdvisorMatch", () => {
  const p = (name: string | null, email = "x@uniquetravel.dk") => ({ advisor_match_name: name, email, phone: null });

  it("ét match (uanset store/små bogstaver og mellemrum) vælges", () => {
    expect(pickUniqueAdvisorMatch([p(" Randi Jensen ")], "randi jensen")?.advisor_match_name).toBe(" Randi Jensen ");
  });
  it("flere matches giver intet match (aldrig vilkårligt valg)", () => {
    expect(pickUniqueAdvisorMatch([p("Randi Jensen", "a@x"), p("randi jensen", "b@x")], "Randi Jensen")).toBeNull();
  });
  it("ingen eller tomme navne giver intet match", () => {
    expect(pickUniqueAdvisorMatch([], "Randi Jensen")).toBeNull();
    expect(pickUniqueAdvisorMatch([p("Randi Jensen")], "  ")).toBeNull();
    expect(pickUniqueAdvisorMatch(null, "Randi Jensen")).toBeNull();
  });
  it("et delvist navn matcher ikke", () => {
    expect(pickUniqueAdvisorMatch([p("Randi Jensen")], "Randi")).toBeNull();
  });
});

describe("escapeLikePattern", () => {
  it("escaper % _ og backslash, så PDF-tekst aldrig virker som jokertegn", () => {
    expect(escapeLikePattern("100%_navn\\x")).toBe("100\\%\\_navn\\\\x");
    expect(escapeLikePattern("Alice Hamurkesen")).toBe("Alice Hamurkesen");
  });
});
