import type { BlogFAQ, BlogSection } from "@/components/site/BlogPost";

// Browser-safe copy for the aluminium vs uPVC comparison; shared by the article and the blog listing.
const faqs: BlogFAQ[] = [
  { q: "Is aluminium or uPVC better for windows in Dubai?", a: "Neither is better in every case. Aluminium suits large panes, slim frames, sliding doors and commercial buildings, as long as the frames have a thermal break. uPVC suits standard-sized windows where insulation and budget come first. The glass, the seals and the installation matter as much as the frame material." },
  { q: "Do aluminium windows make a room hotter?", a: "A plain aluminium frame conducts heat, so it can feel hot to the touch and pass some heat indoors. A thermally broken frame has an insulating barrier between the outer and inner sections, which reduces this. Most of the heat entering through a window comes through the glass, so the glazing specification deserves equal attention." },
  { q: "Do uPVC windows last in a hot, sunny climate?", a: "Good-quality uPVC made for hot, sunny regions can perform well. Lower-grade material may discolour or become brittle over time. Ask the supplier which climate the profile is made for, whether the profiles are steel-reinforced, and what the written warranty covers." },
  { q: "Can I mix aluminium and uPVC in the same home?", a: "Yes, although the frames will not match exactly in thickness or finish. A common approach is aluminium for large sliding doors and feature glazing, with one material kept consistent on each elevation so the difference is not noticeable from outside." },
];

const sections: BlogSection[] = [
  {
    heading: "Aluminium vs uPVC at a glance",
    paragraphs: [
      "Both materials make a good window when they are specified and fitted properly. The differences are mostly about how much glass you want, how slim the frame should look and how the frame deals with heat.",
    ],
    table: {
      caption: "Aluminium and uPVC window frames compared",
      headers: ["Factor", "Aluminium", "uPVC"],
      rows: [
        ["Strength", "Strong and stiff, so narrow sections can carry large, heavy glass.", "Less stiff. Relies on steel reinforcement inside the profile, so sections are bulkier."],
        ["Frame width", "Slim frames and more visible glass.", "Wider frames and slightly less glass in the same opening."],
        ["Heat", "Metal conducts heat, so a thermal break is needed. Without one, frames get hot.", "A naturally poor conductor of heat. Insulates well without extra components."],
        ["Noise", "Good with tight seals and suitable glazing.", "Good with tight seals and suitable glazing."],
        ["Maintenance", "Wash frames, tracks and drainage holes now and then. Powder coating is hard-wearing.", "Wash now and then. Lower-grade material can discolour or turn brittle in strong sun."],
        ["Colours", "Wide choice of powder-coated colours, plus anodised and wood-effect finishes.", "Mostly white. Other colours usually come as laminated foils in a narrower range."],
        ["Large openings", "Well suited to wide sliding doors, tall fixed panes and shopfronts.", "Best kept to standard window and door sizes."],
        ["Typical use", "Villas with large glazing, towers, offices and shopfronts.", "Standard villa and apartment windows, especially replacements."],
      ],
    },
  },
  {
    heading: "What the table does not show",
    paragraphs: [
      "Frame material is only part of the result. Most of the sun's heat comes through the glass, not the frame, so double glazing with a solar-control coating usually changes comfort more than switching material. Noise works the same way: gaps around a badly fitted window let in more sound than any frame.",
      "Dust and wind-driven sand are the other local factor. Sliding systems of either material need clean tracks and clear drainage holes to keep running smoothly, and brush seals wear over time. Ask how seals and rollers are replaced before you choose a system.",
    ],
  },
  {
    heading: "Villas",
    paragraphs: [
      "Villas are where the choice is most open. If the design has wide sliding doors to a garden or pool, tall fixed panes or corner glazing, aluminium is normally the practical route because the frame has to carry large, heavy glass without becoming thick. Thermally broken [aluminium windows](/services/aluminium-windows-dubai) and matching [aluminium doors](/services/aluminium-doors-dubai) also keep one colour and one sightline across the whole elevation.",
      "If the villa has ordinary punched window openings and the aim is a cooler, quieter bedroom at a sensible cost, uPVC is a reasonable option. Check how the wider frame will look in smaller openings, and whether the colour you want is available.",
    ],
  },
  {
    heading: "Apartments",
    paragraphs: [
      "In an apartment the decision is often made for you. The outside of the building usually has to stay uniform, so check with the building management or owners' association before ordering anything that changes the frame colour, the frame type or the way a window opens.",
      "Where replacement is allowed, matching the existing system is usually simplest. In towers, wind load and safe opening limits matter more than in low-rise homes, so the supplier should confirm that the proposed system suits the height and position of the unit. Inside the apartment, secondary glazing or better seals can sometimes fix a noise problem without touching the external frame.",
    ],
  },
  {
    heading: "Commercial buildings",
    paragraphs: [
      "Offices, shopfronts, showrooms and towers are almost always built with aluminium. Curtain walls, shopfront systems and large entrance doors need the stiffness of metal, fire and safety requirements are set by the project consultant, and the frames have to coordinate with cladding, signage and automatic doors.",
      "uPVC may appear in staff accommodation or small low-rise buildings with standard windows, but it is rarely the choice for a commercial frontage. For commercial work, the more useful comparison is between aluminium systems: thermally broken or not, sliding or hinged, and which glass specification the consultant has set.",
    ],
  },
  {
    heading: "What to ask before ordering",
    paragraphs: [
      "These questions apply to either material and make quotations easier to compare. Glasser's own work is in glass and aluminium, so that is what we can quote for, but the same checks are worth making with any supplier.",
    ],
    steps: [
      { title: "Is the frame thermally broken or reinforced?", text: "For aluminium, ask whether the profile has a thermal break. For uPVC, ask whether the profiles are steel-reinforced and made for hot climates." },
      { title: "What glass is included?", text: "Ask for the glass build-up in writing: single or double glazed, the thickness of each pane, and any solar-control or acoustic layer." },
      { title: "Which hardware is used?", text: "Handles, hinges, rollers and locks wear first. Ask for the brand or grade and whether spare parts are available locally." },
      { title: "How will it be sealed and drained?", text: "Ask how the frame is fixed and sealed to the wall, and where water that enters the track drains out." },
      { title: "What does the warranty cover?", text: "Get the warranty in writing and check whether it covers the frame finish, the hardware, the glass units and the installation separately." },
      { title: "Who measures and installs?", text: "A site measurement before fabrication avoids most fitting problems. Ask whether the supplier's own team installs or a third party does." },
    ],
  },
];

