import type { Metadata } from "next";
import Link from "next/link";
import { Rss } from "lucide-react";
import {
  categoryToSlug,
  formatDate,
  getAllBlogPosts,
  getBlogCategories,
} from "@/lib/content";
import { buildBreadcrumbSchema } from "@/lib/schema";
import { JsonLd } from "@/components/seo/json-ld";
import { EditorialReveal, ParallaxFrame } from "@/components/motion/primitives";
import { BlogExplorer } from "@/components/blog/blog-explorer";

export const metadata: Metadata = {
  title: "Editorial Journal — Viral Marketing, Creator Seeding & Retention Research",
  description:
    "Original benchmarks, field playbooks, and distribution research covering short-form video retention, creator seeding ROI, Spark Ads whitelisting, and GEO.",
  alternates: { canonical: "/blog" },
};

export default async function BlogIndexPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const params = await searchParams;
  const posts = getAllBlogPosts();
  const categories = getBlogCategories();
  const lead = posts[0];

  const serializedPosts = posts.map((post) => ({
    slug: post.slug,
    title: post.title,
    description: post.description,
    publishedAt: post.publishedAt,
    formattedDate: formatDate(post.publishedAt),
    category: post.category,
    categorySlug: categoryToSlug(post.category),
    readingMinutes: post.readingMinutes,
    tags: post.tags,
    authorName: post.author.name,
  }));

  return (
    <div className="mx-auto flex w-full max-w-[1360px] flex-col gap-16 px-6 py-16 md:px-12 md:py-24 lg:px-16">
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", href: "/" },
          { name: "Journal", href: "/blog" },
        ])}
      />

      <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
        <EditorialReveal immediate className="flex flex-col gap-3 lg:col-span-7">
          <p className="text-xs font-medium text-terracotta">
            Editorial Journal · {posts.length} Field Reports
          </p>
          <h1 className="type-page-title text-foreground">
            Research & Playbooks
          </h1>
        </EditorialReveal>
        <EditorialReveal
          immediate
          delay={0.08}
          className="flex flex-col gap-4 lg:col-span-5"
        >
          <p className="type-article-body text-muted-foreground">
            Empirical teardowns of short-form retention curves, micro-creator seeding
            economics, and the paid-organic acquisition loop.
          </p>
          <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
            <Link
              href="/feed.xml"
              className="inline-flex items-center gap-1.5 font-medium text-foreground underline decoration-terracotta underline-offset-4 hover:text-terracotta"
            >
              <Rss className="size-3.5" />
              RSS Feed
            </Link>
            <span>·</span>
            {categories.map((cat) => (
              <Link
                key={cat.slug}
                href={`/blog/category/${cat.slug}`}
                className="underline decoration-border underline-offset-4 hover:text-foreground hover:decoration-terracotta"
              >
                {cat.name}
              </Link>
            ))}
          </div>
        </EditorialReveal>
      </div>

      {/* Featured Lead Essay Panel */}
      {lead ? (
        <EditorialReveal>
          <Link
            href={`/blog/${lead.slug}`}
            className="group grid gap-8 overflow-hidden rounded-lg border border-border bg-card p-6 transition-colors hover:border-foreground/40 sm:p-8 lg:grid-cols-12 lg:items-center lg:gap-12"
          >
            <div className="lg:col-span-6">
              <ParallaxFrame
                src={lead.coverImage}
                alt={lead.coverAlt}
                aspectClassName="aspect-[16/10]"
                priority
                intensity={5}
                sizes="(max-width: 1024px) 100vw, 48vw"
              />
            </div>
            <div className="flex flex-col gap-4 lg:col-span-6">
              <div className="flex items-center gap-3 text-xs text-muted-foreground">
                <span className="font-medium text-terracotta">Featured · {lead.category}</span>
                <span>·</span>
                <span>{formatDate(lead.publishedAt)}</span>
                <span>·</span>
                <span>{lead.readingMinutes} min read</span>
              </div>
              <h2 className="text-2xl font-semibold leading-tight tracking-tight text-foreground transition-colors group-hover:text-terracotta sm:text-3xl">
                {lead.title}
              </h2>
              <p className="font-serif text-[17px] leading-[1.58] text-muted-foreground">
                {lead.tldr}
              </p>
              <p className="text-xs text-muted-foreground">
                By {lead.author.name} — {lead.author.role}
              </p>
            </div>
          </Link>
        </EditorialReveal>
      ) : null}

      <BlogExplorer
        posts={serializedPosts}
        categories={categories}
        initialQuery={params.q ?? ""}
      />
    </div>
  );
}
