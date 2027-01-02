import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";

const BASE_URL = "https://www.glasseruae.com";

const PATHS: { path: string; priority: string; lastmod?: string }[] = [
  { path: "/", priority: "1.0", lastmod: "2026-12-27" },
  { path: "/about", priority: "0.8" },
  { path: "/services", priority: "0.9", lastmod: "2026-12-27" },
  { path: "/glass-services", priority: "0.9", lastmod: "2026-12-27" },
  { path: "/areas-we-serve", priority: "0.8", lastmod: "2026-12-27" },
  { path: "/projects", priority: "0.8" },
  { path: "/blog", priority: "0.7" },
  { path: "/blog/aluminium-vs-upvc-windows-dubai", priority: "0.8", lastmod: "2026-12-24" },
  { path: "/blog/how-to-choose-a-mirror", priority: "0.8", lastmod: "2026-12-24" },
  { path: "/blog/glass-aluminium-interior-design-companies-dubai", priority: "0.8", lastmod: "2026-11-13" },
  { path: "/blog/high-rise-glass-aluminium-contractors-dubai", priority: "0.9", lastmod: "2026-10-30" },
  { path: "/blog/glass-doors-dubai", priority: "0.8", lastmod: "2026-10-25" },
  { path: "/blog/premium-architectural-glass-solutions-dubai", priority: "0.9", lastmod: "2026-10-21" },
  { path: "/contact", priority: "0.8" },
  { path: "/project-advisor", priority: "0.7" },


  { path: "/glass-partition-dubai", priority: "0.95", lastmod: "2027-01-02" },
  { path: "/office-glass-partition-dubai", priority: "0.95", lastmod: "2026-12-27" },
  { path: "/glass-solutions-interior-fit-out-dubai", priority: "0.95", lastmod: "2026-12-27" },
  { path: "/aluminium-works-dubai", priority: "0.95", lastmod: "2027-01-02" },
  { path: "/aluminium-fabrication-dubai", priority: "0.9", lastmod: "2027-01-02" },
  { path: "/shower-glass-dubai", priority: "0.9", lastmod: "2027-01-02" },
  { path: "/glass-shopfront-dubai", priority: "0.9", lastmod: "2027-01-02" },
  { path: "/glass-railing-dubai", priority: "0.9", lastmod: "2027-01-02" },
  { path: "/glass-facade-dubai", priority: "0.9", lastmod: "2027-01-02" },
  { path: "/glass-door-installation-dubai", priority: "0.9", lastmod: "2027-01-02" },
  { path: "/skylight-installation-dubai", priority: "0.85", lastmod: "2027-01-02" },

  { path: "/services/aluminium-doors-dubai", priority: "0.9", lastmod: "2027-01-02" },
  { path: "/services/aluminium-windows-dubai", priority: "0.9", lastmod: "2027-01-02" },
  { path: "/services/custom-mirrors-dubai", priority: "0.9", lastmod: "2027-01-02" },

  { path: "/glass-partition-al-qusais", priority: "0.85", lastmod: "2027-01-02" },
  { path: "/glass-partition-al-nahda", priority: "0.85", lastmod: "2027-01-02" },
  { path: "/glass-partition-deira", priority: "0.85", lastmod: "2027-01-02" },
  { path: "/glass-partition-business-bay", priority: "0.85", lastmod: "2027-01-02" },
  { path: "/glass-partition-dubai-marina", priority: "0.85", lastmod: "2027-01-02" },
  { path: "/glass-partition-jvc", priority: "0.85", lastmod: "2027-01-02" },
  { path: "/glass-partition-sharjah", priority: "0.85", lastmod: "2027-01-02" },
  { path: "/glass-partition-ajman", priority: "0.85", lastmod: "2027-01-02" },

  { path: "/projects/office-glass-partition-installation-dubai", priority: "0.8", lastmod: "2026-12-27" },
  { path: "/projects/luxury-frameless-villa-glass-dubai", priority: "0.8", lastmod: "2026-12-27" },
  { path: "/projects/premium-waterfront-glass-palm-jumeirah", priority: "0.8", lastmod: "2026-12-27" },
  { path: "/projects/office-glass-partition-al-qusais", priority: "0.7", lastmod: "2026-12-27" },
  { path: "/projects/shower-glass-installation-jvc", priority: "0.7", lastmod: "2026-12-27" },
  { path: "/projects/aluminium-shopfront-sharjah", priority: "0.7", lastmod: "2026-12-27" },
  { path: "/projects/glass-railing-dubai-marina", priority: "0.7", lastmod: "2026-12-27" },

  { path: "/blog/glass-partitions-dubai-office-guide", priority: "0.75" },
  { path: "/blog/frameless-shower-enclosures-dubai-guide", priority: "0.75" },
  { path: "/blog/best-glass-partition-company-dubai", priority: "0.75" },
  { path: "/blog/office-glass-partition-cost-dubai", priority: "0.75" },
  { path: "/blog/shower-glass-installation-guide-dubai", priority: "0.75" },
  { path: "/blog/glass-shopfront-installation-guide", priority: "0.75" },
  { path: "/blog/aluminium-fabrication-services-dubai", priority: "0.75" },
  { path: "/blog/curved-glass-dubai", priority: "0.8" },
  { path: "/blog/acoustic-glass-dubai", priority: "0.8", lastmod: "2026-12-05" },
  { path: "/blog/back-painted-glass-dubai", priority: "0.8" },
  { path: "/blog/mirror-suppliers-dubai", priority: "0.8" },
  { path: "/blog/curved-glass-partitions-dubai", priority: "0.8" },
  { path: "/blog/curved-glass-partition-ideas-dubai", priority: "0.8" },
  { path: "/blog/smart-glass-dubai", priority: "0.85" },
  { path: "/blog/glass-and-aluminium-works-dubai", priority: "0.9", lastmod: "2026-11-07" },
  { path: "/blog/acoustic-glass-partition-dubai", priority: "0.9" },
  { path: "/blog/aed-300k-glass-partition-projects-dubai", priority: "0.9" },
  { path: "/blog/aed-200k-commercial-glass-aluminium-project-dubai", priority: "0.9" },
  { path: "/blog/high-rise-building-facade-dubai", priority: "0.9" },
  { path: "/blog/premium-glass-partitions-dubai-aed-400k-project", priority: "0.9" },

];

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const urls = PATHS.map((e) => `  <url><loc>${BASE_URL}${e.path}</loc>${e.lastmod ? `<lastmod>${e.lastmod}</lastmod>` : ""}<priority>${e.priority}</priority></url>`).join("\n");
        const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>`;
        return new Response(xml, { headers: { "Content-Type": "application/xml", "Cache-Control": "public, max-age=3600" } });
      },
    },
  },
});
