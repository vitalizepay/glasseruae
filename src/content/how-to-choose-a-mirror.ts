import type { BlogFAQ, BlogSection } from "@/components/site/BlogPost";

// Browser-safe copy for the mirror buying tips; shared by the article and the blog listing.
const faqs: BlogFAQ[] = [
  { q: "What is the best mirror for a home?", a: "There is no single best mirror. The best one for a room gives a clear, undistorted reflection, is sized to the wall and the furniture below it, suits the moisture in that room and is fixed safely. A plain, well-made mirror in the right size usually serves better than an elaborate one in the wrong size." },
  { q: "How big should a mirror be above a vanity or console?", a: "A common guide is to keep the mirror a little narrower than the furniture beneath it, so the two read as one group. Over a double vanity you can use one wide mirror or one mirror per basin. Leave a small gap above taps and splashbacks so the bottom edge stays dry and easy to clean." },
  { q: "Can I hang a heavy mirror on a plasterboard wall?", a: "Often yes, but not with ordinary screws alone. The fixings need to reach the framing behind the board or be rated for hollow walls and for the weight of the mirror. For large or heavy mirrors, or when you are unsure what is behind the wall, have it installed professionally." },
  { q: "How do I clean a mirror without streaks?", a: "Wipe off dust first, then use a small amount of glass cleaner or water with a little vinegar on a clean microfibre cloth, and finish with a dry cloth. Spray the cloth rather than the mirror, so liquid does not run to the edges and behind the glass." },
];

const sections: BlogSection[] = [
  {
    heading: "10 practical tips for choosing a mirror",
    paragraphs: [
      "Work through these in order. The first three decide most of the result, and the last four keep the mirror looking good and staying on the wall.",
    ],
    steps: [
      { title: "Start with the purpose", text: "Decide what the mirror is for before you look at styles. A mirror for getting dressed needs to show your full height. A vanity mirror needs a clear, close view of your face. A decorative mirror is there to add light and depth, so its position matters more than its detail." },
      { title: "Choose the size for the wall", text: "Measure the wall and any furniture underneath. A mirror that is a little narrower than the console, vanity or sideboard below it looks settled. On an empty wall, a larger mirror usually looks more deliberate than a small one floating in the middle. Mark the outline with masking tape to judge it before you buy." },
      { title: "Hang it at the right height", text: "Place the centre of the mirror close to eye level for the people who use it. In a family home, that often means choosing a taller mirror rather than hanging a small one higher or lower. For a full-length mirror, check that you can see both head and feet from where you will normally stand." },
      { title: "Pick a shape that balances the room", text: "Rectangular mirrors are the most practical and follow the lines of doors and furniture. Round and oval mirrors soften rooms with many straight edges. Arched mirrors add height. Unusual shapes work best as a single feature, not alongside several other statement pieces." },
      { title: "Decide on framed or frameless", text: "A frame protects the edges and adds colour or texture, but it also adds depth and weight. A frameless mirror with polished or bevelled edges looks lighter and is easier to wipe clean, which suits bathrooms and modern interiors. Match the frame finish to something already in the room, such as taps, handles or light fittings." },
      { title: "Check the glass quality", text: "Stand back and look at a straight line in the reflection, such as a door frame. It should stay straight as you move from side to side. Wavy or stretched reflections usually come from thin glass or poor backing, and are more noticeable on large mirrors. Look for clean edges with no chips and an even, unmarked backing." },
      { title: "Plan the lighting", text: "A mirror reflects whatever faces it. Place it where it will bounce daylight or a pleasant view, not a cluttered corner or a bare bulb. For grooming, light from both sides of the face or from around the mirror is kinder than a single light directly above, which casts shadows." },
      { title: "Allow for bathroom moisture", text: "Steam and splashes can damage the reflective backing over time, showing as dark spots at the edges. In bathrooms, choose a mirror made for humid rooms with sealed or protected edges, keep the lower edge clear of standing water, and make sure the room is ventilated. A demister pad is a useful extra if the mirror fogs every morning." },
      { title: "Fix it safely", text: "Mirrors are heavier than they look. Use fixings suited to both the wall type and the weight, and follow the maker's instructions for any adhesive. Large mirrors, mirrors above beds or sofas, and mirrors in children's rooms or home gyms are worth having installed professionally, with safety backing where it is available." },
      { title: "Keep cleaning simple", text: "Use a soft microfibre cloth and a mild glass cleaner. Spray the cloth, not the glass, and avoid abrasive pads and strong chemicals near the edges. If easy cleaning matters to you, a frameless mirror with few joints and no ornate frame will take the least effort." },
    ],
  },
  {
    heading: "Room-by-room guide",
    paragraphs: [
      "Use this as a starting point, then adjust for the size of your room and the people using it.",
    ],
    table: {
      caption: "Suggested mirror choices by room",
      headers: ["Room", "Good choice", "Watch for"],
      rows: [
        ["Entrance hall", "A tall or full-length mirror near the door for a last check before leaving.", "Enough standing distance to see yourself fully."],
        ["Living room", "One large mirror over a console or opposite a window.", "Reflections of the television or bright lamps."],
        ["Dining room", "A wide mirror along the longest wall to add depth.", "Hanging it so low that seated guests face themselves all evening."],
        ["Bedroom or dressing area", "A full-length mirror, on the wall or a wardrobe door.", "Secure fixing and good light in front of you, not behind."],
        ["Bathroom", "A moisture-resistant vanity mirror about the width of the basin unit.", "Sealed edges, ventilation and a gap above the taps."],
        ["Home gym", "Large wall mirrors fitted flat to a sound wall.", "Safety backing and professional installation."],
        ["Narrow corridor", "A long horizontal mirror or a series of slim panels.", "Projecting frames that people may brush against."],
      ],
    },
  },
  {
    heading: "Ready-made or made to measure?",
    paragraphs: [
      "A ready-made mirror is quick and works well when a standard size suits the wall. Made-to-measure is worth considering when the mirror must fit a niche, run wall to wall, follow an unusual shape or be cut around sockets and lights. If you are in the UAE and need a mirror cut and fitted to your space, our [custom mirrors service](/services/custom-mirrors-dubai) explains what we supply and install.",
      "Whichever route you take, measure twice, check the wall type before buying fixings, and think about how the mirror will get into the room. Large mirrors may not fit a lift or a tight staircase.",
    ],
  },
];

