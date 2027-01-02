import { createFileRoute, Link } from "@tanstack/react-router";
import { ServicePage } from "@/components/site/ServicePage";
import { relatedFor } from "@/lib/services";
import { serviceJsonLd } from "@/lib/seo";
import { breadcrumbJsonLd } from "@/components/site/Breadcrumbs";
import { SERVICE_GALLERIES } from "@/content/page-galleries";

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
      intro="Glasser Technical Works LLC supplies and installs aluminium windows in Dubai for villas, apartments, offices and commercial buildings. We review the opening sizes, ventilation, glazing and finish requirements before recommending a suitable system. Send drawings, photographs or a window schedule for an itemised quotation."
      featuresHeading="Window systems and specification options"
      features={[
        "Sliding, casement, tilt-and-turn and fixed systems",
        "Thermal-break profile options",
        "Double-glazed and laminated glass options",
        "Solar-control and acoustic glazing reviewed by specification",
        "Powder-coated finish and hardware selection",
        "Survey and quotation from drawings or site measurements",
      ]}
      sections={[
        { heading: "Which aluminium window systems are available?", paragraphs: [
          "Fixed windows provide light and views without an opening sash. Sliding windows use moving panels on tracks and can suit areas where an outward-opening sash would obstruct a walkway or balcony. Casement windows are hinged at the side, while top-hung or awning windows open from the bottom of the sash. Tilt-and-turn systems combine a side-hung opening with a tilt position for controlled ventilation.",
          "The choice depends on the opening size, ventilation requirement, cleaning access and surrounding space. We review these points before recommending a system.",
        ] },
        { heading: "How do thermal-break aluminium windows work?", paragraphs: [
          "A thermal-break profile places a non-conductive barrier between the internal and external parts of the aluminium frame. This interrupts the direct path for heat through the metal. The overall result depends on the complete window, including the glass, seals, frame design and installation, rather than the profile alone.",
          "For a Dubai property, the orientation, exposed elevation and required glazing performance should be considered together. We can review the proposed specification and identify where a thermal-break system may be appropriate.",
        ] },
        { heading: "Which glazing options suit aluminium windows in Dubai?", paragraphs: [
          "Double-glazed units can be considered where the specification calls for improved thermal or acoustic performance. Solar-control or low-emissivity coatings may be reviewed for exposed elevations, while tinted or frosted glass can help with glare or privacy. Laminated glass may be required by the design or safety specification, and acoustic build-ups can be considered where external noise is a concern.",
          "The glass must be compatible with the frame and sash. Tell us the room use, orientation and any acoustic or privacy requirements so the options can be assessed.",
        ] },
        { heading: "How are finishes and hardware selected?", paragraphs: [
          "Frame colour, handles, hinges, rollers, locks and seals should be coordinated with the window system. Powder-coated finishes are available in a range of colours, subject to the selected profile and manufacturer options. Provide finish references or photographs of existing windows if the new work needs to sit alongside them.",
          "For replacement work, the survey should also check the opening, fixing conditions and the interface with surrounding finishes.",
        ] },
        { heading: "Can existing villa or office windows be replaced?", paragraphs: [
          "Yes, subject to a site review. Replacement work can involve removing the existing frame, checking the structural opening, protecting adjacent finishes and making good after installation. The new frame and glass must suit the measured opening and the intended performance.",
          "For occupied offices or homes, access and protection requirements should be discussed before work is planned. We do not assume that every existing opening can accept the same system without modification.",
        ] },
        { heading: "How do aluminium windows compare with uPVC?", paragraphs: [
          <>Aluminium and uPVC frames differ in appearance, profile design, hardware and available system options. The right choice depends on the opening, specification and maintenance expectations rather than a single material label. Read our <Link to="/blog/aluminium-vs-upvc-windows-dubai" className="text-navy underline underline-offset-4">aluminium vs uPVC window guide</Link> for a balanced comparison.</>,
        ] },
        { heading: "What should you send for an aluminium window quotation?", paragraphs: [
          "Send a window schedule or drawings, approximate opening sizes, photographs and the site location. Identify the preferred opening style, glazing, frame colour and hardware, and mention whether the work is new construction or replacement.",
          "We can then review the system and installation scope. The cost depends on size, glass type, hardware and site conditions; an itemised quotation follows a site survey or drawings.",
        ] },
      ]}
      gallery={SERVICE_GALLERIES[SLUG] ?? []}
      galleryTitle="Aluminium window systems"
      related={relatedFor(SLUG)}
      guide={{ to: "/blog/aluminium-fabrication-services-dubai", label: "Aluminium Fabrication Services in Dubai" }}
      faqs={[
        { q: "What aluminium window systems does Glasser install?", a: "We review fixed, sliding, casement, top-hung and tilt-and-turn systems for villas, apartments, offices and commercial buildings. The opening, ventilation and cleaning requirements help determine the suitable configuration." },
        { q: "What is a thermal-break aluminium window?", a: "It is an aluminium frame with a non-conductive barrier between its internal and external sections. The complete window performance also depends on the glass, seals and installation." },
        { q: "Can aluminium windows use double glazing?", a: "Yes, where the selected frame and sash are designed for the glass unit. We review the required thermal, acoustic, privacy and safety performance before specifying the glazing." },
        { q: "What should I send for an aluminium window quotation?", a: "Send drawings or a window schedule, opening sizes, photographs, the site location and your preferred system, glazing and finish. We will review the information and confirm whether a site survey is needed." },
      ]}
    />
  ),
});
