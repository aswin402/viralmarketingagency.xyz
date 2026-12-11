"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowUpRight, Search, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

export interface BlogListItem {
  slug: string;
  title: string;
  description: string;
  publishedAt: string;
  formattedDate: string;
  category: string;
  categorySlug: string;
  readingMinutes: number;
  tags: string[];
  authorName: string;
}

interface BlogExplorerProps {
  posts: BlogListItem[];
  categories: Array<{ name: string; slug: string; count: number }>;
  initialQuery?: string;
  initialCategory?: string;
}

export function BlogExplorer({
  posts,
  categories,
  initialQuery = "",
  initialCategory = "all",
}: BlogExplorerProps) {
  const [query, setQuery] = React.useState(initialQuery);
  const [activeCategory, setActiveCategory] = React.useState(initialCategory);

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((post) => {
      const matchesCat =
        activeCategory === "all" || post.categorySlug === activeCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        post.title.toLowerCase().includes(q) ||
        post.description.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q) ||
        post.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [posts, query, activeCategory]);

  return (
    <div className="flex flex-col gap-10">
      <div className="flex flex-col justify-between gap-4 border-y border-border py-5 lg:flex-row lg:items-center">
        <div
          role="tablist"
          aria-label="Filter articles by topic cluster"
          className="flex flex-wrap items-center gap-2"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeCategory === "all"}
            onClick={() => setActiveCategory("all")}
            className={cn(
              "rounded-lg px-3.5 py-1.5 text-sm transition-colors",
              activeCategory === "all"
                ? "bg-obsidian font-medium text-obsidian-foreground"
                : "bg-stone/70 text-muted-foreground hover:text-foreground"
            )}
          >
            All ({posts.length})
          </button>
          {categories.map((cat) => {
            const active = activeCategory === cat.slug;
            return (
              <button
                key={cat.slug}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveCategory(cat.slug)}
                className={cn(
                  "rounded-lg px-3.5 py-1.5 text-sm transition-colors",
                  active
                    ? "bg-obsidian font-medium text-obsidian-foreground"
                    : "bg-stone/70 text-muted-foreground hover:text-foreground"
                )}
              >
                {cat.name} ({cat.count})
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:w-72">
          <Search
            className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <Input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search articles, topics..."
            aria-label="Search journal articles"
            className="h-9 rounded-lg bg-card pr-8 pl-9 text-sm"
          />
          {query ? (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search query"
              className="absolute top-1/2 right-2.5 -translate-y-1/2 text-muted-foreground hover:text-foreground"
            >
              <X className="size-3.5" />
            </button>
          ) : null}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-lg border border-border bg-card p-10 text-center">
          <p className="text-base font-medium text-foreground">
            No journal entries matched your filter.
          </p>
          <p className="mt-1 font-serif text-sm text-muted-foreground">
            Try clearing the search query or viewing all topic clusters.
          </p>
        </div>
      ) : (
        <div className="flex flex-col divide-y divide-border border-b border-border">
          {filtered.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group grid gap-4 py-8 transition-colors hover:bg-stone/35 sm:grid-cols-12 sm:items-baseline sm:px-3"
            >
              <div className="flex flex-col gap-1 text-xs text-muted-foreground sm:col-span-3">
                <span className="font-medium text-terracotta">{post.category}</span>
                <span>{post.formattedDate}</span>
                <span>{post.readingMinutes} min read</span>
              </div>
              <div className="flex flex-col gap-2 sm:col-span-8">
                <h2 className="text-xl font-semibold tracking-tight text-foreground transition-colors group-hover:text-terracotta sm:text-2xl">
                  {post.title}
                </h2>
                <p className="font-serif text-base leading-relaxed text-muted-foreground">
                  {post.description}
                </p>
                <p className="pt-1 text-xs text-muted-foreground">
                  By {post.authorName}
                </p>
              </div>
              <div className="hidden justify-end sm:col-span-1 sm:flex">
                <ArrowUpRight className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-terracotta" />
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
