import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { getAuthors, getBenchmarks } from "@/lib/content";
import { buildBreadcrumbSchema } from "@/lib/schema";
import { JsonLd } from "@/components/seo/json-ld";
import {
  EditorialReveal,
  ParallaxFrame,
  ScrollRule,
} from "@/components/motion/primitives";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "About the Practice",
  description:
    "Viral Marketing Agency (viralmarketingagency.xyz) is a distribution strategy and creative systems studio built around measurable short-form reach, creator seeding, and search capture.",
  alternates: { canonical: "/about" },
};

const PRINCIPLES = [
  {
    title: "Volume with taste beats occasional gloss.",
    body: "Algorithmic feeds are statistical systems. We ship high-frequency narrative experiments without sacrificing typographic calm, visual restraint, or brand dignity.",
  },
  {
    title: "No vanity view reporting.",
    body: "A million views from unrelated meme bait does not build a business. Every sprint reports hold rate, share velocity, branded search lift, and whitelisted CPA impact.",
  },
  {
    title: "Clients own the assets and relationships.",
    body: "Raw footage, editing templates, creator outreach sheets, and whitelisting agreements stay transparent and transferable—never locked inside proprietary agency black boxes.",
  },
] as const;

export default function AboutPage() {
  const authors = getAuthors();
  const benchmarks = getBenchmarks();

  return (
    <div className="flex flex-col">
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", href: "/" },
          { name: "About", href: "/about" },
        ])}
      />

      <section className="mx-auto w-full max-w-[1360px] px-6 pt-16 pb-16 md:px-12 md:pt-24 lg:px-16">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <EditorialReveal immediate className="flex flex-col gap-4 lg:col-span-7">
            <p className="text-xs font-medium text-terracotta">
              About · {siteConfig.domain}
            </p>
            <h1 className="type-page-title text-foreground">
              An unhurried studio for high-velocity attention.
            </h1>
          </EditorialReveal>
          <EditorialReveal immediate delay={0.08} className="lg:col-span-5">
            <p className="type-article-body text-muted-foreground">
              Founded in {siteConfig.foundedYear}, {siteConfig.name} works with consumer
              and software companies tired of choosing between noisy growth-hack gimmicks
              and expensive brand agencies disconnected from acquisition math.
            </p>
          </EditorialReveal>
        </div>
      </section>

      <section className="mx-auto w-full max-w-[1360px] px-6 pb-20 md:px-12 lg:px-16">
        <ParallaxFrame
          src="/images/blog-editorial-search.jpg"
          alt="Stacked linen-bound research monographs, matte black pen, and brass dividers on limestone"
          aspectClassName="aspect-[16/8]"
          priority
          intensity={6}
          caption="Research desk discipline: every creative sprint begins with empirical retention and search telemetry."
        />
      </section>

      <section className="mx-auto w-full max-w-[1360px] px-6 py-12 md:px-12 md:py-20 lg:px-16">
        <ScrollRule className="mb-12" />
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="type-editorial-heading text-foreground">
              Operating principles
            </h2>
          </div>
          <div className="flex flex-col divide-y divide-border border-y border-border lg:col-span-8">
            {PRINCIPLES.map((item) => (
              <div key={item.title} className="py-7">
                <h3 className="text-xl font-semibold tracking-tight text-foreground">
                  {item.title}
                </h3>
                <p className="mt-2.5 font-serif text-[17px] leading-[1.6] text-muted-foreground">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-[1360px] px-6 py-12 md:px-12 md:py-20 lg:px-16">
        <ScrollRule className="mb-12" />
        <div className="mb-10 max-w-2xl">
          <h2 className="type-editorial-heading text-foreground">
            Editorial & strategy leads
          </h2>
          <p className="mt-2 font-serif text-base text-muted-foreground">
            The senior practitioners running accounts and authoring our quarterly research
            reports.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {authors.map((person) => (
            <div
              key={person.id}
              className="flex flex-col justify-between gap-5 rounded-lg border border-border bg-card p-6"
            >
              <div className="flex flex-col gap-2">
                <p className="text-xs font-medium text-terracotta">{person.role}</p>
                <h3 className="text-xl font-semibold text-foreground">{person.name}</h3>
                <p className="mt-1 font-serif text-sm leading-relaxed text-muted-foreground">
                  {person.bio}
                </p>
              </div>
              <p className="border-t border-border pt-4 text-xs text-muted-foreground">
                {person.credentials}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-[1360px] px-6 pt-6 pb-24 md:px-12 lg:px-16">
        <div className="flex flex-col justify-between gap-6 rounded-lg bg-obsidian p-8 text-obsidian-foreground sm:p-12 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-semibold tracking-tight text-obsidian-foreground sm:text-3xl">
              {benchmarks.engagementModels.length} structured ways to work together.
            </h2>
            <p className="mt-2 font-serif text-base text-obsidian-muted">
              From focused 90-day distribution pilots to synchronized 72-hour launch waves.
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
              View pricing & scope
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
