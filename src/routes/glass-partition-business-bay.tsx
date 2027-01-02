import { createFileRoute } from "@tanstack/react-router";
import { LocationPage, locationHead } from "@/components/site/LocationPage";

const PROPS = {
  slug: "glass-partition-business-bay",
  area: "Business Bay",
  landmarks: ["Bay Square", "Executive Towers", "The Opus", "Business Bay Metro", "JW Marriott Marquis"],
  blurb: "Glasser Technical Works LLC installs glass partitions in Business Bay for office towers, meeting rooms and commercial fit-outs. We review the planned layout, acoustic needs and building requirements before recommending frameless, aluminium-framed or double-glazed systems. Send your Business Bay drawings, finishes and door requirements for a partition proposal tailored to the workplace.",
  localContext: [
    "Business Bay office towers typically need partitions that support focused work, client meetings and flexible team layouts within a professional fit-out. Frameless single-glazed systems can keep an open-plan floor bright while defining manager offices and informal meeting spaces. For boardrooms and confidential discussions, acoustic double-glazed partitions with well-detailed doors and seals can be considered. Aluminium-framed systems may suit a more expressed grid or a layout that needs repeated door modules.",
    "The design should start with the tenant's space plan, reflected ceiling layout and required room uses rather than a standard glass specification. Door swings, manifestation, privacy requirements and the relationship with existing lighting and air-conditioning diffusers all affect the final partition lines. Where the building has specific fit-out or access procedures, those requirements should be provided to the project team before fabrication. We can review drawings and finish references, then coordinate the glass, aluminium framing and hardware as one package. This approach gives Business Bay tenants, designers and main contractors a clear scope for meeting rooms, executive offices and open-plan work areas without over-specifying systems where a simpler glazed divider is sufficient.",
  ],
  faqs: [
    { q: "Which glass partitions suit Business Bay meeting rooms?", a: "Acoustic double-glazed partitions can be considered where speech privacy is important, while single-glazed systems may suit less sensitive rooms. Doors, seals and surrounding construction also affect the result, so the complete room build-up should be reviewed." },
    { q: "Can a Business Bay office keep an open feel with glass partitions?", a: "Yes. Frameless glazing can define offices and meeting rooms while retaining daylight and sightlines. Manifestation or privacy film can be added where needed without making every room fully opaque." },
    { q: "What drawings are useful for a Business Bay office partition quotation?", a: "Provide the space plan, reflected ceiling layout if available, door schedule, finish references and any building fit-out requirements. These help us review partition lines, glazing, hardware and coordination with other trades." },
  ],
  services: [
    { to: "/office-glass-partition-dubai", label: "Acoustic office partitions for Business Bay" },
    { to: "/glass-door-installation-dubai", label: "Glass doors for Business Bay meeting rooms" },
    { to: "/aluminium-works-dubai", label: "Aluminium works for Business Bay fit-outs" },
  ],
  projects: [],
};
const meta = locationHead(PROPS);

export const Route = createFileRoute("/glass-partition-business-bay")({
  head: meta.head,
  component: () => <LocationPage {...PROPS} />,
});
