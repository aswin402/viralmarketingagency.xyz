import type { Metadata } from "next";
import { getBenchmarks } from "@/lib/content";
import { buildBreadcrumbSchema } from "@/lib/schema";
import { JsonLd } from "@/components/seo/json-ld";
import { EditorialReveal } from "@/components/motion/primitives";
import { ViralCalculators } from "@/components/tools/viral-calculators";
import { HookRetentionAudit } from "@/components/tools/hook-retention-audit";
import { FaqSection } from "@/components/sections/faq-section";

export const metadata: Metadata = {
  title: "Viral Coefficient (K-Factor) & Creator Seeding ROI Calculators",
  description:
    "Interactive growth modeling tools: estimate 90-day viral K-factor compounding, micro-creator seeding CPM savings, and short-form video hook readiness.",
  alternates: { canonical: "/tools" },
};

const TOOL_FAQS = [
  {
    question: "How is viral coefficient (K-factor) calculated?",
    answer:
      "K-factor equals average invites or shares sent per user (i) multiplied by the percentage of recipients who convert into active users (c). A K-factor above 1.0 indicates self-sustaining exponential growth, while values between 0.4 and 0.99 meaningfully lower blended paid acquisition cost.",
  },
  {
    question: "Why does viral cycle time matter as much as K-factor?",
    answer:
      "Cycle time measures how many days pass between a new user joining and inviting the next wave. Compressing cycle time from 14 days to 4 days lets the exact same K-factor compound more than three times as many cycles inside a single quarter.",
  },
  {
    question: "How does the Creator Seeding ROI calculator model organic impressions?",
    answer:
      "It separates expected organic posts into baseline reach (~42% of creator follower average) and the empirically observed top 10% breakout tier (~3.8x follower count), then compares total cohort product cost against your paid social benchmark CPM.",
  },
] as const;

export default function ToolsPage() {
  const benchmarks = getBenchmarks();

  return (
    <div className="flex flex-col">
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", href: "/" },
          { name: "Tools", href: "/tools" },
        ])}
      />

      <section className="mx-auto w-full max-w-[1360px] px-6 pt-16 pb-12 md:px-12 md:pt-24 lg:px-16">
        <EditorialReveal immediate className="max-w-3xl">
          <p className="text-xs font-medium text-terracotta">
            Interactive Growth Tools · Free Utilities
          </p>
          <h1 className="type-page-title mt-3 text-foreground">
            Viral Distribution & Seeding Calculators
          </h1>
          <p className="type-article-body mt-5 text-muted-foreground">
            Test realistic growth math before allocating production or media budget. Every
            model runs locally in your browser with transparent assumptions drawn from our
            quarterly benchmark dataset.
          </p>
        </EditorialReveal>
      </section>

      <section className="mx-auto flex w-full max-w-[1360px] flex-col gap-12 px-6 pb-20 md:px-12 lg:px-16">
        <ViralCalculators defaults={benchmarks.calculatorDefaults} />
        <HookRetentionAudit />
      </section>

      <FaqSection
        heading="About these models"
        intro="Definitions and empirical assumptions behind our calculators."
        faqs={TOOL_FAQS}
      />
    </div>
  );
}
