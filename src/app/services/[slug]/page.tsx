import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import {
  getAllCaseStudies,
  getAllServices,
  getServiceBySlug,
} from "@/lib/content";
import {
  buildBreadcrumbSchema,
  buildServiceSchema,
} from "@/lib/schema";
import { JsonLd } from "@/components/seo/json-ld";
import { ParallaxFrame } from "@/components/motion/primitives";
import { FaqSection } from "@/components/sections/faq-section";
import { Button } from "@/components/ui/button";

export function generateStaticParams() {
  return getAllServices().map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return { title: "Service Not Found" };

  return {
    title: service.title,
    description: service.description,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      title: service.title,
      description: service.description,
      images: [{ url: service.coverImage, alt: service.coverAlt }],
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const relatedStudies = getAllCaseStudies().filter((study) =>
    study.serviceSlugs.includes(service.slug)
  );

  return (
    <div className="flex flex-col">
      <JsonLd data={buildServiceSchema(service)} />
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", href: "/" },
          { name: "Services", href: "/services" },
          { name: service.shortTitle, href: `/services/${service.slug}` },
        ])}
      />

      <header className="mx-auto w-full max-w-[1360px] px-6 pt-14 pb-12 md:px-12 md:pt-20 lg:px-16">
        <Link
          href="/services"
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="size-4" />
          All services
        </Link>

        <div className="mt-6 grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="flex flex-col gap-4 lg:col-span-7">
            <p className="text-xs font-medium text-terracotta">
              Capability · {service.timeline}
            </p>
            <h1 className="type-page-title text-foreground">{service.title}</h1>
            <p className="type-article-body max-w-2xl text-muted-foreground">
              {service.description}
            </p>
          </div>

          <div className="flex flex-col gap-3 rounded-lg border border-border bg-card p-6 lg:col-span-5">
            <span className="text-xs text-muted-foreground">Key Benchmark Target</span>
            <span className="tabular-nums text-4xl font-bold text-foreground">
              {service.primaryMetric}
            </span>
            <span className="font-serif text-sm text-muted-foreground">
              {service.primaryMetricLabel}
            </span>
            <Button
              size="lg"
              nativeButton={false}
              render={<Link href="/contact" />}
              className="mt-2 rounded-lg bg-obsidian text-obsidian-foreground hover:bg-obsidian-elevated"
            >
              Request audit for {service.shortTitle}
              <ArrowUpRight data-icon="inline-end" />
            </Button>
          </div>
        </div>
      </header>

      <div className="mx-auto w-full max-w-[1360px] px-6 pb-16 md:px-12 lg:px-16">
        <ParallaxFrame
          src={service.coverImage}
          alt={service.coverAlt}
          aspectClassName="aspect-[16/8]"
          priority
          intensity={5}
        />
      </div>

      <section className="mx-auto grid w-full max-w-[1360px] gap-12 px-6 pb-20 md:px-12 lg:grid-cols-12 lg:px-16">
        <aside className="flex flex-col gap-6 lg:col-span-4">
          <div className="rounded-lg border border-border bg-card p-6">
            <h2 className="text-sm font-semibold text-foreground">
              Included deliverables
            </h2>
            <ul className="mt-4 flex flex-col gap-3 text-sm text-muted-foreground">
              {service.deliverables.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span
                    className="mt-2 size-1.5 shrink-0 rounded-full bg-terracotta"
                    aria-hidden="true"
                  />
                  <span className="text-foreground">{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 border-t border-border pt-4">
              <p className="text-xs text-muted-foreground">Best Fit</p>
              <p className="mt-1 font-serif text-sm text-foreground">
                {service.idealFor}
              </p>
            </div>
          </div>
        </aside>

        <div className="lg:col-span-8">
          <div
            className="editorial-prose max-w-[700px]"
            dangerouslySetInnerHTML={{ __html: service.html }}
          />
        </div>
      </section>

      {relatedStudies.length > 0 ? (
        <section className="border-t border-border bg-stone/40 py-16">
          <div className="mx-auto max-w-[1360px] px-6 md:px-12 lg:px-16">
            <h2 className="text-2xl font-semibold tracking-tight text-foreground">
              Related campaign dossiers
            </h2>
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {relatedStudies.map((study) => (
                <Link
                  key={study.slug}
                  href={`/work/${study.slug}`}
                  className="group flex flex-col justify-between gap-4 rounded-lg border border-border bg-card p-6 transition-colors hover:border-foreground/40"
                >
                  <div className="flex flex-col gap-2">
                    <span className="text-xs font-medium text-terracotta">
                      {study.industry} · {study.duration}
                    </span>
                    <h3 className="text-xl font-semibold text-foreground group-hover:text-terracotta">
                      {study.title}
                    </h3>
                    <p className="font-serif text-sm text-muted-foreground">
                      {study.summary}
                    </p>
                  </div>
                  <div className="flex items-baseline justify-between border-t border-border pt-4">
                    <span className="tabular-nums text-2xl font-bold text-foreground">
                      {study.headlineMetric}{" "}
                      <span className="text-xs font-normal text-muted-foreground">
                        {study.headlineMetricLabel}
                      </span>
                    </span>
                    <ArrowUpRight className="size-4 text-muted-foreground group-hover:text-terracotta" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <FaqSection
        heading={`${service.shortTitle} questions`}
        faqs={service.faqs}
      />
    </div>
  );
}
