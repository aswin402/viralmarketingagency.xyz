import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { marked, Renderer } from "marked";

const CONTENT_ROOT = path.join(process.cwd(), "content");

export interface AuthorProfile {
  id: string;
  name: string;
  role: string;
  bio: string;
  credentials: string;
  sameAs: string[];
}

export interface FaqEntry {
  question: string;
  answer: string;
}

export interface TocHeading {
  id: string;
  text: string;
  level: 2 | 3;
}

export interface BlogPostFrontmatter {
  title: string;
  description: string;
  publishedAt: string;
  updatedAt: string;
  authorId: string;
  category: string;
  tags: string[];
  featured?: boolean;
  coverImage: string;
  coverAlt: string;
  tldr: string;
  keyTakeaways: string[];
  faqs: FaqEntry[];
}

export interface BlogPost extends BlogPostFrontmatter {
  slug: string;
  readingMinutes: number;
  wordCount: number;
  content: string;
  html: string;
  headings: TocHeading[];
  author: AuthorProfile;
}

export interface ServiceFrontmatter {
  title: string;
  shortTitle: string;
  description: string;
  tagline: string;
  order: number;
  deliverables: string[];
  timeline: string;
  idealFor: string;
  primaryMetric: string;
  primaryMetricLabel: string;
  coverImage: string;
  coverAlt: string;
  faqs: FaqEntry[];
}

export interface ServiceEntry extends ServiceFrontmatter {
  slug: string;
  content: string;
  html: string;
}

export interface CaseStudyFrontmatter {
  title: string;
  clientLabel: string;
  industry: string;
  serviceSlugs: string[];
  publishedAt: string;
  featured?: boolean;
  summary: string;
  headlineMetric: string;
  headlineMetricLabel: string;
  secondaryMetrics: Array<{ value: string; label: string }>;
  duration: string;
  coverImage: string;
  coverAlt: string;
  methodologyNote: string;
}

export interface CaseStudy extends CaseStudyFrontmatter {
  slug: string;
  content: string;
  html: string;
  readingMinutes: number;
}

export interface IndustryFrontmatter {
  title: string;
  shortTitle: string;
  description: string;
  order: number;
  audience: string;
  coreChallenges: string[];
  recommendedServices: string[];
  benchmarkHighlight: string;
  coverImage: string;
  coverAlt: string;
  faqs: FaqEntry[];
}

export interface IndustryEntry extends IndustryFrontmatter {
  slug: string;
  content: string;
  html: string;
}

export interface BenchmarksData {
  updatedAt: string;
  sourceNote: string;
  platformBenchmarks: Array<{
    platform: string;
    avgEngagementRate: string;
    optimalDuration: string;
    primaryStrength: string;
    paidBridge: string;
  }>;
  methodologyPhases: Array<{
    phase: string;
    title: string;
    summary: string;
    deliverable: string;
  }>;
  engagementModels: Array<{
    name: string;
    cadence: string;
    investment: string;
    bestFor: string;
    includes: string[];
  }>;
  calculatorDefaults: {
    kFactor: {
      initialUsers: number;
      invitesPerUser: number;
      conversionRate: number;
      cycleDays: number;
    };
    seeding: {
      creatorsSeeded: number;
      avgFollowers: number;
      unitCost: number;
      postingRate: number;
      benchmarkCpm: number;
      avgOrderValue: number;
    };
  };
}

