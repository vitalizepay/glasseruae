import { breadcrumbJsonLd } from "@/components/site/Breadcrumbs";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Layout } from "@/components/site/Layout";
import partition from "@/assets/service-partition.jpg";
import shower from "@/assets/service-shower.jpg";
import aluminium from "@/assets/service-aluminium.jpg";
import office from "@/assets/project-office.jpg";
import hotel from "@/assets/project-hotel.jpg";
import villa from "@/assets/project-villa.jpg";
import hero from "@/assets/hero-dubai.jpg";
import curved from "@/assets/projects/ad-curved-1.jpg.asset.json";
import acoustic from "@/assets/projects/jumeirah-office-partition.jpg.asset.json";
import backpainted from "@/assets/projects/back-painted-glass-1.jpg.asset.json";
import mirror from "@/assets/luxury-bathroom-mirror.jpg.asset.json";
import smart from "@/assets/blog/smart-glass-dubai.jpg.asset.json";
import acousticPartition from "@/assets/blog/acoustic-glass-partition-dubai.jpg";
import pillar from "@/assets/blog/glass-aluminium-works-dubai.jpg.asset.json";
import facade from "@/assets/blog/high-rise-facade-dubai-hero.webp";
import premiumGlass from "@/assets/blog/premium-architectural-glass-dubai.webp.asset.json";
import premiumPartition from "@/assets/blog/premium-glass-partitions-dubai-concept.webp";
import { doorGuide } from "@/content/glass-doors-guide";
import doorReference from "@/assets/blog/glass-door-reference.webp.asset.json";
import { contractorsGuide } from "@/content/high-rise-contractors";
import contractorsHero from "@/assets/blog/high-rise-glass-installation-dubai.webp";
import { solutionsGuide } from "@/content/glass-aluminium-solutions";
import { interiorGuide } from "@/content/interior-design-partners";
import { windowsGuide } from "@/content/aluminium-vs-upvc-windows";
import { mirrorTips } from "@/content/how-to-choose-a-mirror";
import vanityMirror from "@/assets/marble-vanity-mirror.jpg.asset.json";


const T = "Blog — Glass & Aluminium Insights from Dubai | Glasser UAE";
const D = "Trends, guides and design ideas for glass partitions, shower enclosures, aluminium windows and mirror installations across the UAE.";
const URL = "https://www.glasseruae.com/blog";

