import { createFileRoute, Link } from "@tanstack/react-router";
import { Layout } from "@/components/site/Layout";
import { Services } from "@/components/site/Services";
import { ServicesAccordion } from "@/components/site/ServicesAccordion";
import { Reveal, SplitWords } from "@/components/site/Reveal";
import { CTA } from "@/components/site/CTA";
import { FaqList } from "@/components/site/FaqList";
import { faqJsonLd } from "@/lib/seo";
import { breadcrumbJsonLd } from "@/components/site/Breadcrumbs";

const T = "Glass & Aluminium Services in Dubai | Glasser UAE";
const D = "Frameless glass partitions, shower enclosures, aluminium doors & windows, custom mirrors, office glass solutions and maintenance across the UAE.";

const FAQS = [
  { q: "What glass and aluminium services does Glasser provide?", a: "Glasser Technical Works LLC provides glass partitions, office glass partitions, shower glass, glass doors, shopfronts, glass railings, glass facades, skylights and custom mirrors, plus aluminium doors, windows and fabrication, in Dubai and across the UAE." },
  { q: "Do you work with interior designers and fit-out companies?", a: "Yes. Interior designers and fit-out companies can send drawings or a BOQ and receive one itemised quotation for the glass and aluminium package." },
  { q: "How much do glass and aluminium works cost in Dubai?", a: "The cost depends on size, glass type, hardware and site conditions. We give an itemised quotation after a site survey or from your drawings." },
  { q: "How do I request a quotation?", a: "Send your drawings, BOQ, photos or sizes through the enquiry form, by WhatsApp or phone on +971 56 840 0838, or by email to sales@glasseruae.com. We give an itemised quotation after a site survey or from your drawings." },
];

export const Route = createFileRoute("/services/")({
  head: () => ({
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: T },
      { name: "description", content: D },
      { property: "og:title", content: T },
      { property: "og:description", content: D },
      { property: "og:url", content: "https://www.glasseruae.com/services" },
    ],
    links: [{ rel: "canonical", href: "https://www.glasseruae.com/services" }],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(faqJsonLd(FAQS)) },
      { type: "application/ld+json", children: JSON.stringify(breadcrumbJsonLd([{ label: "Home", to: "/" }, { label: "Services" }])) },
    ],
  }),
  component: () => (
    <Layout>
      <div className="pt-32 pb-12 bg-surface text-center overflow-hidden">
        <Reveal as="span" className="block text-xs uppercase tracking-[0.3em] text-orange font-semibold" y={20} duration={0.8}>
          — Services
        </Reveal>
        <h1 className="text-5xl md:text-7xl text-navy mt-3 font-light leading-[1.05]">
          <SplitWords text="Premium glass" className="block" />
          <SplitWords text="& aluminium." className="block italic font-extralight" delay={0.15} />
        </h1>
        <Reveal as="p" className="mt-6 text-muted-foreground max-w-2xl mx-auto px-6 font-light" delay={0.3} y={40}>
          From bespoke partitions to full architectural facades — explore our complete range of services.
        </Reveal>
        <Reveal as="p" className="mt-4 text-muted-foreground max-w-2xl mx-auto px-6 font-light" delay={0.4} y={40}>
          Planning a commercial interior? See our <Link to="/glass-solutions-interior-fit-out-dubai" className="text-navy underline underline-offset-4">glass and aluminium solutions for fit-out companies</Link>. For daylight from above, see <Link to="/skylight-installation-dubai" className="text-navy underline underline-offset-4">skylight installation in Dubai</Link>.
        </Reveal>
      </div>
      <Services />
      <ServicesAccordion />
      <FaqList faqs={FAQS} />
      <CTA />
    </Layout>
  ),
});
