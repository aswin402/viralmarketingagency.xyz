"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ParallaxFrame } from "@/components/motion/primitives";
import { cn } from "@/lib/utils";

export interface WorkListItem {
  slug: string;
  title: string;
  clientLabel: string;
  industry: string;
  duration: string;
  summary: string;
  headlineMetric: string;
  headlineMetricLabel: string;
  coverImage: string;
  coverAlt: string;
}

export function WorkExplorer({ studies }: { studies: WorkListItem[] }) {
  const industries = React.useMemo(
    () => Array.from(new Set(studies.map((s) => s.industry))),
    [studies]
  );
  const [selected, setSelected] = React.useState<string>("all");

  const filtered = React.useMemo(
    () =>
      selected === "all"
        ? studies
        : studies.filter((item) => item.industry === selected),
    [studies, selected]
  );

  return (
    <div className="flex flex-col gap-10">
      <div
        role="tablist"
        aria-label="Filter dossiers by industry"
        className="flex flex-wrap gap-2 border-y border-border py-5"
      >
        <button
          type="button"
          role="tab"
          aria-selected={selected === "all"}
          onClick={() => setSelected("all")}
          className={cn(
            "rounded-lg px-3.5 py-1.5 text-sm transition-colors",
            selected === "all"
              ? "bg-obsidian font-medium text-obsidian-foreground"
              : "bg-stone/70 text-muted-foreground hover:text-foreground"
          )}
        >
          All Dossiers ({studies.length})
        </button>
        {industries.map((ind) => (
          <button
            key={ind}
            type="button"
            role="tab"
            aria-selected={selected === ind}
            onClick={() => setSelected(ind)}
            className={cn(
              "rounded-lg px-3.5 py-1.5 text-sm transition-colors",
              selected === ind
                ? "bg-obsidian font-medium text-obsidian-foreground"
                : "bg-stone/70 text-muted-foreground hover:text-foreground"
            )}
          >
            {ind}
          </button>
        ))}
      </div>

      <div className="grid gap-10 md:grid-cols-2">
        {filtered.map((study) => (
          <Link
            key={study.slug}
            href={`/work/${study.slug}`}
            className="group flex flex-col justify-between gap-5 rounded-lg border border-border bg-card p-6 transition-colors hover:border-foreground/40"
          >
            <div className="flex flex-col gap-5">
              <ParallaxFrame
                src={study.coverImage}
                alt={study.coverAlt}
                aspectClassName="aspect-[16/10]"
                intensity={4}
                sizes="(max-width: 768px) 100vw, 48vw"
              />
              <div className="flex flex-col gap-2.5">
                <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                  <span className="font-medium text-terracotta">{study.industry}</span>
                  <span>·</span>
                  <span>{study.duration}</span>
                  <span>·</span>
                  <span>{study.clientLabel}</span>
                </div>
                <h2 className="text-2xl font-semibold tracking-tight text-foreground transition-colors group-hover:text-terracotta">
                  {study.title}
                </h2>
                <p className="font-serif text-base leading-relaxed text-muted-foreground">
                  {study.summary}
                </p>
              </div>
            </div>

            <div className="flex items-baseline justify-between border-t border-border pt-4">
              <div className="flex items-baseline gap-2.5">
                <span className="tabular-nums text-3xl font-bold text-foreground">
                  {study.headlineMetric}
                </span>
                <span className="text-xs text-muted-foreground">
                  {study.headlineMetricLabel}
                </span>
              </div>
              <ArrowUpRight className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-terracotta" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
