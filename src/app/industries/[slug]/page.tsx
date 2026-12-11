import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import {
  getAllIndustries,
  getIndustryBySlug,
  getServiceBySlug,
} from "@/lib/content";
import { buildBreadcrumbSchema } from "@/lib/schema";
import { JsonLd } from "@/components/seo/json-ld";
import { ParallaxFrame } from "@/components/motion/primitives";
import { FaqSection } from "@/components/sections/faq-section";
import { Button } from "@/components/ui/button";

export function generateStaticParams() {
  return getAllIndustries().map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const industry = getIndustryBySlug(slug);
  if (!industry) return { title: "Industry Not Found" };

  return {
    title: industry.title,
    description: industry.description,
    alternates: { canonical: `/industries/${industry.slug}` },
    openGraph: {
      title: industry.title,
      description: industry.description,
      images: [{ url: industry.coverImage, alt: industry.coverAlt }],
    },
  };
}

export default async function IndustryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const industry = getIndustryBySlug(slug);
  if (!industry) notFound();

  const recommended = industry.recommendedServices
    .map((s) => getServiceBySlug(s))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  return (
    <div className="flex flex-col">
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", href: "/" },
          { name: "Industries", href: "/industries" },
          { name: industry.shortTitle, href: `/industries/${industry.slug}` },
        ])}
      />

      <header className="mx-auto w-full max-w-[1360px] px-6 pt-14 pb-12 md:px-12 md:pt-20 lg:px-16">
        <Link
          href="/industries"
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="size-4" />
          All verticals
        </Link>

        <div className="mt-6 grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="flex flex-col gap-4 lg:col-span-7">
            <p className="text-xs font-medium text-terracotta">
              Vertical Playbook · {industry.audience}
            </p>
            <h1 className="type-page-title text-foreground">{industry.title}</h1>
            <p className="type-article-body max-w-2xl text-muted-foreground">
              {industry.description}
            </p>
          </div>
          <div className="rounded-lg border border-border bg-card p-6 lg:col-span-5">
            <p className="text-xs text-muted-foreground">Category Benchmark Signal</p>
            <p className="mt-2 font-serif text-lg leading-relaxed text-foreground">
              {industry.benchmarkHighlight}
            </p>
            <Button
              size="lg"
              nativeButton={false}
              render={<Link href="/contact" />}
              className="mt-5 w-full rounded-lg bg-obsidian text-obsidian-foreground hover:bg-obsidian-elevated"
            >
              Request {industry.shortTitle} audit
              <ArrowUpRight data-icon="inline-end" />
            </Button>
          </div>
        </div>
      </header>

      <div className="mx-auto w-full max-w-[1360px] px-6 pb-16 md:px-12 lg:px-16">
        <ParallaxFrame
          src={industry.coverImage}
          alt={industry.coverAlt}
          aspectClassName="aspect-[16/8]"
          priority
          intensity={5}
        />
      </div>

      <section className="mx-auto grid w-full max-w-[1360px] gap-12 px-6 pb-20 md:px-12 lg:grid-cols-12 lg:px-16">
        <aside className="flex flex-col gap-6 lg:col-span-4">
          <div className="rounded-lg border border-border bg-card p-6">
            <h2 className="text-sm font-semibold text-foreground">
              Core friction points we solve
            </h2>
            <ul className="mt-4 flex flex-col gap-3 text-sm text-foreground">
              {industry.coreChallenges.map((c) => (
                <li key={c} className="flex items-start gap-2.5">
                  <span
                    className="mt-2 size-1.5 shrink-0 rounded-full bg-terracotta"
                    aria-hidden="true"
                  />
                  <span>{c}</span>
                </li>
              ))}
            </ul>

            {recommended.length > 0 ? (
              <div className="mt-6 flex flex-col gap-3 border-t border-border pt-5">
                <h3 className="text-xs font-semibold text-muted-foreground">
                  Recommended Practices
                </h3>
                {recommended.map((svc) => (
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
          </div>
        </aside>

        <div className="lg:col-span-8">
          <div
            className="editorial-prose max-w-[700px]"
            dangerouslySetInnerHTML={{ __html: industry.html }}
          />
        </div>
      </section>

      <FaqSection
        heading={`${industry.shortTitle} distribution FAQs`}
        faqs={industry.faqs}
      />
    </div>
  );
}
