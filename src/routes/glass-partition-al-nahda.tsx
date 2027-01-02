import { createFileRoute } from "@tanstack/react-router";
import { LocationPage, locationHead } from "@/components/site/LocationPage";

const PROPS = {
  slug: "glass-partition-al-nahda",
  area: "Al Nahda",
  landmarks: ["Sahara Centre", "Al Nahda Park", "NMC Hospital Al Nahda", "Al Nahda Metro Station", "Stadium Metro"],
  blurb: "Glasser Technical Works LLC installs glass partitions in Al Nahda, Dubai, for residential buildings, clinics, schools and small commercial spaces. We review room use, privacy, access and existing finishes before recommending frameless or aluminium-framed glazing. Send drawings or arrange a site survey so the Al Nahda partition layout, doors and hardware can be quoted clearly.",
  localContext: [
    "Al Nahda's mid-rise residential buildings, clinics and schools call for different partition details even when the glazed appearance is similar. In apartments, a glass divider can separate a study or living area while retaining daylight; the survey should check the existing floor, ceiling and wall finishes before fixing positions are agreed. Clinics often need a balance between visible reception areas and private consultation rooms. Frosted or manifestation bands can provide privacy while keeping the frontage welcoming, and door hardware should suit frequent daily use.",
    "For school and training spaces, the layout should consider circulation, supervision and the intended room use before glass and door types are selected. Aluminium-framed partitions can give a clear, robust grid for offices and classrooms, while frameless systems may suit reception or administrative areas where a lighter appearance is preferred. Small commercial units around Al Nahda can combine a glazed frontage with an internal office or meeting room. We review drawings, photographs and site measurements to establish the glass specification, door swing, hardware and finish schedule. This gives owners and fit-out teams a defined Al Nahda scope without assuming that one system fits every building.",
  ],
  faqs: [
    { q: "Which glass partitions suit Al Nahda clinics?", a: "Clinics often need clear reception glazing alongside private consultation rooms. Frosted glass or privacy film can be considered for consultation areas, while door hardware and manifestation should suit the room use and the building's requirements." },
    { q: "Can glass partitions be used in Al Nahda apartments?", a: "Yes, a glass divider can separate a study or living area while retaining daylight. We check the existing floor, wall and ceiling finishes, the required opening and the fixing conditions before recommending a system." },
    { q: "What should I send for an Al Nahda school or office partition enquiry?", a: "Send the floor plan, room uses, photographs and any finish or door requirements. For a school, also identify circulation and supervision needs so the proposed layout can be reviewed against the intended use." },
  ],
  services: [
    { to: "/glass-partition-dubai", label: "Glass partitions for Al Nahda homes and clinics" },
    { to: "/glass-door-installation-dubai", label: "Glass doors for Al Nahda interiors" },
    { to: "/shower-glass-dubai", label: "Shower glass for Al Nahda apartments" },
  ],
  projects: [],
};
const meta = locationHead(PROPS);

export const Route = createFileRoute("/glass-partition-al-nahda")({
  head: meta.head,
  component: () => <LocationPage {...PROPS} />,
});
