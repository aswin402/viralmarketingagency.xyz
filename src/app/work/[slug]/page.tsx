import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import {
  formatDate,
  getAllCaseStudies,
  getCaseStudyBySlug,
  getServiceBySlug,
} from "@/lib/content";
import { buildBreadcrumbSchema } from "@/lib/schema";
import { JsonLd } from "@/components/seo/json-ld";
import {
  ParallaxFrame,
  ReadingProgressBar,
} from "@/components/motion/primitives";
import { Button } from "@/components/ui/button";

export function generateStaticParams() {
  return getAllCaseStudies().map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);
  if (!study) return { title: "Dossier Not Found" };

  return {
    title: `${study.title} — Campaign Dossier`,
    description: study.summary,
    alternates: { canonical: `/work/${study.slug}` },
    openGraph: {
      title: study.title,
      description: study.summary,
      images: [{ url: study.coverImage, alt: study.coverAlt }],
    },
  };
}

export default async function CaseStudyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);
  if (!study) notFound();

  const linkedServices = study.serviceSlugs
    .map((s) => getServiceBySlug(s))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  return (
    <article className="flex flex-col">
      <ReadingProgressBar />
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", href: "/" },
          { name: "Work", href: "/work" },
          { name: study.title, href: `/work/${study.slug}` },
        ])}
      />

      <header className="mx-auto w-full max-w-[1160px] px-6 pt-14 pb-10 md:px-12 md:pt-20">
        <Link
          href="/work"
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="size-4" />
          All campaign dossiers
        </Link>

        <div className="mt-6 flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
          <span className="font-medium text-terracotta">{study.industry}</span>
          <span>·</span>
          <span>{study.duration}</span>
          <span>·</span>
          <span>{study.clientLabel}</span>
          <span>·</span>
          <span>{formatDate(study.publishedAt)}</span>
        </div>

        <h1 className="type-page-title mt-4 max-w-4xl text-foreground">
          {study.title}
        </h1>

        <p className="mt-5 max-w-3xl font-serif text-xl leading-relaxed text-muted-foreground">
          {study.summary}
        </p>

        {/* High-contrast metrics ledger */}
        <div className="mt-10 grid gap-6 rounded-lg bg-obsidian p-6 text-obsidian-foreground sm:grid-cols-2 sm:p-8 lg:grid-cols-4">
          <div className="flex flex-col gap-1 border-b border-white/12 pb-4 sm:border-b-0 sm:border-r sm:pr-4 sm:pb-0">
            <span className="tabular-nums text-3xl font-bold text-terracotta-dark sm:text-4xl">
              {study.headlineMetric}
            </span>
            <span className="text-xs leading-snug text-obsidian-muted">
              {study.headlineMetricLabel}
            </span>
          </div>
          {study.secondaryMetrics.map((metric) => (
            <div key={metric.label} className="flex flex-col gap-1">
              <span className="tabular-nums text-2xl font-semibold text-obsidian-foreground sm:text-3xl">
                {metric.value}
              </span>
              <span className="text-xs leading-snug text-obsidian-muted">
                {metric.label}
              </span>
            </div>
          ))}
        </div>
      </header>

      <div className="mx-auto w-full max-w-[1160px] px-6 pb-12 md:px-12">
        <ParallaxFrame
          src={study.coverImage}
          alt={study.coverAlt}
          aspectClassName="aspect-[16/8]"
          priority
          intensity={5}
        />
      </div>

      <div className="mx-auto grid w-full max-w-[1160px] gap-12 px-6 pb-20 md:px-12 lg:grid-cols-12">
        <aside className="flex flex-col gap-6 lg:col-span-4">
          <div className="rounded-lg border border-border bg-card p-6">
            <p className="text-xs font-semibold text-foreground">
              Methodology & Transparency Note
            </p>
            <p className="mt-2 font-serif text-sm leading-relaxed text-muted-foreground">
              {study.methodologyNote}
            </p>

            {linkedServices.length > 0 ? (
              <div className="mt-6 flex flex-col gap-3 border-t border-border pt-5">
                <p className="text-xs font-semibold text-foreground">
                  Capabilities Deployed
                </p>
                {linkedServices.map((svc) => (
                  <Link
                    key={svc.slug}
                    href={`/services/${svc.slug}`}
                    className="inline-flex items-center justify-between text-sm text-foreground underline decoration-border underline-offset-4 hover:text-terracotta hover:decoration-terracotta"
                  >
                    <span>{svc.shortTitle}</span>
                    <ArrowUpRight className="size-3.5" />
                  </Link>
                ))}
              </div>
            ) : null}

            <Button
              size="lg"
              nativeButton={false}
              render={<Link href="/contact" />}
              className="mt-6 w-full rounded-lg bg-obsidian text-obsidian-foreground hover:bg-obsidian-elevated"
            >
              Model this for your brand
              <ArrowUpRight data-icon="inline-end" />
            </Button>
          </div>
        </aside>

        <div className="lg:col-span-8">
          <div
            className="editorial-prose max-w-[680px]"
            dangerouslySetInnerHTML={{ __html: study.html }}
          />
        </div>
      </div>
    </article>
  );
}
