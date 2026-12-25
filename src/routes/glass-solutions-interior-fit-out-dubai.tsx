import { createFileRoute } from "@tanstack/react-router";
import { SeoLanding } from "@/components/site/SeoLanding";
import { SERVICE_AREAS, faqJsonLd, serviceJsonLd } from "@/lib/seo";
import { breadcrumbJsonLd } from "@/components/site/Breadcrumbs";
import officePhoto from "@/assets/projects/office-glass-partitions-corporate.jpg.asset.json";

const T = "Glass Contractor for Interior Fit-Out Companies in Dubai";
const D = "Glass partitions, shower glass, mirrors and railings for Dubai fit-outs. Send drawings or a BOQ for an itemised quotation.";
const FITOUT_WHATSAPP = "https://wa.me/971568400838?text=Hi%20Glasser%2C%20I%20have%20a%20fit-out%20project%20and%20would%20like%20a%20quotation.%20I%20can%20share%20drawings%20or%20a%20BOQ.";
const URL = "https://www.glasseruae.com/glass-solutions-interior-fit-out-dubai";
const FAQS = [
  { q: "Do you work as a subcontractor to fit-out companies?", a: "Yes. Glasser Technical Works LLC can price and deliver the glass and aluminium package within a wider fit-out. Agree the scope, interfaces and responsibilities with the main contractor before appointment." },
  { q: "Which glass elements can be included in one package?", a: "Typical items include office partitions, glass doors and hardware, back-painted glass, mirrors, shower enclosures, glass railings and aluminium framing. Confirm each item against the drawings and specification." },
  { q: "What do you need from an interior designer to quote?", a: "Dimensioned plans and elevations, a door schedule, finish and hardware references, the project location and target programme. Mark provisional dimensions clearly; fabrication follows a site survey." },
  { q: "Do you cover projects outside Dubai?", a: "Enquiries are welcome from across the UAE, including Abu Dhabi, Sharjah, Ajman and the northern emirates. Share the location so access and logistics can be reviewed in the quotation." },
  { q: "Can you work to a consultant's specification?", a: "Yes. Send the specification with the enquiry. Performance requirements such as acoustic ratings or safety glazing should be confirmed with evidence for the proposed system, not assumed from pane thickness." },
  { q: "How is pricing presented?", a: "As an itemised quotation against the same drawing revision, listing assumptions, exclusions and VAT, so you can compare it against other packages fairly. There is no universal rate per square metre." },
];
const crumbs = [{ label: "Home", to: "/" }, { label: "Services", to: "/services" }, { label: "Interior Designers & Fit-Out Companies" }];

export const Route = createFileRoute("/glass-solutions-interior-fit-out-dubai")({
  head: () => ({
    meta: [{ title: T }, { name: "description", content: D }, { property: "og:title", content: T }, { property: "og:description", content: D }, { property: "og:type", content: "website" }, { property: "og:url", content: URL }, { name: "twitter:card", content: "summary_large_image" }, ...(officePhoto.url.startsWith("https://") ? [{ property: "og:image", content: officePhoto.url }, { name: "twitter:image", content: officePhoto.url }] : [])],
    links: [{ rel: "canonical", href: URL }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(serviceJsonLd("Glass Solutions for Interior Designers and Fit-Out Companies", URL, D)) }, { type: "application/ld+json", children: JSON.stringify(faqJsonLd(FAQS)) }, { type: "application/ld+json", children: JSON.stringify(breadcrumbJsonLd(crumbs)) }],
  }),
  component: () => <SeoLanding
    eyebrow="For interior designers & fit-out contractors · UAE"
    h1="Glass solutions for interior designers and fit-out companies"
    intro="Glasser Technical Works LLC delivers the glass and aluminium package for interior fit-outs in Dubai and across the UAE. Send your drawings and specification to receive an itemised quotation, or speak to our team on WhatsApp."
    crumbs={crumbs}
    defaultService="Office Glass Partitions" defaultLocation="Dubai"
    primaryCtaLabel="Send drawings or BOQ"
    whatsAppUrl={FITOUT_WHATSAPP}
    heroNote={<a href="mailto:sales@glasseruae.com?subject=Fit-out%20project%20quotation" className="text-navy underline underline-offset-4">Email drawings to sales@glasseruae.com</a>}
    benefits={["One contact for the full glass package", "Office partitions and meeting rooms", "Glass doors and coordinated hardware", "Back-painted glass and custom mirrors", "Shower enclosures for residential and hospitality", "Glass railings and balustrades", "Aluminium framing and finish selection", "Itemised quotations against your drawings"]}
    process={[{ step: "Send drawings", detail: "Plans, elevations, door schedule and finish references." }, { step: "Review", detail: "We check scope, interfaces and site constraints with your team." }, { step: "Quote", detail: "Itemised package with assumptions and exclusions." }, { step: "Deliver", detail: "Survey, approved shop details, fabrication and installation in your sequence." }]}
    sections={[
      { heading: "Why designers and fit-out teams use one glass package", paragraphs: ["Glass touches many trades on an interior project: ceilings, flooring, joinery, lighting and air-conditioning. Placing partitions, doors, mirrors and shower glass with one specialist reduces the number of interfaces your team manages and keeps details consistent across the project.", "Glasser focuses on the glass and aluminium scope. Main-contractor responsibilities, approvals and specialist engineering are agreed in writing before appointment."] },
      { heading: "Commercial offices, hospitality and luxury residential", paragraphs: ["For offices, the package typically covers framed or frameless partitions, meeting-room doors and manifestation. For hotels, retail and luxury villas it may extend to shower enclosures, mirrors, back-painted glass feature walls and glass railings.", "Each element should be selected around use, panel size, hardware and required performance rather than appearance alone. Photographs communicate an aesthetic; the specification and approved shop details define what is built."] },
      { heading: "What makes a quotation comparable", paragraphs: ["Price every bidder against the same drawing revision and schedule. Ask that supply, installation, access equipment, protection, removal and making good are stated as included or excluded. Compare itemised quantities rather than headline square-metre rates.", "Where acoustic or safety performance is specified, request evidence for the complete proposed assembly, including doors and perimeter seals."] },
      { heading: "Coverage across the UAE", paragraphs: ["Glasser serves projects in Dubai, including Business Bay, DIFC, Downtown, Dubai Marina, JVC and Al Barsha, and accepts enquiries from Abu Dhabi, Sharjah, Ajman, Ras Al Khaimah, Fujairah and Umm Al Quwain. Building access rules, working hours and logistics are reviewed for each site before the programme is agreed."] },
    ]}
    gallery={[{ src: officePhoto.url, alt: "Office glass partitions and meeting-room doors from the Glasser project image collection" }]}
    faqs={FAQS} areas={SERVICE_AREAS} showAreaLinks
    relatedProjects={[{ to: "/blog/premium-glass-partitions-dubai-aed-400k-project", label: "Completed AED 400,000 Dubai partition order" }, { to: "/blog/glass-aluminium-interior-design-companies-dubai", label: "Glass coordination guide for interior designers" }]}
    relatedServices={[{ to: "/office-glass-partition-dubai", label: "Office glass partitions" }, { to: "/glass-door-installation-dubai", label: "Glass doors" }, { to: "/blog/back-painted-glass-dubai", label: "Back-painted glass" }, { to: "/shower-glass-dubai", label: "Shower glass" }, { to: "/glass-railing-dubai", label: "Glass railings" }]}
  />,
});
