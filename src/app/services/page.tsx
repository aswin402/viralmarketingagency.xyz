import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getAllServices, getBenchmarks } from "@/lib/content";
import { buildBreadcrumbSchema } from "@/lib/schema";
import { JsonLd } from "@/components/seo/json-ld";
import {
  EditorialReveal,
  ParallaxFrame,
  ScrollRule,
} from "@/components/motion/primitives";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Viral Marketing Services — Short-Form Video, Creator Seeding & Paid Amplification",
  description:
    "Explore our five specialized distribution practices: short-form video production, micro-creator seeding cascades, viral growth loops, social search GEO, and 72-hour launches.",
  alternates: { canonical: "/services" },
};

export default function ServicesIndexPage() {
  const services = getAllServices();
  const benchmarks = getBenchmarks();

  return (
    <div className="flex flex-col">
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", href: "/" },
          { name: "Services", href: "/services" },
        ])}
      />

      <section className="mx-auto w-full max-w-[1360px] px-6 pt-16 pb-14 md:px-12 md:pt-24 lg:px-16">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <EditorialReveal immediate className="flex flex-col gap-3 lg:col-span-7">
            <p className="text-xs font-medium text-terracotta">
              Agency Capabilities · {services.length} Core Practices
            </p>
            <h1 className="type-page-title text-foreground">
              Distribution systems built for compounding reach.
            </h1>
          </EditorialReveal>
          <EditorialReveal immediate delay={0.08} className="lg:col-span-5">
            <p className="type-article-body text-muted-foreground">
              Every service connects directly to the next: creative volume feeds organic
              signal, micro-creator seeding builds feed density, whitelisting scales
              winners, and editorial SEO captures branded search lift.
            </p>
          </EditorialReveal>
        </div>
      </section>

      <section className="mx-auto w-full max-w-[1360px] px-6 pb-20 md:px-12 lg:px-16">
        <div className="flex flex-col divide-y divide-border border-y border-border">
          {services.map((service) => (
            <div
              key={service.slug}
              className="grid gap-8 py-12 lg:grid-cols-12 lg:items-center lg:gap-12"
            >
              <div className="flex flex-col gap-4 lg:col-span-7">
                <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                  <span className="font-medium text-terracotta">{service.shortTitle}</span>
                  <span>·</span>
                  <span>{service.timeline}</span>
                </div>
                <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                  <Link
                    href={`/services/${service.slug}`}
                    className="transition-colors hover:text-terracotta"
                  >
                    {service.title}
                  </Link>
                </h2>
                <p className="font-serif text-[17px] leading-[1.6] text-muted-foreground">
                  {service.description}
                </p>
                <ul className="mt-1 grid gap-2 sm:grid-cols-2">
                  {service.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-foreground">
                      <span
                        className="mt-2 size-1.5 shrink-0 rounded-full bg-terracotta"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="pt-3">
                  <Button
                    variant="outline"
                    nativeButton={false}
                    render={<Link href={`/services/${service.slug}`} />}
                    className="rounded-lg border-border hover:bg-stone"
                  >
                    Inspect full service architecture
                    <ArrowUpRight data-icon="inline-end" />
                  </Button>
                </div>
              </div>

              <div className="lg:col-span-5">
                <ParallaxFrame
                  src={service.coverImage}
                  alt={service.coverAlt}
                  aspectClassName="aspect-[16/10]"
                  intensity={5}
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-[1360px] px-6 pb-24 md:px-12 lg:px-16">
        <ScrollRule className="mb-12" />
        <div className="flex flex-col justify-between gap-6 rounded-lg bg-obsidian p-8 text-obsidian-foreground sm:p-12 lg:flex-row lg:items-center">
          <div className="max-w-xl">
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              Compare retainer structures starting at {benchmarks.engagementModels[0]?.investment}.
            </h2>
            <p className="mt-2 font-serif text-base text-obsidian-muted">
              Review transparent monthly retainers, fixed launch sprints, and pass-through
              seeding economics before booking a call.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button
              size="lg"
              nativeButton={false}
              render={<Link href="/methodology" />}
              variant="outline"
              className="rounded-lg border-white/25 bg-transparent text-obsidian-foreground hover:bg-white/10 hover:text-obsidian-foreground"
            >
              View retainers
            </Button>
            <Button
              size="lg"
              nativeButton={false}
              render={<Link href="/contact" />}
              className="rounded-lg bg-paper text-obsidian hover:bg-stone"
            >
              Request audit
              <ArrowUpRight data-icon="inline-end" />
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
