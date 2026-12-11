import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import {
  formatDate,
  getBlogCategories,
  getBlogPostsByCategorySlug,
} from "@/lib/content";
import { buildBreadcrumbSchema } from "@/lib/schema";
import { JsonLd } from "@/components/seo/json-ld";

export function generateStaticParams() {
  return getBlogCategories().map((cat) => ({ category: cat.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category } = await params;
  const result = getBlogPostsByCategorySlug(category);
  if (!result) return { title: "Topic Not Found" };

  return {
    title: `${result.categoryName} Articles & Field Notes`,
    description: `Read all Viral Marketing Agency research reports and guides on ${result.categoryName}.`,
    alternates: { canonical: `/blog/category/${category}` },
  };
}

export default async function BlogCategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  const result = getBlogPostsByCategorySlug(category);
  if (!result) notFound();

  return (
    <div className="mx-auto flex w-full max-w-[1360px] flex-col gap-12 px-6 py-16 md:px-12 md:py-24 lg:px-16">
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", href: "/" },
          { name: "Journal", href: "/blog" },
          { name: result.categoryName, href: `/blog/category/${category}` },
        ])}
      />

      <div className="flex flex-col gap-4">
        <Link
          href="/blog"
          className="inline-flex w-fit items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="size-4" />
          Back to all journal entries
        </Link>
        <p className="text-xs font-medium text-terracotta">
          Topic Cluster · {result.posts.length} Published Reports
        </p>
        <h1 className="type-page-title text-foreground">{result.categoryName}</h1>
      </div>

      <div className="flex flex-col divide-y divide-border border-y border-border">
        {result.posts.map((post) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            className="group grid gap-4 py-8 transition-colors hover:bg-stone/35 sm:grid-cols-12 sm:items-baseline sm:px-3"
          >
            <div className="flex flex-col gap-1 text-xs text-muted-foreground sm:col-span-3">
              <span>{formatDate(post.publishedAt)}</span>
              <span>{post.readingMinutes} min read</span>
            </div>
            <div className="flex flex-col gap-2 sm:col-span-8">
              <h2 className="text-xl font-semibold tracking-tight text-foreground group-hover:text-terracotta sm:text-2xl">
                {post.title}
              </h2>
              <p className="font-serif text-base leading-relaxed text-muted-foreground">
                {post.description}
              </p>
            </div>
            <div className="hidden justify-end sm:col-span-1 sm:flex">
              <ArrowUpRight className="size-4 text-muted-foreground group-hover:text-terracotta" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