const POSTS = [
  { slug: windowsGuide.slug, title: windowsGuide.title, img: aluminium, alt: windowsGuide.imageAlt, cat: "Comparison", to: "/blog/aluminium-vs-upvc-windows-dubai" as const, excerpt: windowsGuide.excerpt, date: windowsGuide.date },
  { slug: mirrorTips.slug, title: mirrorTips.title, img: vanityMirror.url, alt: mirrorTips.imageAlt, cat: "Home", to: "/blog/how-to-choose-a-mirror" as const, excerpt: mirrorTips.excerpt, date: mirrorTips.date },
  { slug: interiorGuide.slug, title: interiorGuide.title, img: doorReference.url, alt: "Office glass enclosure used as an interior design reference", cat: "Interior Design", to: "/blog/glass-aluminium-interior-design-companies-dubai" as const, excerpt: interiorGuide.excerpt, date: interiorGuide.date },
  { slug: solutionsGuide.slug, title: solutionsGuide.title, img: pillar.url, alt: "Architectural reference of glass partitions and aluminium framing", cat: "Guide", to: "/blog/glass-and-aluminium-works-dubai" as const, excerpt: solutionsGuide.excerpt, date: solutionsGuide.modified },
  { slug: contractorsGuide.slug, title: contractorsGuide.title, img: contractorsHero, alt: "High-rise glass and aluminium installation in Dubai", cat: "Contractors", to: "/blog/high-rise-glass-aluminium-contractors-dubai" as const, excerpt: contractorsGuide.excerpt, date: contractorsGuide.date },
  { slug: doorGuide.slug, title: doorGuide.title, img: doorReference.url, alt: "Glass office enclosure and door framing used as a design reference", cat: "Specification", to: "/blog/glass-doors-dubai" as const, excerpt: doorGuide.excerpt, date: doorGuide.date },
  { slug: "premium-architectural-glass-solutions-dubai", title: "Premium Architectural Glass Solutions in Dubai", img: premiumGlass.url, alt: "Architectural reference of a luxury villa with expansive glazing", cat: "Architecture", to: "/blog/premium-architectural-glass-solutions-dubai" as const },
  { slug: "premium-glass-partitions-dubai-aed-400k-project", title: "Premium Glass Partitions Dubai: AED 400,000 Completed Order", img: premiumPartition, alt: "Editorial illustration of premium glass partitions, not the completed order", cat: "Completed Order", to: "/blog/premium-glass-partitions-dubai-aed-400k-project" as const },
  { slug: "high-rise-building-facade-dubai", title: "High-Rise Building Façade in Dubai: Million-AED Planning Guide", img: facade, alt: "Illustration of a Dubai high-rise glass façade under construction", cat: "Engineering", to: "/blog/high-rise-building-facade-dubai" as const },
  { slug: "aed-200k-commercial-glass-aluminium-project-dubai", title: "AED 200K+ Commercial Glass & Aluminium Project Dubai", img: pillar.url, alt: "Commercial architectural glass and aluminium project in Dubai", cat: "Case Study", to: "/blog/aed-200k-commercial-glass-aluminium-project-dubai" as const },
  { slug: "aed-300k-glass-partition-projects-dubai", title: "AED 300K+ Glass Partition Projects in Dubai", img: acoustic.url, alt: "Premium floor-to-ceiling glass partitions and black aluminium frames in a Dubai office", cat: "Case Study", to: "/blog/aed-300k-glass-partition-projects-dubai" as const },
  { slug: "acoustic-glass-partition-dubai", title: "Acoustic Glass Partition Dubai: Complete Guide (2026)", img: acousticPartition, alt: "Acoustic glass partition Dubai — frameless glass boardroom with black aluminium framing in a premium Dubai office", cat: "Guide", to: "/blog/acoustic-glass-partition-dubai" as const },
  { slug: "smart-glass-dubai", title: "Smart Glass in Dubai: Switchable Privacy Glass Guide (2026)", img: smart.url, alt: "Switchable smart glass boardroom in a Dubai office", cat: "Guide", to: "/blog/smart-glass-dubai" as const },

  { slug: "curved-glass-partition-ideas-dubai", title: "Curved Glass Partition Ideas & Benefits for Dubai Offices", img: curved.url, alt: "Curved glass partition design in a premium Dubai office reception", cat: "Design", to: "/blog/curved-glass-partition-ideas-dubai" as const },
  { slug: "curved-glass-partitions-dubai", title: "Curved Glass Partitions in Dubai: A Practical Guide", img: curved.url, alt: "Curved glass partition in a Dubai office interior", cat: "Guide", to: "/blog/curved-glass-partitions-dubai" as const },
  { slug: "curved-glass-dubai", title: "Curved Glass in Dubai: Uses, Fabrication and Cost Guide", img: curved.url, alt: "Curved glass facade on a Dubai commercial building", cat: "Guide", to: "/blog/curved-glass-dubai" as const },
  { slug: "acoustic-glass-dubai", title: "Acoustic Glass in Dubai: How Soundproof Glass Works", img: acoustic.url, alt: "Acoustic glass partition in a Dubai office", cat: "Guide", to: "/blog/acoustic-glass-dubai" as const },
  { slug: "back-painted-glass-dubai", title: "Back Painted Glass in Dubai: Colours, Uses and Cost", img: backpainted.url, alt: "Back painted glass splashback in a Dubai kitchen", cat: "Guide", to: "/blog/back-painted-glass-dubai" as const },
  { slug: "mirror-suppliers-dubai", title: "Mirror Suppliers in Dubai: The Complete Buyer's Guide", img: mirror.url, alt: "Custom mirror installation by mirror suppliers in Dubai", cat: "Guide", to: "/blog/mirror-suppliers-dubai" as const },
  { slug: "glass-partitions-dubai-office-guide", title: "How to Choose the Right Glass Partition for Your Dubai Office", img: partition, alt: "Frameless glass partition in a Dubai office", cat: "Guide", to: "/blog/glass-partitions-dubai-office-guide" as const },
  { slug: "frameless-shower-enclosures-dubai-guide", title: "Frameless Shower Enclosures Dubai: What to Expect from Installation", img: shower, alt: "Frameless tempered glass shower enclosure", cat: "Guide", to: "/blog/frameless-shower-enclosures-dubai-guide" as const },
  { slug: "best-glass-partition-company-dubai", title: "Best Glass Partition Company in Dubai (2026 Guide)", img: office, alt: "Corporate Dubai office with glass partition rooms", cat: "Guide", to: "/blog/best-glass-partition-company-dubai" as const },
  { slug: "office-glass-partition-cost-dubai", title: "Office Glass Partition Cost in Dubai (2026)", img: hotel, alt: "Premium office interior with glass partitions", cat: "Pricing", to: "/blog/office-glass-partition-cost-dubai" as const },
  { slug: "shower-glass-installation-guide-dubai", title: "Shower Glass Installation Guide Dubai", img: villa, alt: "Luxury villa bathroom shower glass installation", cat: "Guide", to: "/blog/shower-glass-installation-guide-dubai" as const },
  { slug: "glass-shopfront-installation-guide", title: "Glass Shopfront Installation Guide Dubai", img: aluminium, alt: "Glass shopfront installation at a Dubai retail unit", cat: "Retail", to: "/blog/glass-shopfront-installation-guide" as const },
  { slug: "aluminium-fabrication-services-dubai", title: "Aluminium Fabrication Services in Dubai", img: hero, alt: "Aluminium fabrication for architectural projects in Dubai", cat: "Aluminium", to: "/blog/aluminium-fabrication-services-dubai" as const },
];


