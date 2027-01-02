import { createFileRoute } from "@tanstack/react-router";
import { LocationPage, locationHead } from "@/components/site/LocationPage";

const PROPS = {
  slug: "glass-partition-al-qusais",
  area: "Al Qusais",
  landmarks: ["Al Nahda Metro", "Madina Mall", "Dubai Grand Hotel", "Sheikh Mohammed Bin Zayed Road", "Al Qusais Industrial Area"],
  blurb: "Glasser Technical Works LLC installs glass partitions in Al Qusais for offices, warehouses, showrooms and other commercial premises. Based in Al Qusais Industrial Area 3, our team reviews your drawings or surveys the space, then specifies suitable glazing, doors and aluminium framing for the layout, privacy and acoustic requirements of your Al Qusais project.",
  localContext: [
    "Al Qusais combines industrial plots, warehouses, showrooms and offices, so the right partition depends on how the premises operate. Glasser is based in Al Qusais Industrial Area 3, which makes the district a natural starting point for enquiries involving measured surveys, drawings and fabrication coordination. In a warehouse, a glazed office can separate administration from storage while keeping sightlines across the floor. Aluminium-framed systems suit practical workspaces where clear openings and durable doors matter. A showroom may instead favour frameless glazing that keeps products visible and gives customers an open view.",
    "For offices around the residential and commercial streets, single-glazed partitions can define meeting rooms and manager cabins without blocking daylight. Where conversations need more privacy, an acoustic double-glazed system can be considered alongside sealed doors and suitable framing. Retail units and clinics may need a combination of clear glass, privacy film and easy-clean surfaces. We review the proposed layout, existing ceiling and floor conditions, door positions and hardware before recommending the package. The quotation can then distinguish supply, installation and any enabling work so the Al Qusais scope is clear before fabrication begins.",
  ],
  faqs: [
    { q: "Do you install glass partitions in Al Qusais Industrial Area 3?", a: "Yes. Glasser Technical Works LLC is based in Al Qusais Industrial Area 3 and reviews partition enquiries for offices, warehouses, showrooms and other premises in the district. Send drawings or request a survey so dimensions, access and fixing conditions can be checked." },
    { q: "Which glass partition suits a warehouse office in Al Qusais?", a: "An aluminium-framed system can suit a practical warehouse office, while frameless glazing may be appropriate for a showroom or customer-facing space. The choice depends on the layout, privacy, acoustic needs, door requirements and existing structure." },
    { q: "Can you quote an Al Qusais showroom with both partitions and a shopfront?", a: "Yes. Provide the floor plan, frontage dimensions, door positions and finish references. We can separate the internal partition and shopfront elements in the scope so the glass, framing and hardware are clear before fabrication." },
  ],
  services: [
    { to: "/office-glass-partition-dubai", label: "Office glass partitions for Al Qusais workspaces" },
    { to: "/aluminium-fabrication-dubai", label: "Aluminium fabrication for Al Qusais premises" },
    { to: "/glass-shopfront-dubai", label: "Glass shopfronts for Al Qusais showrooms" },
  ],
  projects: [
    { to: "/projects/office-glass-partition-al-qusais", label: "Office glass partition project in Al Qusais" },
  ],
};
const meta = locationHead(PROPS);

export const Route = createFileRoute("/glass-partition-al-qusais")({
  head: meta.head,
  component: () => <LocationPage {...PROPS} />,
});
