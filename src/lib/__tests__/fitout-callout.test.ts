import { describe, expect, it } from "vitest";
import { showsFitOutCallout } from "@/lib/fitout-callout";
import { serviceJsonLd } from "@/lib/seo";

describe("fit-out call-out placement", () => {
  it("shows on service pages, location pages and blog articles", () => {
    for (const p of ["/glass-partition-dubai", "/services/custom-mirrors-dubai", "/glass-partition-al-qusais", "/blog/smart-glass-dubai", "/skylight-installation-dubai/"]) {
      expect(showsFitOutCallout(p), p).toBe(true);
    }
  });
  it("never shows on the fit-out page, the homepage or other pages", () => {
    for (const p of ["/glass-solutions-interior-fit-out-dubai", "/", "/blog", "/services", "/contact", "/projects/aluminium-shopfront-sharjah"]) {
      expect(showsFitOutCallout(p), p).toBe(false);
    }
  });
});

describe("fit-out service audience", () => {
  it("names fit-out companies, designers and main contractors", () => {
    const s = serviceJsonLd("n", "u", "d", ["Interior fit-out companies", "Interior designers", "Main contractors"]);
    expect(s.audience?.map((a) => a.audienceType)).toEqual(["Interior fit-out companies", "Interior designers", "Main contractors"]);
    expect(serviceJsonLd("n", "u", "d")).not.toHaveProperty("audience");
  });
});