export const Route = createFileRoute("/blog/")({
  head: () => ({
    meta: [
      { title: T },
      { name: "description", content: D },
      { property: "og:title", content: T },
      { property: "og:description", content: D },
      { property: "og:url", content: URL },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: URL }],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(breadcrumbJsonLd([{ label: "Home", to: "/" }, { label: "Blog" }])) },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "Glasser UAE Blog",
          url: URL,
          mainEntity: {
            "@type": "ItemList",
            itemListElement: POSTS.map((p, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name: p.title,
              url: `https://www.glasseruae.com${p.to}`,
            })),
          },
        }),
      },
    ],
  }),
  component: BlogPage,
});

function BlogPage() {
  return (
    <Layout>
      <div className="pt-32 pb-12 bg-surface text-center">
        <span className="text-xs uppercase tracking-[0.3em] text-orange font-semibold">Insights</span>
        <h1 className="text-5xl md:text-7xl text-navy mt-3">Blog &amp; ideas</h1>
      </div>
      <section className="py-20 bg-background">
        <div className="container mx-auto px-6 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {POSTS.map((p) => (
            <Link key={p.slug} to={p.to} className="group rounded-2xl overflow-hidden border border-border bg-white hover:shadow-elegant transition-shadow">
              <div className="aspect-[4/3] overflow-hidden">
                <img src={p.img} alt={p.alt} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" loading="lazy" />
              </div>
              <div className="p-6">
                <span className="text-xs uppercase tracking-widest text-orange font-semibold">{p.cat}</span>
                <h3 className="mt-2 text-xl font-semibold text-navy group-hover:text-orange transition-colors">{p.title}</h3>
                {"excerpt" in p && <p className="mt-3 text-sm text-muted-foreground leading-6">{p.excerpt}</p>}
                {"date" in p && <time dateTime={p.date} className="block mt-4 text-xs text-muted-foreground">{new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(`${p.date}T00:00:00Z`))}</time>}
              </div>
            </Link>
          ))}
        </div>
      </section>
    </Layout>
  );
}
