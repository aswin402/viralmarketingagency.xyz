"use client";

import * as React from "react";
import { motion } from "framer-motion";
import type { BenchmarksData } from "@/lib/content";
import { cn } from "@/lib/utils";

interface MethodologyTimelineProps {
  phases: BenchmarksData["methodologyPhases"];
}

export function MethodologyTimeline({ phases }: MethodologyTimelineProps) {
  const [activeIndex, setActiveIndex] = React.useState(0);
  const current = phases[activeIndex] ?? phases[0];

  return (
    <div className="flex flex-col gap-8">
      {/* Delicate horizontal Institute-style selector line */}
      <div
        role="tablist"
        aria-label="Campaign methodology phases"
        className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4"
      >
        {phases.map((item, idx) => {
          const active = idx === activeIndex;
          return (
            <button
              key={item.phase}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveIndex(idx)}
              className={cn(
                "group relative flex flex-col gap-2 border-t-2 pt-4 pb-3 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                active
                  ? "border-terracotta text-foreground"
                  : "border-border text-muted-foreground hover:border-foreground/40 hover:text-foreground"
              )}
            >
              <span
                className={cn(
                  "text-xs font-medium",
                  active ? "text-terracotta" : "text-muted-foreground"
                )}
              >
                {item.phase}
              </span>
              <span className="text-base font-semibold leading-snug">
                {item.title}
              </span>
            </button>
          );
        })}
      </div>

      {/* Animated active dossier detail */}
      <motion.div
        key={current.phase}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="grid gap-6 rounded-lg border border-border bg-card p-6 sm:p-8 lg:grid-cols-12 lg:items-center"
      >
        <div className="flex flex-col gap-3 lg:col-span-8">
          <p className="text-xs font-medium text-terracotta">{current.phase}</p>
          <h3 className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
            {current.title}
          </h3>
          <p className="font-serif text-[17px] leading-[1.6] text-muted-foreground">
            {current.summary}
          </p>
        </div>
        <div className="flex flex-col gap-2 border-t border-border pt-4 lg:col-span-4 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
          <span className="text-xs text-muted-foreground">Primary Deliverable</span>
          <p className="text-base font-semibold text-foreground">
            {current.deliverable}
          </p>
        </div>
      </motion.div>
    </div>
  );
}