function slugifyHeading(value: string): string {
  return value
    .toLowerCase()
    .replace(/<[^>]+>/g, "")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

function decodeEntities(value: string): string {
  return value
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&#x27;/g, "'")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");
}

function renderMarkdown(markdown: string): { html: string; headings: TocHeading[] } {
  const headings: TocHeading[] = [];
  const renderer = new Renderer();

  renderer.heading = ({ tokens, depth }) => {
    const text = renderer.parser.parseInline(tokens);
    const plain = decodeEntities(text.replace(/<[^>]+>/g, "").trim());
    const id = slugifyHeading(plain);
    if (depth === 2 || depth === 3) {
      headings.push({ id, text: plain, level: depth });
    }
    return `<h${depth} id="${id}">${text}</h${depth}>\n`;
  };

  const html = marked.parse(markdown, {
    renderer,
    gfm: true,
    breaks: false,
  }) as string;

  return { html, headings };
}

function estimateReadingMinutes(text: string): { words: number; minutes: number } {
  const words = text
    .replace(/[#>*`_\-\[\]\(\)|]/g, " ")
    .split(/\s+/)
    .filter(Boolean).length;
  return {
    words,
    minutes: Math.max(1, Math.ceil(words / 225)),
  };
}

function listMarkdownFiles(folder: string): string[] {
  const dir = path.join(CONTENT_ROOT, folder);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((file) => file.endsWith(".md"))
    .sort();
}

export function getAuthors(): AuthorProfile[] {
  const raw = fs.readFileSync(path.join(CONTENT_ROOT, "authors.json"), "utf-8");
  return JSON.parse(raw) as AuthorProfile[];
}

export function getAuthorById(id: string): AuthorProfile {
  const authors = getAuthors();
  return authors.find((a) => a.id === id) ?? authors[0];
}

export function getBenchmarks(): BenchmarksData {
  const raw = fs.readFileSync(path.join(CONTENT_ROOT, "benchmarks.json"), "utf-8");
  return JSON.parse(raw) as BenchmarksData;
}

export function getAllBlogPosts(): BlogPost[] {
  const files = listMarkdownFiles("blog");
  const posts = files.map((file) => {
    const slug = file.replace(/\.md$/, "");
    const raw = fs.readFileSync(path.join(CONTENT_ROOT, "blog", file), "utf-8");
    const { data, content } = matter(raw);
    const fm = data as BlogPostFrontmatter;
    const { html, headings } = renderMarkdown(content);
    const { words, minutes } = estimateReadingMinutes(content);

    return {
      ...fm,
      slug,
      content,
      html,
      headings,
      wordCount: words,
      readingMinutes: minutes,
      author: getAuthorById(fm.authorId),
    };
  });

  return posts.sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );
}

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return getAllBlogPosts().find((post) => post.slug === slug);
}

export function getBlogCategories(): Array<{ name: string; slug: string; count: number }> {
  const posts = getAllBlogPosts();
  const map = new Map<string, number>();
  for (const post of posts) {
    map.set(post.category, (map.get(post.category) ?? 0) + 1);
  }
  return Array.from(map.entries())
    .map(([name, count]) => ({
      name,
      slug: slugifyHeading(name),
      count,
    }))
    .sort((a, b) => b.count - a.count);
}

export function getBlogPostsByCategorySlug(categorySlug: string): {
  categoryName: string;
  posts: BlogPost[];
} | null {
  const categories = getBlogCategories();
  const matched = categories.find((c) => c.slug === categorySlug);
  if (!matched) return null;
  const posts = getAllBlogPosts().filter(
    (p) => slugifyHeading(p.category) === categorySlug
  );
  return { categoryName: matched.name, posts };
}

export function getAllServices(): ServiceEntry[] {
  const files = listMarkdownFiles("services");
  const services = files.map((file) => {
    const slug = file.replace(/\.md$/, "");
    const raw = fs.readFileSync(path.join(CONTENT_ROOT, "services", file), "utf-8");
    const { data, content } = matter(raw);
    const fm = data as ServiceFrontmatter;
    const { html } = renderMarkdown(content);

    return {
      ...fm,
      slug,
      content,
      html,
    };
  });

  return services.sort((a, b) => a.order - b.order);
}

export function getServiceBySlug(slug: string): ServiceEntry | undefined {
  return getAllServices().find((service) => service.slug === slug);
}

export function getAllCaseStudies(): CaseStudy[] {
  const files = listMarkdownFiles("work");
  const studies = files.map((file) => {
    const slug = file.replace(/\.md$/, "");
    const raw = fs.readFileSync(path.join(CONTENT_ROOT, "work", file), "utf-8");
    const { data, content } = matter(raw);
    const fm = data as CaseStudyFrontmatter;
    const { html } = renderMarkdown(content);
    const { minutes } = estimateReadingMinutes(content);

    return {
      ...fm,
      slug,
      content,
      html,
      readingMinutes: minutes,
    };
  });

  return studies.sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );
}

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  return getAllCaseStudies().find((study) => study.slug === slug);
}

export function getAllIndustries(): IndustryEntry[] {
  const files = listMarkdownFiles("industries");
  const items = files.map((file) => {
    const slug = file.replace(/\.md$/, "");
    const raw = fs.readFileSync(path.join(CONTENT_ROOT, "industries", file), "utf-8");
    const { data, content } = matter(raw);
    const fm = data as IndustryFrontmatter;
    const { html } = renderMarkdown(content);

    return {
      ...fm,
      slug,
      content,
      html,
    };
  });

  return items.sort((a, b) => a.order - b.order);
}

export function getIndustryBySlug(slug: string): IndustryEntry | undefined {
  return getAllIndustries().find((item) => item.slug === slug);
}

export function formatDate(isoDate: string): string {
  const date = new Date(isoDate);
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export function categoryToSlug(category: string): string {
  return slugifyHeading(category);
}
