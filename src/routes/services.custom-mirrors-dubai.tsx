import { createFileRoute, Link } from "@tanstack/react-router";
import { ServicePage } from "@/components/site/ServicePage";
import { relatedFor } from "@/lib/services";
import { serviceJsonLd } from "@/lib/seo";
import { breadcrumbJsonLd } from "@/components/site/Breadcrumbs";
import { SERVICE_GALLERIES } from "@/content/page-galleries";

const SLUG = "custom-mirrors-dubai";
const T = "Custom Mirrors Dubai | Bespoke Mirror Installation | Glasser";
const D = "Bespoke custom mirror installation in Dubai. Glasser UAE crafts and installs custom mirrors for hotels, retail and private homes across the UAE. Free quote.";
const URL = `https://www.glasseruae.com/services/${SLUG}`;

export const Route = createFileRoute("/services/custom-mirrors-dubai")({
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
      { type: "application/ld+json", children: JSON.stringify(serviceJsonLd("Custom Mirrors Dubai", URL, D)) },
      { type: "application/ld+json", children: JSON.stringify(breadcrumbJsonLd([{ label: "Home", to: "/" }, { label: "Services", to: "/services" }, { label: "Custom Mirrors Dubai" }])) },
    ],
  }),
  component: () => (
    <ServicePage
      eyebrow="Service"
      h1="Custom Mirrors Dubai"
      intro="Glasser Technical Works LLC installs custom mirrors in Dubai. We supply and fit made-to-measure mirrors for villa bathrooms and vanities, dressing rooms, gyms, hotels and retail interiors across the UAE, working to your sizes, edge finish and fixing method. Send photos, sizes or drawings for an itemised quotation."
      featuresHeading="Where our mirrors are installed"
      features={[
        "Hospitality — hotel lobbies, lifts and guest rooms",
        "Retail — fitting rooms, display walls and storefronts",
        "Residential — bathrooms, dressing rooms and feature walls",
        "Gym & fitness — full-wall studio and weights-room mirrors",
        "Edge finishes — polished, beveled, or framed",
        "Backlit and antique mirror options on request",
      ]}
      sections={[
        { heading: "What mirrors work best for a villa bathroom or vanity?", paragraphs: [
          "A villa bathroom mirror is usually sized to the vanity. A made-to-measure mirror can match the counter width, sit between two walls, or run full width from the counter to the ceiling so the wall reads as one clean surface.",
          "Full-width, counter-to-ceiling mirrors need accurate site measurements, taken after the counter and wall tiles are fitted, with allowance for sockets, wall lights and taps. Very wide walls may be made in two or more panels with a planned joint.",
        ] },
        { heading: "How do you choose a mirror for a humid bathroom?", paragraphs: [
          "Moisture is the main cause of mirror problems in bathrooms. If water sits against the edge for long periods, the reflective backing can darken. Good ventilation, a small gap above the counter and sealed edges all help.",
          <>The adhesive matters too: it should be a type made for mirrors, because some general-purpose products can damage the backing. If the mirror sits beside a shower, plan both together — see our <Link to="/shower-glass-dubai" className="text-navy underline underline-offset-4">shower glass installation in Dubai</Link>. For general advice, read <Link to="/blog/how-to-choose-a-mirror" className="text-navy underline underline-offset-4">how to choose a mirror for your home</Link>.</>,
        ] },
        { heading: "Which edge finish should you choose?", paragraphs: [
          "A polished edge is clean and modern, and suits frameless mirrors where the edge is visible. A bevelled edge has an angled border that catches the light. A flat-ground edge is a simple finish for edges that sit inside a frame or channel, and a sandblasted finish gives a frosted border. If you prefer a frame, tell us the material and colour.",
        ] },
        { heading: "Are backlit mirrors a good choice?", paragraphs: [
          "A backlit mirror has lighting behind or around the glass, giving soft, even light at a vanity. It needs more planning than a plain mirror: a power point behind the mirror, space for the lighting and its driver, and access for maintenance. Decide before the wall is tiled, and have the connection made by a qualified electrician.",
        ] },
        { heading: "What should you know about gym and wall mirrors?", paragraphs: [
          <>Gym, studio and feature-wall mirrors are usually made from several large panels fixed side by side. The wall needs to be flat, because unevenness shows as a distorted reflection across the joints. For busy spaces such as gyms, ask about safety backing and the fixing method. Our <Link to="/blog/mirror-suppliers-dubai" className="text-navy underline underline-offset-4">guide to mirror suppliers in Dubai</Link> explains what to compare between quotations.</>,
        ] },
        { heading: "What should you send for a quotation?", paragraphs: [
          "Send photos of the wall or vanity, the approximate sizes or drawings, and the location of the property. Tell us the edge finish and whether you want a frame or backlighting. The cost depends on size, glass type, hardware and site conditions. We give an itemised quotation after a site survey or from your drawings.",
          <>Interior designers and fit-out companies with several mirrors in one project can send drawings or a BOQ through our <Link to="/glass-solutions-interior-fit-out-dubai" className="text-navy underline underline-offset-4">glass solutions for interior fit-out</Link> page.</>,
        ] },
      ]}
      gallery={SERVICE_GALLERIES[SLUG] ?? []}
      galleryTitle="Custom mirror installations"
      related={relatedFor(SLUG)}
      guide={{ to: "/blog/mirror-suppliers-dubai", label: "Mirror Suppliers in Dubai — Complete Buyer's Guide" }}
      faqs={[
        { q: "Who installs custom mirrors in Dubai?", a: "Glasser Technical Works LLC supplies and installs made-to-measure mirrors in Dubai and across the UAE, for villa bathrooms and vanities, dressing rooms, gyms, hotels and retail interiors." },
        { q: "Can a vanity mirror run full width from the counter to the ceiling?", a: "Yes. A full-width, counter-to-ceiling mirror is made to site measurements taken after the counter and tiles are fitted, with cut-outs or clearances for sockets, lights and taps. Very wide walls may need more than one panel." },
        { q: "Which mirror is best for a humid bathroom?", a: "Choose a mirror with sealed edges, fixed with a mirror-safe adhesive, and keep it slightly clear of standing water on the counter. Good ventilation helps prevent the backing from darkening at the edges." },
        { q: "What should I send to get a quotation for a custom mirror?", a: "Send photos of the wall or vanity, the sizes or drawings, your location and the finish you want. The cost depends on size, glass type, hardware and site conditions, and we give an itemised quotation after a site survey or from your drawings." },
        { q: "What sizes of custom mirrors do you make in Dubai?", a: "We manufacture custom mirrors in any size and shape — from small decorative pieces to large full-wall installations for hotels, gyms, and retail spaces." },
        { q: "How long does a custom mirror take to manufacture and install in Dubai?", a: "It depends on the size, shape, edge finish and fixing method. We confirm the programme in writing with your quotation." },
        { q: "Do you install mirrors in hotels and retail spaces in Dubai?", a: "Yes. We work with hospitality, retail, and residential clients across all seven Emirates supplying and installing bespoke mirrors to exact specifications." },
        { q: "What edge finishes are available for custom mirrors in Dubai?", a: "We offer polished, bevelled, flat-ground, and sandblasted edge finishes to suit your interior design requirements." },
      ]}
    />
  ),
});
