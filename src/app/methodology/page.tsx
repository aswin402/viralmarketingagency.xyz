import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getBenchmarks } from "@/lib/content";
import { buildBreadcrumbSchema } from "@/lib/schema";
import { JsonLd } from "@/components/seo/json-ld";
import {
  EditorialReveal,
  ParallaxFrame,
  ScrollRule,
} from "@/components/motion/primitives";
import { MethodologyTimeline } from "@/components/sections/methodology-timeline";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Methodology & Distribution Benchmarks",
  description:
    "How Viral Marketing Agency engineers repeatable short-form video retention, creator seeding cascades, and paid whitelisting backed by 2026 platform data.",
  alternates: { canonical: "/methodology" },
};

export default function MethodologyPage() {
  const benchmarks = getBenchmarks();

  return (
    <div className="flex flex-col">
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", href: "/" },
          { name: "Methodology", href: "/methodology" },
        ])}
      />

      <section className="mx-auto w-full max-w-[1360px] px-6 pt-16 pb-16 md:px-12 md:pt-24 lg:px-16">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <EditorialReveal immediate className="flex flex-col gap-4 lg:col-span-7">
            <p className="text-xs font-medium text-terracotta">
              Distribution Research · Updated {benchmarks.updatedAt}
            </p>
            <h1 className="type-page-title text-foreground">
              The Viral Distribution System
            </h1>
          </EditorialReveal>
          <EditorialReveal immediate delay={0.08} className="lg:col-span-5">
            <p className="type-article-body text-muted-foreground">
              Virality stops looking mysterious once you measure opening-frame survival,
              portfolio creative volume, and creator cohort overlap. This is the exact
              twelve-week operating architecture we deploy across every engagement.
            </p>
          </EditorialReveal>
        </div>
      </section>

      <section className="mx-auto w-full max-w-[1360px] px-6 pb-20 md:px-12 lg:px-16">
        <ParallaxFrame
          src="/images/seeding-network-diagram.jpg"
          alt="Delicate charcoal ink orbital diagram showing branching creator seeding clusters and terracotta focal signals"
          aspectClassName="aspect-[16/8]"
          priority
          intensity={6}
          caption="Fig. 1 — Clustered micro-creator cascades create overlapping feed impressions inside a narrow fortnight, driving search and paid retargeting lift."
        />
      </section>

      <section className="mx-auto w-full max-w-[1360px] px-6 py-12 md:px-12 md:py-20 lg:px-16">
        <ScrollRule className="mb-12" />
        <div className="mb-10 max-w-2xl">
          <h2 className="type-editorial-heading text-foreground">
            Twelve-week execution timeline
          </h2>
          <p className="mt-3 font-serif text-base text-muted-foreground">
            Select any phase to inspect operating mechanics and concrete deliverables.
          </p>
        </div>
        <MethodologyTimeline phases={benchmarks.methodologyPhases} />
      </section>

      {/* Empirical Platform Benchmarks Table */}
      <section className="mx-auto w-full max-w-[1360px] px-6 py-16 md:px-12 md:py-24 lg:px-16">
        <ScrollRule className="mb-12" />
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="flex flex-col gap-3 lg:col-span-4">
            <h2 className="type-editorial-heading text-foreground">
              2026 short-form benchmark matrix
            </h2>
            <p className="font-serif text-sm leading-relaxed text-muted-foreground">
              {benchmarks.sourceNote}
            </p>
          </div>

          <div className="overflow-x-auto rounded-lg border border-border bg-card lg:col-span-8">
            <table className="w-full border-collapse text-left text-sm">
              <thead className="bg-stone text-foreground">
                <tr>
                  <th className="border-b border-border px-5 py-3.5 font-semibold">
                    Platform
                  </th>
                  <th className="border-b border-border px-5 py-3.5 font-semibold">
                    Median Engagement
                  </th>
                  <th className="border-b border-border px-5 py-3.5 font-semibold">
                    Optimal Duration
                  </th>
                  <th className="border-b border-border px-5 py-3.5 font-semibold">
                    Primary Strength
                  </th>
                  <th className="border-b border-border px-5 py-3.5 font-semibold">
                    Paid Bridge
                  </th>
                </tr>
              </thead>
              <tbody>
                {benchmarks.platformBenchmarks.map((row) => (
                  <tr
                    key={row.platform}
                    className="border-b border-border last:border-b-0"
                  >
                    <td className="px-5 py-4 font-semibold text-foreground">
                      {row.platform}
                    </td>
                    <td className="tabular-nums px-5 py-4 font-medium text-terracotta">
                      {row.avgEngagementRate}
                    </td>
                    <td className="tabular-nums px-5 py-4 text-muted-foreground">
                      {row.optimalDuration}
                    </td>
                    <td className="px-5 py-4 font-serif text-foreground">
                      {row.primaryStrength}
                    </td>
                    <td className="px-5 py-4 text-muted-foreground">
                      {row.paidBridge}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Transparent Engagement Models */}
      <section className="border-t border-border bg-stone/50 py-16 md:py-24">
        <div className="mx-auto max-w-[1360px] px-6 md:px-12 lg:px-16">
          <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-xl">
              <h2 className="type-editorial-heading text-foreground">
                Transparent engagement structures
              </h2>
              <p className="mt-2 font-serif text-base text-muted-foreground">
                Clear monthly scopes separated cleanly from creator COGS, usage buyouts,
                and optional media spend.
              </p>
            </div>
            <Button
              size="lg"
              nativeButton={false}
              render={<Link href="/contact" />}
              className="rounded-lg bg-obsidian px-5 text-sm font-medium text-obsidian-foreground hover:bg-obsidian-elevated"
            >
              Discuss scope
              <ArrowUpRight data-icon="inline-end" />
            </Button>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {benchmarks.engagementModels.map((tier) => (
              <div
                key={tier.name}
                className="flex flex-col justify-between gap-6 rounded-lg border border-border bg-card p-7"
              >
                <div className="flex flex-col gap-4">
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span className="font-medium text-terracotta">{tier.cadence}</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-foreground">{tier.name}</h3>
                    <p className="mt-1 tabular-nums text-2xl font-bold text-foreground">
                      {tier.investment}
                    </p>
                  </div>
                  <p className="font-serif text-sm leading-relaxed text-muted-foreground">
                    {tier.bestFor}
                  </p>
                  <ul className="mt-2 flex flex-col gap-2.5 border-t border-border pt-5 text-sm text-foreground">
                    {tier.includes.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span
                          className="mt-2 size-1.5 shrink-0 rounded-full bg-terracotta"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Button
                  variant="outline"
                  nativeButton={false}
                  render={<Link href="/contact" />}
                  className="w-full rounded-lg border-border hover:bg-stone"
                >
                  Request tailored proposal
                  <ArrowUpRight data-icon="inline-end" />
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
