import { createFileRoute } from "@tanstack/react-router";
import { LocationPage, locationHead } from "@/components/site/LocationPage";

const PROPS = {
  slug: "glass-partition-jvc",
  area: "JVC",
  landmarks: ["Circle Mall", "JVC District", "Al Khail Road", "JSS International School"],
  blurb: "Glasser Technical Works LLC installs glass partitions in JVC for apartments, villas, small offices and retail units. We review the available space, privacy needs and existing finishes before recommending frameless or aluminium-framed systems. Send your JVC layout, photos or drawings so we can define the glazing, doors and hardware for your quotation.",
  localContext: [
    "JVC's apartments, villas and small retail units create a varied partition brief. In an apartment, a glass screen can define a home office or divide a living space without losing borrowed light. Villas may call for larger glazed openings, shower enclosures or internal screens, with the layout checked against existing finishes and door positions. Small offices can use frameless partitions for a light, open appearance, or aluminium-framed systems where a clear grid and practical door modules are preferred.",
    "Ground-floor retail units often need a glazed frontage alongside a staff area, storage enclosure or consultation room. The entrance door, hardware and glass manifestation should be considered together so the frontage remains legible and easy to use. For residential bathrooms, shower glass requires accurate measurements and a suitable fixing arrangement rather than the same detailing as an office partition. We review the intended room use, available drawings, photographs and site dimensions before recommending the glass and frame package. This allows a JVC quotation to distinguish between internal partitions, shower screens, railings and shopfront glazing where more than one system is required, while keeping the proposed scope aligned with the property and its actual use.",
  ],
  faqs: [
    { q: "Which glass partitions suit JVC apartments and villas?", a: "A frameless screen can suit a home office or living-area divider, while aluminium framing may be preferred where a defined frame and door module are needed. The survey should check existing finishes, openings and fixing conditions." },
    { q: "Can you partition a small JVC retail or office unit?", a: "Yes. The layout can combine a glazed frontage with an internal office, store or consultation room. Provide the unit plan and intended room uses so the entrance, internal doors and glass specification can be coordinated." },
    { q: "Can a JVC quotation include shower glass as well as partitions?", a: "Yes. Identify the bathrooms and internal partition areas separately, with photographs and dimensions where available. Shower screens and office partitions require different measurements, hardware and fixing details." },
  ],
  services: [
    { to: "/shower-glass-dubai", label: "Shower glass for JVC apartments and villas" },
    { to: "/glass-railing-dubai", label: "Glass railings for JVC homes" },
    { to: "/glass-shopfront-dubai", label: "Glass shopfronts for JVC retail units" },
  ],
  projects: [
    { to: "/projects/shower-glass-installation-jvc", label: "Shower glass installation project in JVC" },
  ],
};
const meta = locationHead(PROPS);

export const Route = createFileRoute("/glass-partition-jvc")({
  head: meta.head,
  component: () => <LocationPage {...PROPS} />,
});
