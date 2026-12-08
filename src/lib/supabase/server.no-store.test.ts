import { afterEach, describe, expect, it, vi } from "vitest";
import { noStoreFetch } from "./server";

// Issue #98: Supabase-kald fra serveren må aldrig besvares af Next.js' data cache.
describe("noStoreFetch", () => {
  afterEach(() => vi.unstubAllGlobals());

  it("tilføjer cache: no-store og bevarer øvrige options", async () => {
    const spy = vi.fn(async () => new Response("{}"));
    vi.stubGlobal("fetch", spy);
    await noStoreFetch("https://x.supabase.co/rest/v1/rpc/f", { method: "POST", body: "{}", cache: "force-cache" });
    expect(spy).toHaveBeenCalledWith("https://x.supabase.co/rest/v1/rpc/f", { method: "POST", body: "{}", cache: "no-store" });
  });

  it("virker også uden init", async () => {
    const spy = vi.fn(async () => new Response("{}"));
    vi.stubGlobal("fetch", spy);
    await noStoreFetch("https://x.supabase.co/rest/v1/t");
    expect(spy).toHaveBeenCalledWith("https://x.supabase.co/rest/v1/t", { cache: "no-store" });
  });
});
