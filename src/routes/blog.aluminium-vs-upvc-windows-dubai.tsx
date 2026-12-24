import { createFileRoute } from "@tanstack/react-router";
import { BlogPost } from "@/components/site/BlogPost";
import { buildBlogHead } from "@/lib/seo";
import { windowsGuide as guide } from "@/content/aluminium-vs-upvc-windows";
import image from "@/assets/service-aluminium.jpg";

export const Route = createFileRoute("/blog/aluminium-vs-upvc-windows-dubai")({
  head: () =>
    buildBlogHead({
      slug: guide.slug,
      title: guide.title,
      seoTitle: guide.title,
      description: guide.description,
      datePublished: guide.date,
      dateModified: guide.date,
      faqs: guide.faqs,
    }),
  component: () => (
    <BlogPost
      h1={guide.title}
      image={image}
      imageAlt={guide.imageAlt}
      intro={guide.intro}
      quickAnswer={guide.quickAnswer}
      updated={guide.updatedLabel}
      sections={guide.sections}
      serviceLinks={guide.serviceLinks}
      related={guide.related}
      faqs={guide.faqs}
      ctaHeading={guide.ctaHeading}
      ctaText={guide.ctaText}
    />
  ),
});
