import { describe, expect, it } from "vitest";
import { RETIRED_PAGES, permanentRedirect } from "@/lib/redirects";

describe("retired service pages", () => {
  it("permanently redirects each retired URL to the page that was kept", () => {
    expect(RETIRED_PAGES).toEqual({
      "/services/frameless-glass-partitions-dubai": "/glass-partition-dubai",
      "/services/shower-enclosures-dubai": "/shower-glass-dubai",
      "/services/glass-facades-dubai": "/glass-facade-dubai",
      "/services/glass-doors": "/glass-door-installation-dubai",
    });
    for (const [from, to] of Object.entries(RETIRED_PAGES)) {
      const res = permanentRedirect(new Request(`https://www.glasseruae.com${from}`), to);
      expect(res.status).toBe(301);
      expect(res.headers.get("Location")).toBe(to);
    }
  });
});