export const mirrorTips = {
  slug: "how-to-choose-a-mirror",
  title: "How to Choose a Mirror: 10 Practical Tips for Your Home",
  description: "How to choose a mirror: 10 practical tips on purpose, size, height, shape, frame, glass quality, lighting and safe fixing, plus a room-by-room guide.",
  excerpt: "Ten practical tips and a room-by-room table for choosing a mirror that fits the space and stays safely on the wall.",
  date: "2026-12-24",
  updatedLabel: "24 December 2026",
  imageAlt: "Vanity mirror above a marble basin unit",
  intro: "A mirror is simple to buy and easy to get slightly wrong: too small for the wall, hung too high, or fixed with the wrong screws. These tips cover the decisions that matter, in the order you will meet them.",
  quickAnswer: "To choose a mirror, decide what it is for, pick a size that suits the wall and the furniture below it, and hang it so the centre sits near eye level. Then check that the reflection is clear and undistorted and that the fixing suits the wall. The best mirror is not a particular style or brand: it is one that fits the space, copes with the room's moisture and is fixed safely.",
  sections,
  faqs,
  serviceLinks: [
    { to: "/services/custom-mirrors-dubai", label: "Custom Mirrors" },
    { to: "/shower-glass-dubai", label: "Shower Glass Dubai" },
  ],
  related: [
    { to: "/blog/shower-glass-installation-guide-dubai", label: "Shower Glass Installation Guide Dubai" },
    { to: "/blog/mirror-suppliers-dubai", label: "Mirror Suppliers in Dubai: The Complete Buyer's Guide" },
    { to: "/blog/back-painted-glass-dubai", label: "Back Painted Glass in Dubai: Colours, Uses and Cost" },
  ],
  ctaHeading: "Need a mirror made to measure?",
  ctaText: "Send the wall dimensions, a photo and the room it is for, and we will advise on a suitable mirror.",
};
