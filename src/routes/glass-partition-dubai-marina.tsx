import { createFileRoute } from "@tanstack/react-router";
import { LocationPage, locationHead } from "@/components/site/LocationPage";

const PROPS = {
  slug: "glass-partition-dubai-marina",
  area: "Dubai Marina",
  landmarks: ["Marina Walk", "JBR", "Marina Mall", "Pier 7", "Dubai Marina Metro"],
  blurb: "Glasser Technical Works LLC installs glass partitions in Dubai Marina for waterfront apartments, retail units and commercial spaces. We consider room use, coastal exposure, hardware finishes and building access when recommending a system. Share your Dubai Marina drawings or arrange a survey to discuss partitions, shower glass, railings and suitable corrosion-resistant hardware.",
  localContext: [
    "Dubai Marina waterfront apartments and retail units need glass systems that respond to both the interior layout and the coastal setting. In an apartment, a glazed divider can create a study or separate a living area while preserving views and daylight. Shower screens and balcony or terrace railings may form part of the same wider glass package, but each application needs its own specification. Hardware and finishes should be selected with exposure, cleaning and the manufacturer's guidance in mind; corrosion-resistant options are particularly important near the waterfront.",
    "For retail and hospitality units, frameless glazing can keep displays and views open, while aluminium-framed systems can provide defined entrances and durable door arrangements. Restaurants or offices that need quieter meeting areas may consider acoustic glazing, subject to the room layout and required performance. Access through lifts, service corridors and occupied public areas should be planned before materials are delivered. We review drawings, photographs and site measurements to establish panel sizes, door positions, hardware and finishes. The Dubai Marina scope can then separate partitions, shower glass and railings clearly, allowing each system to be assessed against its location and use rather than treating every opening as the same.",
  ],
  faqs: [
    { q: "What hardware suits glass near the Dubai Marina waterfront?", a: "Hardware and finishes should be selected for the exposure and cleaning conditions, with corrosion-resistant options considered near the waterfront. We review the location and manufacturer's guidance before specifying the fittings." },
    { q: "Can you combine partitions, shower glass and railings in one Dubai Marina enquiry?", a: "Yes. List each area and provide drawings, photographs or measurements for the apartment or retail unit. We can separate the systems in the scope because partitions, shower screens and railings use different glass and fixing details." },
    { q: "How is access planned for a Dubai Marina apartment or retail unit?", a: "Share building access, lift, delivery and working-hour requirements with the project team. We also need accurate dimensions and fixing details so panels and hardware can be planned before delivery to the premises." },
  ],
  services: [
    { to: "/shower-glass-dubai", label: "Shower glass for Dubai Marina apartments" },
    { to: "/glass-railing-dubai", label: "Glass railings for Dubai Marina properties" },
    { to: "/glass-partition-dubai", label: "Glass partitions for Dubai Marina interiors" },
  ],
  projects: [
    { to: "/projects/glass-railing-dubai-marina", label: "Glass railing project in Dubai Marina" },
  ],
};
const meta = locationHead(PROPS);

export const Route = createFileRoute("/glass-partition-dubai-marina")({
  head: meta.head,
  component: () => <LocationPage {...PROPS} />,
});
