import type { Metadata } from "next";
import { getAllCaseStudies } from "@/lib/content";
import { buildBreadcrumbSchema } from "@/lib/schema";
import { JsonLd } from "@/components/seo/json-ld";
import { EditorialReveal } from "@/components/motion/primitives";
import { WorkExplorer } from "@/components/work/work-explorer";

export const metadata: Metadata = {
  title: "Campaign Dossiers & Distribution Case Studies",
  description:
    "Inspect documented viral distribution systems across DTC skincare, AI developer tools, consumer hardware, and mobile apps.",
  alternates: { canonical: "/work" },
};

export default function WorkIndexPage() {
  const studies = getAllCaseStudies();

  const items = studies.map((s) => ({
    slug: s.slug,
    title: s.title,
    clientLabel: s.clientLabel,
    industry: s.industry,
    duration: s.duration,
    summary: s.summary,
    headlineMetric: s.headlineMetric,
    headlineMetricLabel: s.headlineMetricLabel,
    coverImage: s.coverImage,
    coverAlt: s.coverAlt,
  }));

  return (
    <div className="mx-auto flex w-full max-w-[1360px] flex-col gap-14 px-6 py-16 md:px-12 md:py-24 lg:px-16">
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", href: "/" },
          { name: "Work", href: "/work" },
        ])}
      />

      <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
        <EditorialReveal immediate className="flex flex-col gap-3 lg:col-span-7">
          <p className="text-xs font-medium text-terracotta">
            Campaign Dossiers · {studies.length} Architectures
          </p>
          <h1 className="type-page-title text-foreground">
            Distribution architecture in practice.
          </h1>
        </EditorialReveal>
        <EditorialReveal immediate delay={0.08} className="lg:col-span-5">
          <p className="type-article-body text-muted-foreground">
            Representative campaign architectures documenting how cohort seeding,
            short-form retention testing, and whitelisting operate across distinct
            categories.
          </p>
        </EditorialReveal>
      </div>

      <WorkExplorer studies={items} />
    </div>
  );
}
