import { createFileRoute, Link } from "@tanstack/react-router";
import { Layout } from "@/components/site/Layout";
import { Breadcrumbs, breadcrumbJsonLd } from "@/components/site/Breadcrumbs";
import { StickyCTA } from "@/components/site/StickyCTA";
import { QuoteForm } from "@/components/site/QuoteForm";
import { SEO_LOCATIONS, businessJsonLd, faqJsonLd } from "@/lib/seo";
import { FaqList } from "@/components/site/FaqList";
import { MapPin, ArrowRight } from "lucide-react";

const T = "Areas We Serve | Glass & Aluminium Across the UAE | Glasser";
const D = "Glasser Technical Works covers Dubai, Sharjah, Ajman and Abu Dhabi — including Al Qusais, Al Nahda, Deira, Business Bay, Dubai Marina, JVC and more.";
const URL = "https://www.glasseruae.com/areas-we-serve";

const ZONES = [
  { city: "Dubai", areas: ["Al Qusais", "Al Nahda", "Deira", "Business Bay", "Dubai Marina", "JVC", "DIFC", "JLT", "Downtown", "Jumeirah", "Dubai Hills", "Al Barsha"] },
  { city: "Sharjah", areas: ["Al Majaz", "Al Nahda Sharjah", "Al Qasimia", "Sharjah Industrial Area", "University City"] },
  { city: "Ajman", areas: ["Ajman Corniche", "Al Jurf", "Al Nuaimiya"] },
  { city: "Abu Dhabi", areas: ["Khalifa City", "Al Reem Island", "Yas Island", "Mussafah"] },
];

const AREA_NOTES: { area: string; to?: string; text: string }[] = [
  { area: "Al Qusais", to: "/glass-partition-al-qusais", text: "Glasser Technical Works LLC is based in Al Qusais Industrial Area 3, so this is our home district. Al Qusais combines offices, clinics, showrooms and residential buildings, and we take enquiries here for office glass partitions, glass doors, shopfronts and aluminium work." },
  { area: "Al Nahda", to: "/glass-partition-al-nahda", text: "Al Nahda sits on the Dubai–Sharjah border, a short distance from our Al Qusais base. The area has many clinics, small offices, retail units and apartment buildings. When you enquire, tell us whether your building is on the Dubai or the Sharjah side." },
  { area: "Deira", to: "/glass-partition-deira", text: "Deira is one of Dubai's older commercial districts, with trading offices, clinics and busy retail streets. In older buildings, lift sizes, staircases and delivery access can limit the size of glass panels, so send photos of the access route along with your layout." },
  { area: "Business Bay", to: "/glass-partition-business-bay", text: "Business Bay is dominated by office towers. Fit-out work here normally follows building-management rules on approvals, deliveries and working hours, so share the landlord's fit-out guidelines with your drawings when you ask for an office partition quotation." },
  { area: "Dubai Marina", to: "/glass-partition-dubai-marina", text: "Dubai Marina is mainly residential towers, hotels and waterfront shops and restaurants. Work that suits the area includes balcony glass railings, shower glass, mirrors and shopfronts. Tell us the floor level and lift dimensions, because they decide how large each glass panel can be." },
  { area: "JVC", to: "/glass-partition-jvc", text: "Jumeirah Village Circle is a residential community of villas, townhouses and low-rise apartment buildings with ground-floor shops. Common requirements include shower glass, vanity mirrors, balcony railings and small shopfronts or office partitions." },
  { area: "Sharjah", to: "/glass-partition-sharjah", text: "Sharjah borders Al Qusais, so it is close to our base. We serve offices, clinics, retail units and villas in areas such as Al Majaz, Al Nahda Sharjah, Al Qasimia, University City and the Sharjah industrial areas." },
  { area: "Ajman", to: "/glass-partition-ajman", text: "In Ajman we serve residential and commercial clients, including villas, small offices and retail units around Ajman Corniche, Al Jurf and Al Nuaimiya. Aluminium doors and windows, glass partitions, shower glass and shopfronts can be quoted from drawings or site photos." },
  { area: "Abu Dhabi", text: "We also take on projects in Abu Dhabi, including Khalifa City, Al Reem Island, Yas Island and Mussafah. Because of the distance, it helps to send drawings, sizes and photos first so the scope is clear before a site visit is arranged." },
];

