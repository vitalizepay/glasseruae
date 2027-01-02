import { createFileRoute } from "@tanstack/react-router";
import { LocationPage, locationHead } from "@/components/site/LocationPage";

const PROPS = {
  slug: "glass-partition-sharjah",
  area: "Sharjah",
  landmarks: ["Al Majaz Waterfront", "Sahara Centre", "University City", "Al Nahda Sharjah", "Sharjah Industrial Area"],
  blurb: "Glasser Technical Works LLC installs glass partitions in Sharjah for offices, shopfronts and industrial-unit interiors. Working from our Dubai base, we review drawings or survey the premises to understand access, room use and finish requirements. For a Sharjah project, we can specify frameless or aluminium-framed partitions with doors and hardware suited to the proposed layout.",
  localContext: [
    "Sharjah is a separate emirate from Dubai, and its offices, shopfronts and industrial units need a scope that reflects the individual premises rather than a Dubai location label. In commercial offices, frameless partitions can create meeting rooms and manager cabins while preserving daylight. Aluminium-framed systems may suit larger workplace grids, training rooms or administrative areas where repeated doors and defined modules are useful. Acoustic glazing can be considered for confidential meetings, subject to the required performance and surrounding construction.",
    "For shopfronts, the entrance, glazing and hardware should be planned together so the frontage suits the unit and its day-to-day use. Industrial-unit offices often need a practical enclosure within a larger warehouse or workshop; the survey should establish the base, fixing conditions, access and relationship with ongoing operations. Retail and commercial premises may also require privacy film, manifestation or a combination of clear and frosted glass. We review drawings, photographs and measurements from our Dubai base before specifying the Sharjah package. The proposal can then set out the partition, shopfront and aluminium work required for that particular site, with each element described separately where the project combines more than one system.",
  ],
  faqs: [
    { q: "Do you install glass partitions in Sharjah as well as Dubai?", a: "Yes. Glasser serves Sharjah from its Dubai base. Send the site address, drawings and intended room uses so the team can review access, dimensions and the required partition or shopfront package." },
    { q: "Which systems suit Sharjah offices and industrial-unit offices?", a: "Frameless glazing can suit customer-facing offices and meeting rooms, while aluminium-framed systems can provide a practical grid for administrative areas. Acoustic options depend on the privacy required and the surrounding construction." },
    { q: "Can you quote a Sharjah shopfront together with internal partitions?", a: "Yes. Provide frontage and floor-plan drawings, door positions and finish references. The scope can identify the shopfront and internal partitions separately so their glass, framing and hardware requirements are clear." },
  ],
  services: [
    { to: "/glass-shopfront-dubai", label: "Glass shopfront systems for Sharjah units" },
    { to: "/office-glass-partition-dubai", label: "Office glass partitions for Sharjah workplaces" },
    { to: "/aluminium-works-dubai", label: "Aluminium works for Sharjah industrial units" },
  ],
  projects: [
    { to: "/projects/aluminium-shopfront-sharjah", label: "Aluminium shopfront project in Sharjah" },
  ],
};
const meta = locationHead(PROPS);

export const Route = createFileRoute("/glass-partition-sharjah")({
  head: meta.head,
  component: () => <LocationPage {...PROPS} />,
});
