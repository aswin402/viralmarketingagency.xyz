import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import {
  formatDate,
  getAllBlogPosts,
  getAllCaseStudies,
  getAllIndustries,
  getAllServices,
  getBenchmarks,
} from "@/lib/content";
import { Button } from "@/components/ui/button";
import {
  EditorialReveal,
  ParallaxFrame,
  ScrollRule,
  StaggerGroup,
  StaggerItem,
} from "@/components/motion/primitives";
import { ViralCalculators } from "@/components/tools/viral-calculators";
import { MethodologyTimeline } from "@/components/sections/methodology-timeline";
import { FaqSection } from "@/components/sections/faq-section";

export default function HomePage() {
  const services = getAllServices();
  const caseStudies = getAllCaseStudies();
  const blogPosts = getAllBlogPosts();
  const industries = getAllIndustries();
  const benchmarks = getBenchmarks();

  const featuredStudy = caseStudies.find((c) => c.featured) ?? caseStudies[0];
  const secondaryStudies = caseStudies.filter((c) => c.slug !== featuredStudy.slug).slice(0, 2);
  const leadArticle = blogPosts[0];
  const recentArticles = blogPosts.slice(1, 5);

  return (
    <div className="flex flex-col">
      {/* 1. Anthropic-style Asymmetric Two-Column Editorial Hero */}
      <section className="mx-auto w-full max-w-[1360px] px-6 pt-16 pb-16 md:px-12 md:pt-24 md:pb-24 lg:px-16 lg:pt-28">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-16">
          <EditorialReveal immediate className="lg:col-span-7">
            <h1 className="type-hero max-w-2xl text-foreground">
              {siteConfig.home.heroHeadline}
            </h1>
          </EditorialReveal>

          <EditorialReveal immediate delay={0.08} className="flex flex-col gap-7 lg:col-span-5">
            <p className="type-article-body text-muted-foreground">
              {siteConfig.home.heroLead}
            </p>
            <div className="flex flex-wrap items-center gap-5">
              <Button
                size="lg"
                nativeButton={false}
                render={<Link href={siteConfig.primaryCta.href} />}
                className="h-11 rounded-lg bg-obsidian px-5 text-sm font-medium text-obsidian-foreground hover:bg-obsidian-elevated"
              >
                {siteConfig.primaryCta.label}
                <ArrowUpRight data-icon="inline-end" />
              </Button>
              <Link
                href={siteConfig.home.heroSecondaryAction.href}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground underline decoration-terracotta underline-offset-4 transition-colors hover:text-terracotta"
              >
                {siteConfig.home.heroSecondaryAction.label}
                <ArrowRight className="size-4" />
              </Link>
            </div>
          </EditorialReveal>
        </div>
      </section>

      {/* 2. Large Dark High-Contrast Featured Panel inside Open Paper Canvas */}
      <section className="mx-auto w-full max-w-[1360px] px-6 pb-20 md:px-12 md:pb-28 lg:px-16">
        <EditorialReveal immediate delay={0.12}>
          <div className="overflow-hidden rounded-lg bg-obsidian text-obsidian-foreground">
            <div className="grid gap-10 p-6 sm:p-10 lg:grid-cols-12 lg:items-center lg:gap-12 lg:p-14">
              <div className="flex flex-col gap-6 lg:col-span-6">
                <p className="text-xs font-medium text-terracotta-dark">
                  {siteConfig.home.featuredDossier.category}
                </p>
                <h2 className="text-3xl font-semibold leading-tight tracking-tight text-obsidian-foreground sm:text-4xl">
                  {siteConfig.home.featuredDossier.title}
                </h2>
                <p className="font-serif text-[17px] leading-[1.6] text-obsidian-muted">
                  {siteConfig.home.featuredDossier.summary}
                </p>

                <div className="grid grid-cols-3 gap-4 border-y border-white/12 py-6">
                  {siteConfig.home.featuredDossier.metrics.map((metric) => (
                    <div key={metric.label} className="flex flex-col gap-1.5">
                      <span className="tabular-nums text-2xl font-bold tracking-tight text-obsidian-foreground sm:text-3xl">
                        {metric.value}
                      </span>
                      <span className="text-xs leading-snug text-obsidian-muted">
                        {metric.label}
                      </span>
                    </div>
                  ))}
                </div>

                <div>
                  <Link
                    href={siteConfig.home.featuredDossier.ctaHref}
                    className="inline-flex items-center gap-2 text-sm font-medium text-obsidian-foreground underline decoration-terracotta-dark underline-offset-4 transition-colors hover:text-terracotta-dark"
                  >
                    {siteConfig.home.featuredDossier.ctaLabel}
                    <ArrowUpRight className="size-4" />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-6">
                <ParallaxFrame
                  src={siteConfig.home.featuredDossier.image}
                  alt={siteConfig.home.featuredDossier.imageAlt}
                  aspectClassName="aspect-[16/10]"
                  priority
                  intensity={6}
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </div>
          </div>
        </EditorialReveal>
      </section>

      {/* 3. Editorial Capabilities Index + Bespoke Wave Artwork */}
      <section className="mx-auto w-full max-w-[1360px] px-6 py-16 md:px-12 md:py-24 lg:px-16">
        <ScrollRule className="mb-14" />
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="flex flex-col gap-6 lg:col-span-5">
            <EditorialReveal>
              <h2 className="type-editorial-heading text-foreground">
                {siteConfig.home.thesisSection.heading}
              </h2>
            </EditorialReveal>
            <EditorialReveal delay={0.08}>
              <p className="type-article-body text-muted-foreground">
                {siteConfig.home.thesisSection.body}
              </p>
            </EditorialReveal>
            <EditorialReveal delay={0.14} className="pt-2">
              <ParallaxFrame
                src={siteConfig.home.thesisSection.image}
                alt={siteConfig.home.thesisSection.imageAlt}
                aspectClassName="aspect-[16/10]"
                intensity={7}
                sizes="(max-width: 1024px) 100vw, 40vw"
                caption="Fig. 1 — Asymmetric propagation model: concentrated creator seeding crosses the cold-start discovery threshold."
              />
            </EditorialReveal>
          </div>

          <div className="flex flex-col lg:col-span-7">
            <div className="flex items-baseline justify-between pb-6">
              <h3 className="text-sm font-semibold text-foreground">
                Core agency capabilities
              </h3>
              <Link
                href="/services"
                className="text-sm text-muted-foreground underline decoration-border underline-offset-4 transition-colors hover:text-foreground hover:decoration-terracotta"
              >
                All services
              </Link>
            </div>

            <StaggerGroup className="flex flex-col border-t border-border">
              {services.map((service) => (
                <StaggerItem key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="group grid gap-4 border-b border-border py-7 transition-colors hover:bg-stone/45 sm:grid-cols-12 sm:items-baseline sm:px-3"
                  >
                    <div className="flex flex-col gap-1.5 sm:col-span-7">
                      <span className="text-lg font-semibold tracking-tight text-foreground transition-colors group-hover:text-terracotta">
                        {service.title}
                      </span>
                      <span className="font-serif text-sm leading-relaxed text-muted-foreground">
                        {service.tagline}
                      </span>
                    </div>
                    <div className="flex items-baseline justify-between sm:col-span-5 sm:justify-end sm:gap-6">
                      <div className="flex flex-col sm:text-right">
                        <span className="tabular-nums text-base font-semibold text-foreground">
                          {service.primaryMetric}
                        </span>
                        <span className="text-xs text-muted-foreground">
                          {service.timeline}
                        </span>
                      </div>
                      <ArrowUpRight className="size-4 shrink-0 text-muted-foreground transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-terracotta" />
                    </div>
                  </Link>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>
        </div>
      </section>

      {/* 4. Interactive Distribution Lab (K-Factor + Creator Seeding Calculators) */}
      <section className="mx-auto w-full max-w-[1360px] px-6 py-16 md:px-12 md:py-24 lg:px-16">
        <ScrollRule className="mb-14" />
        <EditorialReveal>
          <ViralCalculators defaults={benchmarks.calculatorDefaults} compact />
        </EditorialReveal>
      </section>

      {/* 5. Campaign Architecture Dossiers (/work) */}
      <section className="mx-auto w-full max-w-[1360px] px-6 py-16 md:px-12 md:py-24 lg:px-16">
        <ScrollRule className="mb-14" />
        <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="flex flex-col gap-2">
            <h2 className="type-editorial-heading text-foreground">
              Campaign dossiers
            </h2>
            <p className="max-w-xl font-serif text-base text-muted-foreground">
              Documented distribution architectures showing how creative cadence, creator
              seeding, and whitelisted media work together.
            </p>
          </div>
          <Link
            href="/work"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground underline decoration-terracotta underline-offset-4 hover:text-terracotta"
          >
            Explore all dossiers
            <ArrowRight className="size-4" />
          </Link>
        </div>

        <div className="grid gap-10 lg:grid-cols-12">
          <EditorialReveal immediate className="lg:col-span-7">
            <Link
              href={`/work/${featuredStudy.slug}`}
              className="group flex flex-col gap-5"
            >
              <ParallaxFrame
                src={featuredStudy.coverImage}
                alt={featuredStudy.coverAlt}
                aspectClassName="aspect-[16/10]"
                intensity={6}
                sizes="(max-width: 1024px) 100vw, 58vw"
              />
              <div className="flex flex-col gap-3">
                <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                  <span className="font-medium text-terracotta">{featuredStudy.industry}</span>
                  <span>·</span>
                  <span>{featuredStudy.duration}</span>
                  <span>·</span>
                  <span>{featuredStudy.clientLabel}</span>
                </div>
                <h3 className="text-2xl font-semibold tracking-tight text-foreground transition-colors group-hover:text-terracotta sm:text-3xl">
                  {featuredStudy.title}
                </h3>
                <p className="font-serif text-base leading-relaxed text-muted-foreground">
                  {featuredStudy.summary}
                </p>
                <div className="mt-2 flex items-baseline gap-3 border-t border-border pt-4">
                  <span className="tabular-nums text-3xl font-bold text-foreground">
                    {featuredStudy.headlineMetric}
                  </span>
                  <span className="text-sm text-muted-foreground">
                    {featuredStudy.headlineMetricLabel}
                  </span>
                </div>
              </div>
            </Link>
          </EditorialReveal>

          <div className="flex flex-col gap-8 lg:col-span-5">
            {secondaryStudies.map((study, idx) => (
              <EditorialReveal key={study.slug} delay={0.08 * (idx + 1)}>
                <Link
                  href={`/work/${study.slug}`}
                  className="group flex flex-col gap-4 border-t border-border pt-6"
                >
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span className="font-medium text-terracotta">{study.industry}</span>
                    <span>{study.duration}</span>
                  </div>
                  <h3 className="text-xl font-semibold tracking-tight text-foreground transition-colors group-hover:text-terracotta">
                    {study.title}
                  </h3>
                  <p className="font-serif text-sm leading-relaxed text-muted-foreground">
                    {study.summary}
                  </p>
                  <div className="flex items-baseline justify-between pt-2">
                    <div className="flex items-baseline gap-2.5">
                      <span className="tabular-nums text-2xl font-bold text-foreground">
                        {study.headlineMetric}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        {study.headlineMetricLabel}
                      </span>
                    </div>
                    <ArrowUpRight className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-terracotta" />
                  </div>
                </Link>
              </EditorialReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Institute-Style Methodology Timeline */}
      <section className="border-y border-border bg-stone/50 py-16 md:py-24">
        <div className="mx-auto flex max-w-[1360px] flex-col gap-10 px-6 md:px-12 lg:px-16">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="flex flex-col gap-2 lg:col-span-7">
              <h2 className="type-editorial-heading text-foreground">
                How a 90-day viral sprint operates
              </h2>
              <p className="max-w-xl font-serif text-base text-muted-foreground">
                Every engagement follows a measured twelve-week operating cadence so creative
                testing, seeding logistics, and paid whitelisting reinforce one another.
              </p>
            </div>
            <div className="lg:col-span-5 lg:text-right">
              <Link
                href="/methodology"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground underline decoration-terracotta underline-offset-4 hover:text-terracotta"
              >
                Inspect full benchmark dataset
                <ArrowRight className="size-4" />
              </Link>
            </div>
          </div>

          <MethodologyTimeline phases={benchmarks.methodologyPhases} />
        </div>
      </section>

      {/* 7. Editorial Journal / SEO Publication Hub */}
      <section className="mx-auto w-full max-w-[1360px] px-6 py-16 md:px-12 md:py-24 lg:px-16">
        <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="flex flex-col gap-2">
            <h2 className="type-editorial-heading text-foreground">
              From the journal
            </h2>
            <p className="max-w-xl font-serif text-base text-muted-foreground">
              Field research, platform benchmarks, and operational guides on short-form
              retention, creator seeding, and organic search capture.
            </p>
          </div>
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground underline decoration-terracotta underline-offset-4 hover:text-terracotta"
          >
            Read all {blogPosts.length} articles
            <ArrowRight className="size-4" />
          </Link>
        </div>

        <div className="grid gap-12 lg:grid-cols-12">
          <EditorialReveal className="lg:col-span-6">
            <Link href={`/blog/${leadArticle.slug}`} className="group flex flex-col gap-5">
              <ParallaxFrame
                src={leadArticle.coverImage}
                alt={leadArticle.coverAlt}
                aspectClassName="aspect-[16/10]"
                intensity={5}
                sizes="(max-width: 1024px) 100vw, 48vw"
              />
              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-3 text-xs text-muted-foreground">
                  <span className="font-medium text-terracotta">{leadArticle.category}</span>
                  <span>·</span>
                  <span>{formatDate(leadArticle.publishedAt)}</span>
                  <span>·</span>
                  <span>{leadArticle.readingMinutes} min read</span>
                </div>
                <h3 className="text-2xl font-semibold tracking-tight text-foreground transition-colors group-hover:text-terracotta">
                  {leadArticle.title}
                </h3>
                <p className="font-serif text-base leading-relaxed text-muted-foreground">
                  {leadArticle.description}
                </p>
              </div>
            </Link>
          </EditorialReveal>

          <div className="flex flex-col border-t border-border lg:col-span-6">
            {recentArticles.map((article) => (
              <Link
                key={article.slug}
                href={`/blog/${article.slug}`}
                className="group flex flex-col gap-2 border-b border-border py-6 transition-colors hover:bg-stone/40 sm:px-3"
              >
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span className="font-medium text-terracotta">{article.category}</span>
                  <span>
                    {formatDate(article.publishedAt)} · {article.readingMinutes} min
                  </span>
                </div>
                <h3 className="text-lg font-semibold tracking-tight text-foreground transition-colors group-hover:text-terracotta">
                  {article.title}
                </h3>
                <p className="font-serif text-sm leading-relaxed text-muted-foreground">
                  {article.description}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Industry Verticals */}
      <section className="mx-auto w-full max-w-[1360px] px-6 py-12 md:px-12 md:py-16 lg:px-16">
        <ScrollRule className="mb-12" />
        <div className="mb-8 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <h2 className="text-2xl font-semibold tracking-tight text-foreground">
            Specialized vertical playbooks
          </h2>
          <Link
            href="/industries"
            className="text-sm text-muted-foreground underline decoration-border underline-offset-4 hover:text-foreground hover:decoration-terracotta"
          >
            View all verticals
          </Link>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {industries.map((industry) => (
            <Link
              key={industry.slug}
              href={`/industries/${industry.slug}`}
              className="group flex flex-col justify-between gap-5 rounded-lg border border-border bg-card p-6 transition-colors hover:border-foreground/40"
            >
              <div className="flex flex-col gap-2.5">
                <h3 className="text-lg font-semibold text-foreground group-hover:text-terracotta">
                  {industry.shortTitle}
                </h3>
                <p className="font-serif text-sm leading-relaxed text-muted-foreground">
                  {industry.description}
                </p>
              </div>
              <div className="flex items-center justify-between border-t border-border pt-4 text-xs font-medium text-foreground">
                <span>Read vertical strategy</span>
                <ArrowUpRight className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-terracotta" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 9. Home FAQ with synchronized FAQPage JSON-LD */}
      <FaqSection
        heading="Common questions before starting"
        intro="Straight answers on cadence, seeding volume, and how organic attention connects to revenue."
        faqs={siteConfig.home.homeFaqs}
      />

      {/* 10. Closing Editorial Invitation */}
      <section className="mx-auto w-full max-w-[1360px] px-6 pb-20 md:px-12 md:pb-28 lg:px-16">
        <EditorialReveal>
          <div className="flex flex-col justify-between gap-8 rounded-lg border border-border bg-stone/70 p-8 sm:p-12 lg:flex-row lg:items-end">
            <div className="flex max-w-2xl flex-col gap-3">
              <p className="text-xs font-medium text-terracotta">
                Distribution Audit · 48-Hour Turnaround
              </p>
              <h2 className="type-editorial-heading text-foreground">
                Bring us one product. We will map your 90-day viral distribution architecture.
              </h2>
              <p className="font-serif text-base text-muted-foreground">
                No generic pitch decks. You receive three specific short-form hook concepts,
                a vetted sample creator cohort, and honest unit-economics math for your category.
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-3">
              <Button
                size="lg"
                nativeButton={false}
                render={<Link href="/contact" />}
                className="h-11 rounded-lg bg-obsidian px-6 text-sm font-medium text-obsidian-foreground hover:bg-obsidian-elevated"
              >
                Request growth audit
                <ArrowUpRight data-icon="inline-end" />
              </Button>
            </div>
          </div>
        </EditorialReveal>
      </section>
    </div>
  );
}
