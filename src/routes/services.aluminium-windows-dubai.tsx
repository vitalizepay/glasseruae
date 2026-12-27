import { createFileRoute, Link } from "@tanstack/react-router";
import { ServicePage } from "@/components/site/ServicePage";
import { relatedFor } from "@/lib/services";
import { serviceJsonLd } from "@/lib/seo";
import { breadcrumbJsonLd } from "@/components/site/Breadcrumbs";

const SLUG = "aluminium-windows-dubai";
const T = "Aluminium Windows Dubai | Thermal-Break Window Systems";
const D = "Thermal-break aluminium windows for Dubai villas and offices. Glasser UAE engineers and installs window systems across the UAE. Free consultation.";
const URL = `https://www.glasseruae.com/services/${SLUG}`;

export const Route = createFileRoute("/services/aluminium-windows-dubai")({
  head: () => ({
    meta: [
      { name: "twitter:card", content: "summary_large_image" },
      { title: T },
      { name: "description", content: D },
      { property: "og:title", content: T },
      { property: "og:description", content: D },
      { property: "og:url", content: URL },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: URL }],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(serviceJsonLd("Aluminium Windows Dubai", URL, D)) },
      { type: "application/ld+json", children: JSON.stringify(breadcrumbJsonLd([{ label: "Home", to: "/" }, { label: "Services", to: "/services" }, { label: "Aluminium Windows Dubai" }])) },
    ],
  }),
  component: () => (
    <ServicePage
      eyebrow="Service"
      h1="Aluminium Windows Dubai"
      intro={<>Our thermal-break aluminium window systems are specifically engineered for the UAE climate — reducing heat transfer and energy costs while delivering the clean lines demanded by modern Dubai architecture. Glasser UAE installs across residential villas, commercial buildings and hospitality projects from Dubai to Abu Dhabi. Still comparing frame materials? Read our balanced guide to <Link to="/blog/aluminium-vs-upvc-windows-dubai" className="text-navy underline underline-offset-4">aluminium vs uPVC windows in Dubai</Link>.</>}
      featuresHeading="Why our windows perform"
      features={[
        "Thermal-break profiles reduce heat transfer and AC load",
        "Acoustic glazing for noise reduction in city locations",
        "Marine-grade powder coating for UAE durability",
        "Custom sizing for villas, towers and renovations",
        "Tilt-and-turn, sliding and fixed configurations",
        "Compliance with Dubai Municipality regulations",
      ]}
      related={relatedFor(SLUG)}
      guide={{ to: "/blog/aluminium-fabrication-services-dubai", label: "Aluminium Fabrication Services in Dubai" }}
      faqs={[
        { q: "Why choose aluminium windows for Dubai villas?", a: "Aluminium windows are corrosion-resistant, low-maintenance and can be fitted with thermal-break technology to reduce heat transfer and cooling costs significantly." },
        { q: "What is a thermal-break aluminium window?", a: "A thermal-break window has a non-conductive barrier inside the aluminium frame that reduces heat transfer. In Dubai's climate this can reduce cooling costs by up to 30%." },
        { q: "How much do aluminium windows cost in Dubai?", a: "The cost depends on size, glass type, hardware and site conditions. We give an itemised quotation after a site survey or from your drawings." },
        { q: "Do you replace existing windows in Dubai villas?", a: "Yes. We remove existing systems and install new aluminium windows with full sealing, finishing and warranty across all Emirates." },
        { q: "How long does aluminium window installation take?", a: "It depends on the number of windows, the system chosen and site access. We confirm the programme in writing with your quotation." },
      ]}
    />
  ),
});
