import { createFileRoute } from "@tanstack/react-router";
import { Layout } from "@/components/site/Layout";
import { HomepageStory } from "@/components/site/HomepageStory";
import { BUSINESS_OPENING_HOURS, BUSINESS_SAME_AS } from "@/lib/seo";
import uaeOpening from "@/assets/homepage-story/uae-skyscraper-opening.webp.asset.json";

import openingSmall from "@/assets/homepage-story/uae-opening-1280.webp.asset.json";
import openingLarge from "@/assets/homepage-story/uae-opening-1920.webp.asset.json";

const heroImage = uaeOpening.url;
const shareImage = heroImage.startsWith("https://") ? heroImage : `https://www.glasseruae.com${heroImage}`;

const TITLE = "Glass Partition & Aluminium Works Dubai | Glasser UAE";
const DESC = "Glass partitions, shower glass, aluminium fabrication, glass railings and commercial glass across Dubai, Sharjah and the UAE by Glasser Technical Works.";
const URL = "https://www.glasseruae.com/";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { name: "keywords", content: "Glass Company Dubai, Aluminium Company Dubai, Frameless Glass Dubai, Glass Partitions Dubai, Aluminium Windows Dubai, Aluminium Doors Dubai, Glasser Technical Works, glass facades UAE" },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { property: "og:url", content: URL },
      { property: "og:image", content: shareImage },
      { property: "og:image:alt", content: "Architectural glass and aluminium design reference for Glasser UAE" },
      { property: "og:locale", content: "en_AE" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: shareImage },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESC },
    ],
    links: [
      { rel: "canonical", href: URL },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500;1,600&family=Jost:wght@300;400;500;600&display=swap" },
      { rel: "preload", as: "image", href: openingLarge.url, imageSrcSet: `${openingSmall.url} 1280w, ${openingLarge.url} 1920w`, imageSizes: "100vw", fetchPriority: "high" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          "@id": "https://www.glasseruae.com/#business",
          name: "Glasser Technical Works LLC",
          url: "https://www.glasseruae.com",
          logo: "https://www.glasseruae.com/assets/glasser-logo-CdC4CQ8d.png",
          description: "Dubai specialists in frameless glass partitions, aluminium doors and windows, shower enclosures, mirrors and glass facades across the UAE since 2019.",
          telephone: "+971568400838",
          email: "sales@glasseruae.com",
          foundingDate: "2019",
          address: {
            "@type": "PostalAddress",
            streetAddress: "Al Qusais Industrial Area 3",
            addressLocality: "Dubai",
            addressCountry: "AE",
          },
          sameAs: BUSINESS_SAME_AS,
          openingHoursSpecification: BUSINESS_OPENING_HOURS,
          areaServed: ["Dubai","Abu Dhabi","Sharjah","Ajman","Ras Al Khaimah","Fujairah","Umm Al Quwain"],
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: "Glass & Aluminium Services",
            itemListElement: [
              { "@type": "Offer", itemOffered: { "@type": "Service", name: "Frameless Glass Partitions Dubai" } },
              { "@type": "Offer", itemOffered: { "@type": "Service", name: "Aluminium Doors Dubai" } },
              { "@type": "Offer", itemOffered: { "@type": "Service", name: "Aluminium Windows Dubai" } },
              { "@type": "Offer", itemOffered: { "@type": "Service", name: "Shower Enclosures Dubai" } },
              { "@type": "Offer", itemOffered: { "@type": "Service", name: "Custom Mirrors Dubai" } },
              { "@type": "Offer", itemOffered: { "@type": "Service", name: "Glass Facades UAE" } },
            ],
          },
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            {
              "@type": "Question",
              name: "Which areas in the UAE does Glasser serve?",
              acceptedAnswer: { "@type": "Answer", text: "We deliver and install across all seven Emirates — Dubai, Abu Dhabi, Sharjah, Ajman, Ras Al Khaimah, Fujairah and Umm Al Quwain — with most projects concentrated in Dubai and Abu Dhabi." },
            },
            {
              "@type": "Question",
              name: "Do you offer free site measurement and quotation?",
              acceptedAnswer: { "@type": "Answer", text: "Yes. We offer a completely free site visit, measurement and detailed quotation for all glass and aluminium projects across the UAE." },
            },
            {
              "@type": "Question",
              name: "What kind of glass do you use?",
              acceptedAnswer: { "@type": "Answer", text: "We use European-grade tempered and laminated safety glass, toughened to international standards and engineered for UAE climate conditions." },
            },
            {
              "@type": "Question",
              name: "Is your work warranted?",
              acceptedAnswer: { "@type": "Answer", text: "Yes. All installations are covered by warranty. We also offer post-installation repair, replacement and maintenance services." },
            },
          ],
        }),
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <Layout reference>
      <HomepageStory />
    </Layout>
  );
}
