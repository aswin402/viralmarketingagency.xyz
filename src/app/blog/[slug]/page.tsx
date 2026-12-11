import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import {
  categoryToSlug,
  formatDate,
  getAllBlogPosts,
  getBlogPostBySlug,
} from "@/lib/content";
import {
  buildBlogPostingSchema,
  buildBreadcrumbSchema,
} from "@/lib/schema";
import { JsonLd } from "@/components/seo/json-ld";
import {
  ParallaxFrame,
  ReadingProgressBar,
} from "@/components/motion/primitives";
import { FaqSection } from "@/components/sections/faq-section";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

export function generateStaticParams() {
  return getAllBlogPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) return { title: "Article Not Found" };

  return {
    title: post.title,
    description: post.description,
    authors: [{ name: post.author.name }],
    keywords: post.tags,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.description,
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
      authors: [post.author.name],
      section: post.category,
      images: [{ url: post.coverImage, alt: post.coverAlt }],
    },
  };
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) notFound();

  const related = getAllBlogPosts()
    .filter((p) => p.slug !== post.slug)
    .sort((a, b) => (a.category === post.category ? -1 : b.category === post.category ? 1 : 0))
    .slice(0, 3);

  return (
    <article className="flex flex-col">
      <ReadingProgressBar />
      <JsonLd data={buildBlogPostingSchema(post)} />
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", href: "/" },
          { name: "Journal", href: "/blog" },
          { name: post.category, href: `/blog/category/${categoryToSlug(post.category)}` },
          { name: post.title, href: `/blog/${post.slug}` },
        ])}
      />

      {/* Anthropic-style Editorial Article Header */}
      <header className="mx-auto w-full max-w-[1160px] px-6 pt-14 pb-10 md:px-12 md:pt-20">
        <div className="mb-8 flex items-center justify-between gap-4">
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="size-4" />
            Journal
          </Link>
          <Link
            href={`/blog/category/${categoryToSlug(post.category)}`}
            className="text-xs font-medium text-terracotta underline-offset-4 hover:underline"
          >
            {post.category}
          </Link>
        </div>

        <h1 className="type-page-title max-w-4xl text-foreground">
          {post.title}
        </h1>

        <p className="mt-6 max-w-3xl font-serif text-xl leading-relaxed text-muted-foreground">
          {post.description}
        </p>

        <Separator className="my-8" />

        <div className="flex flex-wrap items-center justify-between gap-4 text-xs text-muted-foreground">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span className="font-medium text-foreground">{post.author.name}</span>
            <span>{post.author.role}</span>
          </div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 tabular-nums">
            <span>Published {formatDate(post.publishedAt)}</span>
            <span>·</span>
            <span>Updated {formatDate(post.updatedAt)}</span>
            <span>·</span>
            <span>{post.readingMinutes} min read</span>
          </div>
        </div>
      </header>

      {/* Feature Editorial Parallax Visual */}
      <div className="mx-auto w-full max-w-[1160px] px-6 pb-12 md:px-12">
        <ParallaxFrame
          src={post.coverImage}
          alt={post.coverAlt}
          aspectClassName="aspect-[16/8]"
          priority
          intensity={5}
          sizes="(max-width: 1160px) 100vw, 1100px"
        />
      </div>

      {/* Narrow Reading Measure + Sticky Table of Contents */}
      <div className="mx-auto grid w-full max-w-[1160px] gap-12 px-6 pb-20 md:px-12 lg:grid-cols-12">
        <aside className="order-2 lg:order-1 lg:col-span-3">
          <div className="sticky top-24 flex flex-col gap-6">
            {post.headings.length > 0 ? (
              <nav aria-label="Table of contents" className="flex flex-col gap-3">
                <p className="text-xs font-semibold text-foreground">On this page</p>
                <ul className="flex flex-col gap-2 border-l border-border pl-3.5 text-xs">
                  {post.headings.map((heading) => (
                    <li
                      key={heading.id}
                      className={heading.level === 3 ? "pl-3" : undefined}
                    >
                      <a
                        href={`#${heading.id}`}
                        className="text-muted-foreground transition-colors hover:text-terracotta"
                      >
                        {heading.text}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            ) : null}

            <div className="flex flex-wrap gap-1.5 border-t border-border pt-5">
              {post.tags.map((tag) => (
                <Badge
                  key={tag}
                  variant="secondary"
                  className="rounded-md bg-stone font-normal text-foreground"
                >
                  {tag}
                </Badge>
              ))}
            </div>
          </div>
        </aside>

        <div className="order-1 lg:order-2 lg:col-span-8 lg:col-start-5">
          {/* GEO Summary / Key Takeaways Callout */}
          <div className="mb-10 rounded-lg border border-border bg-card p-6 sm:p-7">
            <p className="text-xs font-semibold text-terracotta">Executive Summary</p>
            <p className="mt-2 font-serif text-[17px] leading-[1.6] text-foreground">
              {post.tldr}
            </p>
            {post.keyTakeaways.length > 0 ? (
              <ul className="mt-5 flex flex-col gap-2 border-t border-border pt-4 text-sm text-muted-foreground">
                {post.keyTakeaways.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <span
                      className="mt-2 size-1.5 shrink-0 rounded-full bg-terracotta"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>

          {/* Long-Form Serif Editorial Body */}
          <div
            className="editorial-prose max-w-[680px]"
            dangerouslySetInnerHTML={{ __html: post.html }}
          />

          {/* Author E-E-A-T Box */}
          <div className="mt-14 rounded-lg border border-border bg-stone/50 p-6">
            <p className="text-xs font-medium text-terracotta">Author</p>
            <p className="mt-1 text-lg font-semibold text-foreground">
              {post.author.name}
            </p>
            <p className="text-xs text-muted-foreground">{post.author.role}</p>
            <p className="mt-3 font-serif text-sm leading-relaxed text-muted-foreground">
              {post.author.bio}
            </p>
            <p className="mt-2 text-xs text-foreground">{post.author.credentials}</p>
          </div>
        </div>
      </div>

      {/* Article FAQ Section with synchronized FAQPage Schema */}
      {post.faqs.length > 0 ? (
        <FaqSection
          heading="Questions answered in this report"
          faqs={post.faqs}
        />
      ) : null}

      {/* Related Reading */}
      <section className="border-t border-border bg-stone/40 py-16">
        <div className="mx-auto max-w-[1160px] px-6 md:px-12">
          <div className="mb-8 flex items-baseline justify-between">
            <h2 className="text-2xl font-semibold tracking-tight text-foreground">
              Further reading
            </h2>
            <Link
              href="/blog"
              className="text-sm text-muted-foreground underline decoration-border underline-offset-4 hover:text-foreground hover:decoration-terracotta"
            >
              All articles
            </Link>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={`/blog/${item.slug}`}
                className="group flex flex-col justify-between gap-4 rounded-lg border border-border bg-card p-6 transition-colors hover:border-foreground/40"
              >
                <div className="flex flex-col gap-2">
                  <span className="text-xs font-medium text-terracotta">
                    {item.category}
                  </span>
                  <h3 className="text-lg font-semibold leading-snug text-foreground group-hover:text-terracotta">
                    {item.title}
                  </h3>
                  <p className="font-serif text-sm text-muted-foreground">
                    {item.description}
                  </p>
                </div>
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span>{item.readingMinutes} min read</span>
                  <ArrowUpRight className="size-4 group-hover:text-terracotta" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </article>
  );
}
