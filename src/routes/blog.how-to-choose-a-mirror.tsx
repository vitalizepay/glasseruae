import { createFileRoute } from "@tanstack/react-router";
import { BlogPost } from "@/components/site/BlogPost";
import { buildBlogHead } from "@/lib/seo";
import { mirrorTips as guide } from "@/content/how-to-choose-a-mirror";
import image from "@/assets/marble-vanity-mirror.jpg.asset.json";

export const Route = createFileRoute("/blog/how-to-choose-a-mirror")({
  head: () =>
    buildBlogHead({
      slug: guide.slug,
      title: guide.title,
      seoTitle: guide.title,
      description: guide.description,
      image: image.url,
      datePublished: guide.date,
      dateModified: guide.date,
      faqs: guide.faqs,
    }),
  component: () => (
    <BlogPost
      h1={guide.title}
      image={image.url}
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
