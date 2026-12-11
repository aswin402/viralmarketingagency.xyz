import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getAllIndustries } from "@/lib/content";
import { buildBreadcrumbSchema } from "@/lib/schema";
import { JsonLd } from "@/components/seo/json-ld";
import { EditorialReveal, ParallaxFrame } from "@/components/motion/primitives";

export const metadata: Metadata = {
  title: "Industries — Viral Marketing Playbooks by Vertical",
  description:
    "Category-specific viral distribution architectures for AI & B2B SaaS, DTC e-commerce brands, and consumer mobile apps.",
  alternates: { canonical: "/industries" },
};

export default function IndustriesIndexPage() {
  const industries = getAllIndustries();

  return (
    <div className="mx-auto flex w-full max-w-[1360px] flex-col gap-14 px-6 py-16 md:px-12 md:py-24 lg:px-16">
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", href: "/" },
          { name: "Industries", href: "/industries" },
        ])}
      />

      <EditorialReveal immediate className="max-w-3xl">
        <p className="text-xs font-medium text-terracotta">
          Vertical Specializations
        </p>
        <h1 className="type-page-title mt-3 text-foreground">
          Built for distinct buyer economics.
        </h1>
        <p className="type-article-body mt-5 text-muted-foreground">
          A $48 skincare bottle, a $200/seat developer CLI, and a freemium mobile utility
          do not share the same conversion mechanics. Explore how we adapt creative pacing
          and seeding cohorts per vertical.
        </p>
      </EditorialReveal>

      <div className="grid gap-8 lg:grid-cols-3">
        {industries.map((item) => (
          <Link
            key={item.slug}
            href={`/industries/${item.slug}`}
            className="group flex flex-col justify-between gap-6 rounded-lg border border-border bg-card p-6 transition-colors hover:border-foreground/40"
          >
            <div className="flex flex-col gap-5">
              <ParallaxFrame
                src={item.coverImage}
                alt={item.coverAlt}
                aspectClassName="aspect-[16/10]"
                intensity={4}
                sizes="(max-width: 1024px) 100vw, 32vw"
              />
              <div className="flex flex-col gap-2">
                <span className="text-xs font-medium text-terracotta">
                  {item.audience}
                </span>
                <h2 className="text-2xl font-semibold tracking-tight text-foreground group-hover:text-terracotta">
                  {item.shortTitle}
                </h2>
                <p className="font-serif text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-border pt-4 text-sm font-medium text-foreground">
              <span>Inspect vertical playbook</span>
              <ArrowUpRight className="size-4 text-muted-foreground group-hover:text-terracotta" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
