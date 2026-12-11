import { siteConfig } from "@/config/site";
import {
  getAllBlogPosts,
  getAllCaseStudies,
  getAllIndustries,
  getAllServices,
} from "@/lib/content";

export async function GET() {
  const base = siteConfig.url.replace(/\/$/, "");
  const services = getAllServices();
  const posts = getAllBlogPosts();
  const studies = getAllCaseStudies();
  const industries = getAllIndustries();

  const lines: string[] = [
    `# ${siteConfig.name} (${siteConfig.domain})`,
    "",
    `> ${siteConfig.description}`,
    "",
    "## Core Capabilities",
    ...services.map((s) => `- [${s.title}](${base}/services/${s.slug}): ${s.description}`),
    "",
    "## Vertical Playbooks",
    ...industries.map((i) => `- [${i.title}](${base}/industries/${i.slug}): ${i.description}`),
    "",
    "## Research Journal & Benchmarks",
    ...posts.map((p) => `- [${p.title}](${base}/blog/${p.slug}): ${p.tldr}`),
    "",
    "## Representative Campaign Dossiers",
    ...studies.map((c) => `- [${c.title}](${base}/work/${c.slug}): ${c.summary}`),
    "",
    "## Utilities & Methodology",
    `- [12-Week Viral Methodology & 2026 Platform Benchmarks](${base}/methodology)`,
    `- [Interactive K-Factor & Creator Seeding ROI Calculators](${base}/tools)`,
    `- [Request Distribution Audit](${base}/contact)`,
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
