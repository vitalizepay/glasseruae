import { createFileRoute } from "@tanstack/react-router";
import { LocationPage, locationHead } from "@/components/site/LocationPage";

const PROPS = {
  slug: "glass-partition-ajman",
  area: "Ajman",
  landmarks: ["Ajman Corniche", "City Centre Ajman", "Ajman University", "Al Jurf"],
  blurb: "Glasser Technical Works LLC installs glass partitions in Ajman for offices, shopfronts and industrial units. Our team reviews your drawings or surveys the premises to confirm dimensions, access, privacy and door requirements. For each Ajman enquiry, we recommend suitable glazing and aluminium framing, then prepare an itemised scope based on the agreed layout and finishes.",
  localContext: [
    "Ajman is a separate emirate from Dubai, with offices, shopfronts and industrial units that can require different glass and aluminium packages. For a small office, frameless partitions can create a meeting room or manager cabin while keeping the floor visually open. Aluminium-framed systems may be better suited to repeated rooms, defined door modules or a more structured workplace layout. Acoustic glazing can be considered where private conversations or focused work require more separation from surrounding activity.",
    "Shopfront work should coordinate the glazed frontage, entrance door and hardware so the completed arrangement suits the retail unit and its use. In an industrial unit, a glazed office may need to sit within a larger operational space, making accurate survey information and clear fixing details especially important. Existing floors, walls and ceilings should be assessed before the partition specification is finalised. We review Ajman drawings, photographs and site measurements from our Dubai base, then identify the required glass, framing, doors and finishes. Where the enquiry combines an internal partition with a shopfront or other aluminium work, the scope can separate those elements so the client and project team can see exactly what is included.",
  ],
  faqs: [
    { q: "Do you serve Ajman from your Dubai base?", a: "Yes. Glasser reviews enquiries for offices, shopfronts and industrial units in Ajman. Send the site location, drawings or photographs and the intended use of each area so the required survey and scope can be planned." },
    { q: "Which partition system suits an Ajman industrial-unit office?", a: "An aluminium-framed system can suit a practical office within an industrial unit, while frameless glazing may be appropriate for a customer-facing area. The base, fixing conditions, access and door requirements should be checked first." },
    { q: "Can you quote an Ajman shopfront and office partitions together?", a: "Yes. Provide the frontage dimensions, floor plan, door positions and finish preferences. We can separate the shopfront and internal partition elements so the quotation describes the glass, aluminium framing and hardware for each." },
  ],
  services: [
    { to: "/glass-shopfront-dubai", label: "Glass shopfront systems for Ajman units" },
    { to: "/aluminium-works-dubai", label: "Aluminium works for Ajman industrial premises" },
    { to: "/office-glass-partition-dubai", label: "Office glass partitions for Ajman workplaces" },
  ],
  projects: [],
};
const meta = locationHead(PROPS);

export const Route = createFileRoute("/glass-partition-ajman")({
  head: meta.head,
  component: () => <LocationPage {...PROPS} />,
});