const FAQS = [
  { q: "Which areas does Glasser Technical Works serve?", a: "We serve Dubai, Sharjah, Ajman and Abu Dhabi, including Al Qusais, Al Nahda, Deira, Business Bay, Dubai Marina and JVC. We also deliver and install in the other emirates." },
  { q: "Where is Glasser based?", a: "Our address is Al Qusais Industrial Area 3, Dubai, United Arab Emirates. We are open Monday to Saturday, 09:00 to 20:00, and closed on Sunday." },
  { q: "Do you work outside Dubai?", a: "Yes. We take on glass and aluminium projects in Sharjah, Ajman, Abu Dhabi and the other emirates. Send your drawings, sizes and site photos first so the scope is clear before a visit." },
  { q: "How do I request a quotation for my area?", a: "Send the building location, drawings or photos and sizes through the enquiry form, by WhatsApp or phone on +971 56 840 0838, or by email to sales@glasseruae.com. We give an itemised quotation after a site survey or from your drawings." },
];

export const Route = createFileRoute("/areas-we-serve")({
  head: () => ({
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: T }, { name: "description", content: D },
      { property: "og:title", content: T }, { property: "og:description", content: D },
      { property: "og:url", content: URL },
    ],
    links: [{ rel: "canonical", href: URL }],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(breadcrumbJsonLd([{ label: "Home", to: "/" }, { label: "Areas We Serve" }])) },
      { type: "application/ld+json", children: JSON.stringify(businessJsonLd({ areaServed: ZONES.flatMap((z) => [z.city, ...z.areas]) })) },
      { type: "application/ld+json", children: JSON.stringify(faqJsonLd(FAQS)) },
    ],
  }),
  component: () => (
    <Layout>
      <section className="pt-32 pb-12 bg-surface">
        <div className="container mx-auto px-6 max-w-5xl">
          <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Areas We Serve" }]} />
          <span className="mt-6 inline-block text-[11px] uppercase tracking-[0.3em] text-orange font-semibold">Coverage</span>
          <h1 className="text-4xl md:text-6xl text-navy mt-4 font-light leading-tight">Areas We Serve</h1>
          <p className="mt-6 text-lg text-muted-foreground font-light max-w-3xl">Discuss glass and aluminium installation for projects across Dubai and other UAE emirates — Dubai, Sharjah, Ajman and Abu Dhabi.</p>
        </div>
      </section>

      <section className="py-16 bg-background">
        <div className="container mx-auto px-6 max-w-6xl grid md:grid-cols-2 gap-6">
          {ZONES.map((z) => (
            <div key={z.city} className="p-6 rounded-2xl border border-border bg-surface">
              <h2 className="text-2xl text-navy font-medium flex items-center gap-2"><MapPin className="text-orange" size={18} /> {z.city}</h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {z.areas.map((a) => (
                  <span key={a} className="inline-flex items-center px-3 py-1.5 rounded-full bg-background border border-border text-sm text-navy">{a}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="py-16 bg-surface">
        <div className="container mx-auto px-6 max-w-3xl">
          <h2 className="text-2xl md:text-3xl text-navy font-medium mb-8">Glass and aluminium work by area</h2>
          <div className="space-y-8">
            {AREA_NOTES.map((n) => (
              <article key={n.area}>
                <h3 className="text-xl text-navy font-medium mb-2">{n.area}</h3>
                <p className="text-muted-foreground font-light leading-relaxed">
                  {n.text}{n.to && <> <Link to={n.to} className="text-navy underline underline-offset-4 hover:text-orange">Glass partitions in {n.area}</Link>.</>}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-background">
        <div className="container mx-auto px-6 max-w-5xl">
          <h2 className="text-2xl md:text-3xl text-navy font-medium mb-6">Dedicated location pages</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {SEO_LOCATIONS.map((l) => (
              <Link key={l.to} to={l.to} className="p-4 rounded-xl border border-border bg-background hover:border-orange transition flex items-center justify-between">
                <span className="text-navy">{l.label}</span><ArrowRight size={14} className="text-orange" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FaqList faqs={FAQS} />

      <section className="py-20 bg-background">
        <div className="container mx-auto px-6 max-w-3xl">
          <QuoteForm />
        </div>
      </section>

      <StickyCTA />
    </Layout>
  ),
});
