import { createFileRoute } from "@tanstack/react-router";
import { ServicePage } from "@/components/site/ServicePage";
import { relatedFor } from "@/lib/services";
import { serviceJsonLd } from "@/lib/seo";
import { breadcrumbJsonLd } from "@/components/site/Breadcrumbs";
import { SERVICE_GALLERIES } from "@/content/page-galleries";

const SLUG = "aluminium-doors-dubai";
const T = "Aluminium Doors Dubai | Sliding, Pivot & Folding Systems";
const D = "Premium aluminium doors in Dubai — sliding, pivot and folding systems by Glasser UAE. Architectural finishes, UAE-ready engineering. Get a free quote today.";
const URL = `https://www.glasseruae.com/services/${SLUG}`;

export const Route = createFileRoute("/services/aluminium-doors-dubai")({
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
      { type: "application/ld+json", children: JSON.stringify(serviceJsonLd("Aluminium Doors Dubai", URL, D)) },
      { type: "application/ld+json", children: JSON.stringify(breadcrumbJsonLd([{ label: "Home", to: "/" }, { label: "Services", to: "/services" }, { label: "Aluminium Doors Dubai" }])) },
    ],
  }),
  component: () => (
    <ServicePage
      eyebrow="Service"
      h1="Aluminium Doors Dubai"
      intro="Glasser Technical Works LLC supplies and installs aluminium doors in Dubai for villas, offices, retail units and hospitality interiors. We review the opening, usage, glazing and hardware requirements before recommending sliding, pivot, hinged or folding systems. Send drawings, photographs or site dimensions for an itemised quotation."
      featuresHeading="Door systems and specification options"
      features={[
        "Sliding, hinged, pivot and folding door systems",
        "Single- and double-leaf configurations",
        "Thermal-break profile options for external openings",
        "Clear, tinted, frosted, laminated and double-glazed options",
        "Powder-coated frame finishes and hardware selection",
        "Survey and quotation from drawings or site measurements",
      ]}
      sections={[
        { heading: "Which aluminium door systems are available?", paragraphs: [
          "Sliding aluminium doors use one or more moving leaves on tracks and suit wide openings where a clear view and uncluttered floor area are important. Hinged doors provide a conventional opening for entrances, offices and internal spaces. Pivot doors rotate on a pivot set rather than standard side hinges, creating a distinctive entrance where the system and structure allow. Folding or bifold doors use connected leaves that stack to one side, opening a larger part of the aperture.",
          "Each system has different track, threshold, clearance and hardware requirements. The opening size, intended use and available space should be reviewed before a style is selected.",
        ] },
        { heading: "How do you choose between sliding, pivot and folding doors?", paragraphs: [
          "Sliding doors are useful when there is no room for a door swing, but the moving leaf still needs a clear track and a suitable pocket or stacking area. Pivot doors can suit a statement entrance, although the pivot positions, floor construction and surrounding clearances must be coordinated. Folding systems can open a wide elevation, yet they require space for the stacked leaves and more hardware than a simple hinged door.",
          "For a small office or retail entrance, a hinged or single sliding door may be more practical. For a villa terrace, a multi-panel sliding or folding arrangement may be considered. We review the proposed layout before recommending a configuration.",
        ] },
        { heading: "Which glazing options can aluminium doors use?", paragraphs: [
          "Clear glass is often used where visibility and daylight are priorities. Tinted or solar-control glass may be considered for exposed elevations, while frosted glass can provide privacy for offices, clinics or internal doors. Laminated glass can be specified where the design requires a different safety or security build-up, and double-glazed units may be used where the selected door system supports them.",
          "The glass choice should be coordinated with the frame, hardware and door weight. Tell us whether the opening is internal or external, which direction it faces and whether privacy, solar control or acoustic separation is important.",
        ] },
        { heading: "What finishes and hardware can be specified?", paragraphs: [
          "Aluminium frames can be powder coated in a range of colours, subject to the selected system and finish availability. Handles, locks, hinges, pivots, rollers, tracks and thresholds should be chosen as a coordinated set rather than as unrelated items. External doors also need suitable seals and a threshold detail that addresses the exposure and finished floor levels.",
          "For an existing interior, provide finish references or photographs so the frame and hardware can be reviewed against the surrounding doors and partitions.",
        ] },
        { heading: "Can aluminium doors be used in renovations?", paragraphs: [
          "Yes, subject to a survey of the opening and surrounding construction. A renovation may involve removing an existing frame, checking the structural opening, confirming finished floor levels and making good adjacent finishes. The new system must be compatible with the available width, height and fixing conditions.",
          "For commercial premises, access and any building requirements should be identified before fabrication. For a villa, provide photographs of the internal and external faces of the opening so the survey can focus on the relevant details.",
        ] },
        { heading: "What should you send for an aluminium door quotation?", paragraphs: [
          "Send the site location, drawings or measured opening sizes, and photographs of the existing or proposed opening. Identify the preferred door type, number of leaves, glazing option, frame colour and hardware requirements. If the door is part of a wider fit-out, include the relevant door schedule and finish references.",
          "We can then review the system, glass, hardware and installation scope. The cost depends on size, glass type, hardware and site conditions; an itemised quotation follows a site survey or drawings.",
        ] },
      ]}
      gallery={SERVICE_GALLERIES[SLUG] ?? []}
      galleryTitle="Aluminium door systems"
      related={relatedFor(SLUG)}
      guide={{ to: "/blog/aluminium-fabrication-services-dubai", label: "Aluminium Fabrication Services in Dubai" }}
      faqs={[
        { q: "Which aluminium door systems does Glasser install in Dubai?", a: "We review sliding, hinged, pivot and folding or bifold systems for villas, offices, retail units and hospitality interiors. The suitable configuration depends on the opening, available clearances, usage and hardware requirements." },
        { q: "Can aluminium doors be used for wide villa openings?", a: "Yes, wide openings can be reviewed for multi-panel sliding or folding systems. The frame, track, glass weight, stacking space and structural fixing conditions must be checked before the system is selected." },
        { q: "Which glazing options are available for aluminium doors?", a: "Options can include clear, tinted, frosted, laminated and double-glazed glass, depending on the selected system. We review privacy, exposure, safety and acoustic requirements before specifying the build-up." },
        { q: "What should I send for an aluminium door quotation?", a: "Send drawings or opening dimensions, photographs, the site location and your preferred door type, glazing, frame finish and hardware. We will review the information and confirm whether a site survey is needed." },
      ]}
    />
  ),
});
