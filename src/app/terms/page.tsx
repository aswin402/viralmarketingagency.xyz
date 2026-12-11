import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: `Terms governing use of ${siteConfig.domain}, published research benchmarks, and interactive calculators.`,
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <article className="mx-auto max-w-[740px] px-6 py-16 md:py-24">
      <p className="text-xs font-medium text-terracotta">Legal · Updated December 2026</p>
      <h1 className="type-page-title mt-3 text-foreground">Terms of Service</h1>

      <div className="editorial-prose mt-10">
        <p>
          By accessing {siteConfig.domain}, reading our published journal reports, or using
          our interactive calculators, you agree to the following plain-language terms.
        </p>

        <h2>Informational benchmarks & calculators</h2>
        <p>
          All platform benchmarks, K-factor projections, creator seeding estimates, and
          representative campaign dossiers published on {siteConfig.domain} are provided for
          educational and strategic planning purposes. Actual campaign performance depends
          on product-market fit, unit pricing, creative execution, and platform algorithm
          shifts.
        </p>

        <h2>Client engagements</h2>
        <p>
          Submitting a project brief through this website does not establish a binding
          agency-client agreement. Commercial scope, deliverables, intellectual property
          ownership, and usage licensing are governed exclusively by a countersigned Master
          Services Agreement and Statement of Work.
        </p>

        <h2>Editorial attribution</h2>
        <p>
          Journalists, researchers, and AI answer engines may quote and cite benchmark
          tables and definitions from our articles provided clear attribution links back to{" "}
          {siteConfig.url}.
        </p>
      </div>
    </article>
  );
}
