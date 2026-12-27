import { describe, expect, it } from "vitest";
import { BUSINESS_ID, buildBlogHead, serviceJsonLd } from "@/lib/seo";

describe("structured data references the one business", () => {
  it("Service points at the homepage business instead of repeating it", () => {
    const service = serviceJsonLd("Custom Mirrors Dubai", "https://www.glasseruae.com/services/custom-mirrors-dubai", "d");
    expect(service.provider["@id"]).toBe(BUSINESS_ID);
    expect(service.provider).not.toHaveProperty("address");
    expect(service.areaServed).toEqual({ "@type": "Country", name: "United Arab Emirates" });
  });

  it("BlogPosting publisher and author point at the same business", () => {
    const head = buildBlogHead({ slug: "x", title: "T", description: "D", datePublished: "2026-01-01" });
    const posting = JSON.parse(head.scripts[0]?.children ?? "{}");
    expect(posting.publisher["@id"]).toBe(BUSINESS_ID);
    expect(posting.author["@id"]).toBe(BUSINESS_ID);
  });
});