export const windowsGuide = {
  slug: "aluminium-vs-upvc-windows-dubai",
  title: "Aluminium vs uPVC Windows in Dubai: Which Is Better?",
  description: "Aluminium vs uPVC windows in Dubai compared: strength, frame width, heat, noise, upkeep and colours, with advice for villas, apartments and offices.",
  excerpt: "A balanced comparison of aluminium and uPVC window frames for villas, apartments and commercial buildings.",
  date: "2026-12-24",
  updatedLabel: "24 December 2026",
  imageAlt: "Illustrative modern villa with dark aluminium-framed windows and sliding doors",
  intro: "Aluminium and uPVC are the two frame materials most people compare when replacing or specifying windows. This guide sets out where each one works well and where it does not, without assuming one answer suits every building.",
  quickAnswer: "Aluminium is usually the better choice in Dubai when you want large panes, slim frames, sliding doors or a commercial finish, provided the frames are thermally broken. uPVC is a sensible choice for standard-sized villa and apartment windows where insulation and budget matter more than slim frames. Neither wins in every case: the glass, the seals and the installation affect comfort as much as the frame.",
  sections,
  faqs,
  serviceLinks: [
    { to: "/services/aluminium-windows-dubai", label: "Aluminium Windows" },
    { to: "/services/aluminium-doors-dubai", label: "Aluminium Doors" },
    { to: "/aluminium-works-dubai", label: "Aluminium Works Dubai" },
  ],
  related: [
    { to: "/blog/aluminium-fabrication-services-dubai", label: "Aluminium Fabrication Services in Dubai" },
    { to: "/blog/acoustic-glass-dubai", label: "Acoustic Glass in Dubai: How Soundproof Glass Works" },
  ],
  ctaHeading: "Comparing window quotations?",
  ctaText: "Share your drawings or opening sizes and we will explain the aluminium options for your project.",
};
