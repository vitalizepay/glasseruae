import { createFileRoute } from "@tanstack/react-router";
import { LocationPage, locationHead } from "@/components/site/LocationPage";

const PROPS = {
  slug: "glass-partition-deira",
  area: "Deira",
  landmarks: ["Deira City Centre", "Al Rigga", "Gold Souk", "Clocktower Roundabout", "Port Saeed"],
  blurb: "Glasser Technical Works LLC installs glass partitions in Deira for offices, shops, clinics and older commercial buildings. We assess existing walls, ceilings, access and room requirements before proposing a suitable system. Whether the Deira space needs a simple glazed divider, an aluminium-framed office or a frameless frontage, we prepare the scope from drawings or a site survey.",
  localContext: [
    "Deira's older commercial buildings, trading offices, shops and clinics often require more attention to the existing shell than a new open-plan floor. Walls may not be perfectly square, ceiling construction can vary, and access routes may be shared with neighbouring tenants. A measured survey helps establish where a new partition can fix and whether the proposed door position works with the available circulation space. Aluminium-framed glazing can be a practical choice for offices that need clearly defined rooms and adaptable layouts.",
    "For shops, a frameless glazed frontage can maintain visibility into the unit, while an internal glass screen can separate storage, consultation or staff areas without making the premises feel closed. Clinics may need privacy film or frosting for consultation rooms, combined with clear reception glazing and carefully selected door hardware. In trading offices, single-glazed partitions can create meeting rooms and manager cabins; acoustic options can be considered where confidentiality is important. We review photographs, drawings and site measurements before specifying glass thickness, framing, doors and finishes. The resulting Deira proposal can set out how the new work meets the existing conditions rather than relying on a standard partition detail.",
  ],
  faqs: [
    { q: "Can you fit new glass partitions in older Deira buildings?", a: "Yes, subject to a survey of the existing conditions. We check walls, ceilings, floors, access and door positions before recommending fixings and a suitable frameless or aluminium-framed system." },
    { q: "Which glazing suits Deira shops and clinics?", a: "Shops often use clear glazed frontages to maintain visibility, while clinics may need frosted or filmed glass for consultation rooms. The final specification depends on privacy, circulation, door use and the existing premises." },
    { q: "How do you handle uneven walls or ceilings in a Deira partition project?", a: "We record the actual dimensions and fixing conditions during the survey, then detail the framing and panel sizes to suit. Any limitations or enabling work should be identified in the quotation rather than assumed." },
  ],
  services: [
    { to: "/glass-shopfront-dubai", label: "Glass shopfronts for Deira retail units" },
    { to: "/office-glass-partition-dubai", label: "Office glass partitions for Deira businesses" },
    { to: "/glass-door-installation-dubai", label: "Glass doors for Deira shops and clinics" },
  ],
  projects: [],
};
const meta = locationHead(PROPS);

export const Route = createFileRoute("/glass-partition-deira")({
  head: meta.head,
  component: () => <LocationPage {...PROPS} />,
});
