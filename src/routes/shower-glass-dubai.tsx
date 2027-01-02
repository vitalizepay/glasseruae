import { createFileRoute } from "@tanstack/react-router";
import { SeoLanding } from "@/components/site/SeoLanding";
import { SERVICE_AREAS, SEO_PROJECTS, faqJsonLd, serviceJsonLd } from "@/lib/seo";
import { breadcrumbJsonLd } from "@/components/site/Breadcrumbs";
import { SERVICE_GALLERIES } from "@/content/page-galleries";

const T = "Shower Glass Dubai | Frameless Shower Enclosures | Glasser";
const D = "Frameless shower glass installation in Dubai — walk-in enclosures, sliding doors, hinged screens and wet rooms. 10mm tempered glass, free survey.";
const URL = "https://www.glasseruae.com/shower-glass-dubai";

const FAQS = [
  { q: "How much does shower glass cost in Dubai?", a: "The cost depends on size, glass type, hardware and site conditions. We give an itemised quotation after a site survey or from your drawings." },
  { q: "What thickness glass do you use?", a: "We use 10mm tempered safety glass as standard. 12mm is available for very large panels or pivot doors." },
  { q: "How long does installation take?", a: "Most residential shower glass is installed in a single visit. The programme depends on the enclosure size, hardware and site access, and we confirm it with your quotation." },
  { q: "Do you install shower enclosures across all seven Emirates?", a: "Yes. We serve Dubai, Abu Dhabi, Sharjah, Ajman, Ras Al Khaimah, Fujairah and Umm Al Quwain." },
  { q: "Can you do nano-coating?", a: "Yes. Easy-clean nano coating is recommended for Dubai water hardness and is offered as a standard upgrade." },
];

export const Route = createFileRoute("/shower-glass-dubai")({
  head: () => ({
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: T }, { name: "description", content: D },
      { property: "og:title", content: T }, { property: "og:description", content: D },
      { property: "og:url", content: URL },
    ],
    links: [{ rel: "canonical", href: URL }],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(serviceJsonLd("Shower Glass Dubai", URL, D)) },
      { type: "application/ld+json", children: JSON.stringify(faqJsonLd(FAQS)) },
      { type: "application/ld+json", children: JSON.stringify(breadcrumbJsonLd([{ label: "Home", to: "/" }, { label: "Services", to: "/services" }, { label: "Shower Glass Dubai" }])) },
    ],
  }),
  component: () => (
    <SeoLanding
      eyebrow="Bath · Dubai"
      h1="Shower Glass Dubai"
      crumbs={[{ label: "Home", to: "/" }, { label: "Services", to: "/services" }, { label: "Shower Glass Dubai" }]}
      intro="Glasser Technical Works LLC supplies and installs frameless shower glass in Dubai. We fit walk-in screens, sliding doors, hinged enclosures and wet-room glass for villa owners, interior designers, fit-out contractors and developers. Send bathroom photos, sizes or drawings, or request a site survey, for an itemised quotation."
      defaultService="Shower Glass Dubai"
      benefits={[
        "10mm tempered safety glass as standard",
        "Frameless walk-in, hinged & sliding configurations",
        "Chrome, brushed nickel, matte black, gold hardware",
        "Easy-clean nano coating available",
        "Frosted, tinted & patterned glass options",
        "Single-visit installation for most residential jobs",
        "Free site measurement in Dubai & Sharjah",
        "Workmanship warranty on every install",
        "Corner-entry enclosures for square wet areas",
        "Marine-grade corrosion-resistant hardware",
      ]}
      process={[
        { step: "Measure", detail: "Precise on-site measurement and template." },
        { step: "Fabricate", detail: "Glass cut, polished and toughened to the template." },
        { step: "Install", detail: "Single-visit installation, fully sealed and tested." },
        { step: "Aftercare", detail: "Easy-clean nano application and maintenance guidance." },
      ]}
      sections={[
        { heading: "Types of Shower Glass We Install", paragraphs: [
          "Walk-in fixed screens are the cleanest, most contemporary configuration — a single 10mm panel with optional return panel, no door required. Hinged shower doors swing outward (or in-and-out with double-action hinges) and suit small to mid-size enclosures. Frameless sliding shower doors run on top-mounted stainless steel tracks and are the preferred choice for tighter bathroom layouts where a swing door would foul the vanity. Corner-entry enclosures suit square wet areas where the opening needs to sit at the corner.",
          "For master bedrooms and luxury villa bathrooms, we install full glass partition walls separating wet and dry zones — usually paired with rain heads, body jets and underfloor heating.",
        ] },
        { heading: "Glass & Hardware Specifications", paragraphs: [
          "All shower glass we supply is 10mm tempered safety glass, polished on all exposed edges and toughened to BS EN 12150. For oversized panels (over 1.2m wide) or pivot configurations we offer 12mm glass.",
          "Hardware finishes include polished chrome, brushed nickel, matte black and brushed gold — sourced from leading European and Far-East manufacturers. Hinges are dual-action with self-closing return; sliding kits are top-mounted stainless steel with soft-close dampers.",
        ] },
        { heading: "Easy-Clean Nano Coating", paragraphs: [
          "Dubai's water has notably high mineral content, which causes limescale to build up on shower glass within weeks. We strongly recommend specifying a hydrophobic nano coating (Diamond Fusion, EnduroShield or equivalent). This forms an invisible barrier that prevents mineral and soap deposits bonding to the glass — so a quick wipe-down keeps the enclosure crystal clear for years.",
        ] },
        { heading: "What Affects the Cost", paragraphs: [
          "The cost of shower glass depends on the size of the enclosure, the glass type, the hardware and finish, and site conditions. A single fixed screen, a hinged door enclosure and a sliding or large walk-in configuration are priced differently, and easy-clean nano coating is an optional extra. We give an itemised quotation after a site survey or from your drawings.",
        ] },
        { heading: "Installation & Aftercare", paragraphs: [
          "Most residential shower glass jobs are completed in a single visit. Our installers protect floors and surrounding finishes, drill into wall tiles only where structurally necessary, and silicone-seal all junctions with neutral-cure sanitary-grade sealant. After 24 hours the enclosure can be used normally. We provide a written workmanship warranty plus the manufacturer's hardware warranty.",
        ] },
      ]}
      gallery={SERVICE_GALLERIES["shower-glass-dubai"] ?? []}
      galleryTitle="Shower glass systems"
      faqs={FAQS}
      areas={SERVICE_AREAS}
      relatedProjects={[...SEO_PROJECTS]}
      relatedServices={[
        { to: "/blog/shower-glass-installation-guide-dubai", label: "Guide: Shower Glass Installation in Dubai" },
        { to: "/services/custom-mirrors-dubai", label: "Custom Mirrors" },
        { to: "/glass-door-installation-dubai", label: "Glass Door Installation Dubai" },
      ]}
    />
  ),
});
