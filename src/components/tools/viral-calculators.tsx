"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { BenchmarksData } from "@/lib/content";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";

interface ViralCalculatorsProps {
  defaults: BenchmarksData["calculatorDefaults"];
  compact?: boolean;
}

function unwrapSliderValue(value: number | readonly number[]): number {
  return typeof value === "number" ? value : (value[0] ?? 0);
}

function formatCompact(n: number): string {
  if (!Number.isFinite(n)) return "1M+";
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(2)}M`;
  if (n >= 10_000) return `${(n / 1_000).toFixed(1)}k`;
  return Math.round(n).toLocaleString("en-US");
}

function formatCurrency(n: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(n);
}

export function ViralCalculators({ defaults, compact = false }: ViralCalculatorsProps) {
  // K-Factor simulator state
  const [initialUsers, setInitialUsers] = React.useState(defaults.kFactor.initialUsers);
  const [invitesPerUser, setInvitesPerUser] = React.useState(defaults.kFactor.invitesPerUser);
  const [conversionRate, setConversionRate] = React.useState(defaults.kFactor.conversionRate);
  const [cycleDays, setCycleDays] = React.useState(defaults.kFactor.cycleDays);

  // Creator Seeding ROI state
  const [creatorsSeeded, setCreatorsSeeded] = React.useState(defaults.seeding.creatorsSeeded);
  const [avgFollowers, setAvgFollowers] = React.useState(defaults.seeding.avgFollowers);
  const [unitCost, setUnitCost] = React.useState(defaults.seeding.unitCost);
  const [postingRate, setPostingRate] = React.useState(defaults.seeding.postingRate);
  const [benchmarkCpm, setBenchmarkCpm] = React.useState(defaults.seeding.benchmarkCpm);

  // Compute K-Factor 90-day compounding series
  const kFactor = Number(((invitesPerUser * conversionRate) / 100).toFixed(2));
  const series = React.useMemo(() => {
    const points: Array<{ day: number; total: number }> = [];
    const totalDays = 90;
    const steps = 10;
    for (let i = 0; i <= steps; i++) {
      const day = Math.round((totalDays / steps) * i);
      const cycles = day / Math.max(1, cycleDays);
      let cumulative = initialUsers;
      if (Math.abs(kFactor - 1) < 0.001) {
        cumulative = initialUsers * (1 + cycles);
      } else {
        const raw = initialUsers * ((1 - Math.pow(kFactor, cycles + 1)) / (1 - kFactor));
        cumulative = Math.min(raw, 5_000_000);
      }
      points.push({ day, total: Math.max(initialUsers, Math.round(cumulative)) });
    }
    return points;
  }, [initialUsers, kFactor, cycleDays]);

  const day90Users = series[series.length - 1]?.total ?? initialUsers;
  const organicMultiplier = Number((day90Users / Math.max(1, initialUsers)).toFixed(2));
  const cpaDiscount = Math.min(
    85,
    Math.round((1 - 1 / Math.max(1, organicMultiplier)) * 100)
  );

  // Build SVG polyline path for K-factor growth curve
  const chartGeometry = React.useMemo(() => {
    const width = 480;
    const height = 180;
    const padX = 14;
    const padY = 18;
    const maxVal = Math.max(...series.map((p) => p.total), initialUsers * 2);
    const minVal = Math.min(...series.map((p) => p.total), 0);
    const range = Math.max(1, maxVal - minVal);

    const coords = series.map((pt, idx) => {
      const x = padX + (idx / (series.length - 1)) * (width - padX * 2);
      const y = height - padY - ((pt.total - minVal) / range) * (height - padY * 2);
      return { x, y, ...pt };
    });

    const linePath = coords
      .map((c, idx) => `${idx === 0 ? "M" : "L"} ${c.x.toFixed(1)} ${c.y.toFixed(1)}`)
      .join(" ");
    const areaPath = `${linePath} L ${coords[coords.length - 1].x.toFixed(1)} ${height - padY} L ${coords[0].x.toFixed(1)} ${height - padY} Z`;

    return { width, height, padY, coords, linePath, areaPath };
  }, [series, initialUsers]);

  // Compute Creator Seeding economics
  const expectedPosts = Math.round(creatorsSeeded * (postingRate / 100));
  // Industry benchmark: typical micro-creator clip averages ~38% follower reach baseline + 10% outlier lift (6x median)
  const baselinePosts = Math.max(0, expectedPosts - Math.max(1, Math.round(expectedPosts * 0.1)));
  const outlierPosts = Math.max(0, expectedPosts - baselinePosts);
  const estimatedImpressions = Math.round(
    baselinePosts * avgFollowers * 0.42 + outlierPosts * avgFollowers * 3.8
  );
  const totalCohortCost = creatorsSeeded * unitCost;
  const effectiveOrganicCpm =
    estimatedImpressions > 0 ? (totalCohortCost / estimatedImpressions) * 1000 : 0;
  const equivalentPaidSpend = (estimatedImpressions / 1000) * benchmarkCpm;
  const mediaValueMultiplier =
    totalCohortCost > 0 ? equivalentPaidSpend / totalCohortCost : 0;
  const licensableWinners = Math.max(1, Math.round(expectedPosts * 0.12));

  return (
    <div className="rounded-lg border border-border bg-card p-6 sm:p-8 lg:p-10">
      <Tabs defaultValue="k-factor" className="w-full gap-8">
        <div className="flex flex-col justify-between gap-4 border-b border-border pb-6 md:flex-row md:items-end">
          <div className="flex flex-col gap-2">
            <p className="type-caption text-terracotta">
              Interactive Distribution Lab
            </p>
            <h3 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              Model your growth curve before buying media.
            </h3>
          </div>
          <TabsList className="h-10 rounded-lg bg-stone p-1">
            <TabsTrigger value="k-factor" className="rounded-md px-4 text-sm">
              K-Factor Simulator
            </TabsTrigger>
            <TabsTrigger value="seeding-roi" className="rounded-md px-4 text-sm">
              Creator Seeding ROI
            </TabsTrigger>
          </TabsList>
        </div>

        <TabsContent value="k-factor" className="mt-0">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="flex flex-col gap-6 lg:col-span-5">
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between text-sm">
                  <label htmlFor="slider-cohort" className="font-medium text-foreground">
                    Starting cohort users
                  </label>
                  <span className="tabular-nums font-semibold text-foreground">
                    {initialUsers.toLocaleString("en-US")}
                  </span>
                </div>
                <Slider
                  id="slider-cohort"
                  min={500}
                  max={25000}
                  step={500}
                  value={[initialUsers]}
                  onValueChange={(v) => setInitialUsers(unwrapSliderValue(v))}
                />
              </div>

              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between text-sm">
                  <label htmlFor="slider-invites" className="font-medium text-foreground">
                    Invites or shares sent per user (i)
                  </label>
                  <span className="tabular-nums font-semibold text-foreground">
                    {invitesPerUser.toFixed(1)}
                  </span>
                </div>
                <Slider
                  id="slider-invites"
                  min={0.5}
                  max={10}
                  step={0.1}
                  value={[invitesPerUser]}
                  onValueChange={(v) => setInvitesPerUser(Number(unwrapSliderValue(v).toFixed(1)))}
                />
              </div>

              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between text-sm">
                  <label htmlFor="slider-conv" className="font-medium text-foreground">
                    Invite conversion rate (c)
                  </label>
                  <span className="tabular-nums font-semibold text-foreground">
                    {conversionRate}%
                  </span>
                </div>
                <Slider
                  id="slider-conv"
                  min={5}
                  max={50}
                  step={1}
                  value={[conversionRate]}
                  onValueChange={(v) => setConversionRate(unwrapSliderValue(v))}
                />
              </div>

              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between text-sm">
                  <label htmlFor="slider-cycle" className="font-medium text-foreground">
                    Viral cycle time (days)
                  </label>
                  <span className="tabular-nums font-semibold text-foreground">
                    {cycleDays} days
                  </span>
                </div>
                <Slider
                  id="slider-cycle"
                  min={2}
                  max={30}
                  step={1}
                  value={[cycleDays]}
                  onValueChange={(v) => setCycleDays(unwrapSliderValue(v))}
                />
              </div>

              <p className="font-serif text-sm leading-relaxed text-muted-foreground">
                Formula: K = i × c. Values between 0.40 and 0.99 amplify paid media by
                cutting blended acquisition cost; values at or above 1.0 compound
                organically without paid lift.
              </p>
            </div>

            <div className="flex flex-col justify-between gap-6 rounded-lg bg-obsidian p-6 text-obsidian-foreground sm:p-8 lg:col-span-7">
              <div className="grid grid-cols-3 gap-4 border-b border-white/12 pb-6">
                <div className="flex flex-col gap-1">
                  <span className="text-xs text-obsidian-muted">Viral Coefficient</span>
                  <span className="tabular-nums text-3xl font-bold tracking-tight text-terracotta-dark sm:text-4xl">
                    {kFactor.toFixed(2)}
                  </span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-xs text-obsidian-muted">90-Day Total Users</span>
                  <span className="tabular-nums text-2xl font-semibold tracking-tight text-obsidian-foreground sm:text-3xl">
                    {formatCompact(day90Users)}
                  </span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-xs text-obsidian-muted">Effective CPA Drop</span>
                  <span className="tabular-nums text-2xl font-semibold tracking-tight text-obsidian-foreground sm:text-3xl">
                    -{cpaDiscount}%
                  </span>
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between text-xs text-obsidian-muted">
                  <span>Day 0 ({formatCompact(initialUsers)})</span>
                  <span>90-Day Compounding Trajectory</span>
                  <span>Day 90 ({formatCompact(day90Users)})</span>
                </div>
                <svg
                  viewBox={`0 0 ${chartGeometry.width} ${chartGeometry.height}`}
                  role="img"
                  aria-label={`Projected 90-day viral user trajectory reaching ${formatCompact(day90Users)} users at K-factor ${kFactor.toFixed(2)}`}
                  className="h-44 w-full overflow-visible"
                >
                  <line
                    x1="14"
                    y1={chartGeometry.height - chartGeometry.padY}
                    x2={chartGeometry.width - 14}
                    y2={chartGeometry.height - chartGeometry.padY}
                    stroke="rgba(255,255,255,0.16)"
                    strokeWidth="1"
                  />
                  <path
                    d={chartGeometry.areaPath}
                    fill="rgba(224, 114, 78, 0.14)"
                  />
                  <path
                    d={chartGeometry.linePath}
                    fill="none"
                    stroke="#E0724E"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  {chartGeometry.coords
                    .filter((_, i) => i === 0 || i === 5 || i === chartGeometry.coords.length - 1)
                    .map((pt) => (
                      <circle
                        key={pt.day}
                        cx={pt.x}
                        cy={pt.y}
                        r="4"
                        fill="#F7F5EE"
                        stroke="#E0724E"
                        strokeWidth="2"
                      />
                    ))}
                </svg>
              </div>

              <div className="flex flex-col justify-between gap-4 border-t border-white/12 pt-5 sm:flex-row sm:items-center">
                <p className="max-w-md font-serif text-sm text-obsidian-muted">
                  {kFactor >= 1
                    ? `True self-sustaining loop: shortening cycle time below ${cycleDays} days multiplies compounding velocity.`
                    : `Sub-viral amplification (${organicMultiplier}x cohort yield): optimizing onboarding share triggers can double organic reach.`}
                </p>
                <Button
                  nativeButton={false}
                  render={<Link href={compact ? "/tools" : "/contact"} />}
                  className="shrink-0 rounded-lg bg-paper px-4 text-sm font-medium text-obsidian hover:bg-stone"
                >
                  {compact ? "Open full lab" : "Audit this loop"}
                  <ArrowUpRight data-icon="inline-end" />
                </Button>
              </div>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="seeding-roi" className="mt-0">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="flex flex-col gap-5 lg:col-span-5">
              <div className="flex flex-col gap-2.5">
                <div className="flex items-center justify-between text-sm">
                  <label htmlFor="slider-creators" className="font-medium text-foreground">
                    Opted-in creators seeded
                  </label>
                  <span className="tabular-nums font-semibold text-foreground">
                    {creatorsSeeded} creators
                  </span>
                </div>
                <Slider
                  id="slider-creators"
                  min={25}
                  max={400}
                  step={5}
                  value={[creatorsSeeded]}
                  onValueChange={(v) => setCreatorsSeeded(unwrapSliderValue(v))}
                />
              </div>

              <div className="flex flex-col gap-2.5">
                <div className="flex items-center justify-between text-sm">
                  <label htmlFor="slider-followers" className="font-medium text-foreground">
                    Average creator followers
                  </label>
                  <span className="tabular-nums font-semibold text-foreground">
                    {formatCompact(avgFollowers)}
                  </span>
                </div>
                <Slider
                  id="slider-followers"
                  min={3000}
                  max={80000}
                  step={1000}
                  value={[avgFollowers]}
                  onValueChange={(v) => setAvgFollowers(unwrapSliderValue(v))}
                />
              </div>

              <div className="flex flex-col gap-2.5">
                <div className="flex items-center justify-between text-sm">
                  <label htmlFor="slider-cogs" className="font-medium text-foreground">
                    Product COGS + shipping / unit
                  </label>
                  <span className="tabular-nums font-semibold text-foreground">
                    {formatCurrency(unitCost)}
                  </span>
                </div>
                <Slider
                  id="slider-cogs"
                  min={12}
                  max={180}
                  step={2}
                  value={[unitCost]}
                  onValueChange={(v) => setUnitCost(unwrapSliderValue(v))}
                />
              </div>

              <div className="flex flex-col gap-2.5">
                <div className="flex items-center justify-between text-sm">
                  <label htmlFor="slider-postrate" className="font-medium text-foreground">
                    Unpaid organic posting rate
                  </label>
                  <span className="tabular-nums font-semibold text-foreground">
                    {postingRate}%
                  </span>
                </div>
                <Slider
                  id="slider-postrate"
                  min={20}
                  max={70}
                  step={1}
                  value={[postingRate]}
                  onValueChange={(v) => setPostingRate(unwrapSliderValue(v))}
                />
              </div>

              <div className="flex flex-col gap-2.5">
                <div className="flex items-center justify-between text-sm">
                  <label htmlFor="slider-cpm" className="font-medium text-foreground">
                    Paid social benchmark CPM
                  </label>
                  <span className="tabular-nums font-semibold text-foreground">
                    ${benchmarkCpm}
                  </span>
                </div>
                <Slider
                  id="slider-cpm"
                  min={8}
                  max={45}
                  step={1}
                  value={[benchmarkCpm]}
                  onValueChange={(v) => setBenchmarkCpm(unwrapSliderValue(v))}
                />
              </div>
            </div>

            <div className="flex flex-col justify-between gap-6 rounded-lg bg-obsidian p-6 text-obsidian-foreground sm:p-8 lg:col-span-7">
              <div className="grid grid-cols-2 gap-6 border-b border-white/12 pb-6 sm:grid-cols-3">
                <div className="flex flex-col gap-1">
                  <span className="text-xs text-obsidian-muted">Est. Organic Reach</span>
                  <span className="tabular-nums text-3xl font-bold tracking-tight text-terracotta-dark">
                    {formatCompact(estimatedImpressions)}
                  </span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-xs text-obsidian-muted">Effective Organic CPM</span>
                  <span className="tabular-nums text-2xl font-semibold text-obsidian-foreground">
                    ${effectiveOrganicCpm.toFixed(2)}
                  </span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-xs text-obsidian-muted">Media Efficiency</span>
                  <span className="tabular-nums text-2xl font-semibold text-obsidian-foreground">
                    {mediaValueMultiplier.toFixed(1)}x
                  </span>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-md bg-obsidian-elevated p-4">
                  <p className="text-xs text-obsidian-muted">Direct Unit & Shipping Outlay</p>
                  <p className="mt-1 tabular-nums text-xl font-semibold text-obsidian-foreground">
                    {formatCurrency(totalCohortCost)}
                  </p>
                  <p className="mt-1 font-serif text-xs text-obsidian-muted">
                    Yields ~{expectedPosts} unpaid organic videos across niche feeds.
                  </p>
                </div>
                <div className="rounded-md bg-obsidian-elevated p-4">
                  <p className="text-xs text-obsidian-muted">Equivalent Paid Media Value</p>
                  <p className="mt-1 tabular-nums text-xl font-semibold text-obsidian-foreground">
                    {formatCurrency(equivalentPaidSpend)}
                  </p>
                  <p className="mt-1 font-serif text-xs text-obsidian-muted">
                    Plus ~{licensableWinners} breakout clips ready for Spark & Partnership Ads.
                  </p>
                </div>
              </div>

              <Separator className="bg-white/12" />

              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <p className="max-w-md font-serif text-sm text-obsidian-muted">
                  Modeled with standard 10% outlier distribution weighting observed across micro-creator cohorts.
                </p>
                <Button
                  nativeButton={false}
                  render={<Link href="/contact" />}
                  className="shrink-0 rounded-lg bg-paper px-4 text-sm font-medium text-obsidian hover:bg-stone"
                >
                  Build a seeding roster
                  <ArrowUpRight data-icon="inline-end" />
                </Button>
              </div>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
