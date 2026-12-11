"use client";

import * as React from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

const HOOK_CHECKS = [
  {
    id: "visual-motion",
    label: "Physical or visual motion inside the first 0.5 seconds",
    detail: "No static logo intro, fade-in, or speaker adjusting their phone.",
    weight: 25,
  },
  {
    id: "muted-clarity",
    label: "Core tension is legible on mute within 2 seconds",
    detail: "Five to seven words of plain on-screen framing placed in the center-upper safe zone.",
    weight: 20,
  },
  {
    id: "product-proof",
    label: "Real product or interface appears before second 6",
    detail: "Viewers see tangible proof rather than abstract claims.",
    weight: 20,
  },
  {
    id: "tight-window",
    label: "Runtime disciplined between 15 and 30 seconds (or structured story beats every 10s)",
    detail: "Zero verbal padding, greeting clichés, or dead-air pauses.",
    weight: 15,
  },
  {
    id: "share-trigger",
    label: "Clear reason a viewer would text this clip to one specific friend",
    detail: "Useful benchmark, shared niche frustration, or sharp product contrast.",
    weight: 20,
  },
] as const;

export function HookRetentionAudit() {
  const [checked, setChecked] = React.useState<string[]>(["visual-motion", "product-proof"]);

  function toggle(id: string) {
    setChecked((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }

  const score = HOOK_CHECKS.reduce(
    (sum, item) => (checked.includes(item.id) ? sum + item.weight : sum),
    0
  );

  const verdict =
    score >= 85
      ? "Ready for initial organic feed testing and multi-hook variation."
      : score >= 55
        ? "Workable premise, but opening retention or share trigger needs tightening before filming."
        : "High swipe-away risk. Re-cut the opening two seconds before spending shoot time.";

  return (
    <div className="rounded-lg border border-border bg-card p-6 sm:p-8 lg:p-10">
      <div className="grid gap-8 lg:grid-cols-12">
        <div className="flex flex-col gap-3 lg:col-span-4">
          <p className="text-xs font-medium text-terracotta">Pre-Shoot Diagnostic</p>
          <h2 className="text-2xl font-semibold tracking-tight text-foreground">
            Short-Form Hook Readiness Check
          </h2>
          <p className="font-serif text-sm leading-relaxed text-muted-foreground">
            Score a draft vertical video script against the five structural factors that
            govern non-follower reach on TikTok, Reels, and YouTube Shorts.
          </p>

          <div className="mt-4 rounded-lg bg-stone/80 p-5">
            <span className="text-xs text-muted-foreground">Readiness Score</span>
            <p className="mt-1 tabular-nums text-4xl font-bold text-foreground">
              {score}
              <span className="text-lg font-normal text-muted-foreground"> / 100</span>
            </p>
            <p className="mt-3 font-serif text-sm leading-relaxed text-foreground">
              {verdict}
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-3 lg:col-span-8">
          {HOOK_CHECKS.map((item) => {
            const active = checked.includes(item.id);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => toggle(item.id)}
                aria-pressed={active}
                className={cn(
                  "flex items-start gap-4 rounded-lg border p-4 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  active
                    ? "border-obsidian bg-background"
                    : "border-border bg-card hover:border-foreground/40"
                )}
              >
                <span
                  className={cn(
                    "mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-sm border transition-colors",
                    active
                      ? "border-obsidian bg-obsidian text-paper"
                      : "border-border bg-card [&>svg]:opacity-0"
                  )}
                  aria-hidden="true"
                >
                  <Check className="size-3.5" />
                </span>
                <div className="flex flex-1 flex-col gap-1">
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="text-sm font-semibold text-foreground">
                      {item.label}
                    </span>
                    <span className="tabular-nums text-xs text-muted-foreground">
                      +{item.weight} pts
                    </span>
                  </div>
                  <span className="font-serif text-sm text-muted-foreground">
                    {item.detail}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
