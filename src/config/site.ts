export interface NavItem {
  label: string;
  href: string;
  description?: string;
}

export interface FooterColumn {
  title: string;
  links: NavItem[];
}

export const siteConfig = {
  name: "Viral Marketing Agency",
  shortName: "VMA",
  domain: "viralmarketingagency.xyz",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://viralmarketingagency.xyz",
  tagline: "Measured viral distribution for modern consumer and software brands.",
  description:
    "Viral Marketing Agency engineers short-form video systems, micro-creator seeding cascades, and paid amplification loops that turn organic attention into predictable customer acquisition.",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "hello@viralmarketingagency.xyz",
  researchEmail: "research@viralmarketingagency.xyz",
  foundedYear: 2023,
  locations: ["New York", "London", "Distributed"],
  social: {
    x: "https://x.com/viralagencyxyz",
    linkedin: "https://www.linkedin.com/company/viralmarketingagency-xyz",
    youtube: "https://www.youtube.com/@viralmarketingagencyxyz",
  },
  navigation: [
    { label: "Services", href: "/services" },
    { label: "Work", href: "/work" },
    { label: "Methodology", href: "/methodology" },
    { label: "Journal", href: "/blog" },
    { label: "Tools", href: "/tools" },
    { label: "About", href: "/about" },
  ] satisfies NavItem[],
  primaryCta: {
    label: "Request Audit",
    href: "/contact",
  },
  footerColumns: [
    {
      title: "Capabilities",
      links: [
        { label: "Short-Form Video Production", href: "/services/short-form-video" },
        { label: "Creator Seeding Cascades", href: "/services/creator-seeding" },
        { label: "Viral Loops & Spark Ads", href: "/services/viral-growth-loops" },
        { label: "Social Search & GEO", href: "/services/social-search-seo" },
        { label: "Cultural Launch Stunts", href: "/services/cultural-launch-campaigns" },
      ],
    },
    {
      title: "Industries",
      links: [
        { label: "AI & B2B SaaS", href: "/industries/ai-and-saas" },
        { label: "DTC & E-Commerce", href: "/industries/ecommerce-and-dtc" },
        { label: "Consumer Mobile Apps", href: "/industries/consumer-apps" },
        { label: "All Verticals", href: "/industries" },
      ],
    },
    {
      title: "Publication & Lab",
      links: [
        { label: "Editorial Journal", href: "/blog" },
        { label: "Distribution Methodology", href: "/methodology" },
        { label: "K-Factor & ROI Calculators", href: "/tools" },
        { label: "Case Dossiers", href: "/work" },
        { label: "RSS Feed", href: "/feed.xml" },
        { label: "AI Index (llms.txt)", href: "/llms.txt" },
      ],
    },
    {
      title: "Practice",
      links: [
        { label: "About the Practice", href: "/about" },
        { label: "Request Growth Audit", href: "/contact" },
        { label: "Privacy Policy", href: "/privacy" },
        { label: "Terms of Service", href: "/terms" },
      ],
    },
  ] satisfies FooterColumn[],
  home: {
    heroHeadline: "Virality treated as an engineering discipline.",
    heroLead:
      "Most agencies chase isolated lucky clips. We design repeatable distribution systems across short-form video, micro-creator seeding, and whitelisted paid amplification so organic reach compounds into durable revenue.",
    heroSecondaryAction: {
      label: "Read the methodology",
      href: "/methodology",
    },
    featuredDossier: {
      category: "Distribution Research · 2026 Edition",
      title: "Why one in ten seeded videos drives eighty percent of campaign reach.",
      summary:
        "Across 2,400+ short-form clips analyzed over twelve months, single-hero studio spots underperformed high-velocity creator portfolios on both watch-time completion and downstream acquisition cost.",
      ctaLabel: "Read the flagship field report",
      ctaHref: "/blog/engineering-virality-distribution-playbook",
      image: "/images/featured-dark-studio.jpg",
      imageAlt: "Minimalist studio worktable with cinema prime lens, linen notebook, and terracotta vessel in directional daylight",
      metrics: [
        { value: "15–30s", label: "Peak engagement retention window across short-form feeds" },
        { value: "30–50%", label: "Observed CPA reduction when whitelisting organic creator hits" },
        { value: "20–30", label: "Monthly asset variants required to beat single-post variance" },
      ],
    },
    thesisSection: {
      heading: "Calm rigor in a loud category",
      body: "Attention markets punish guesswork and reward volume paired with sharp editing. Instead of relying on paid media inflation or celebrity endorsements with unpredictable recall, we run structured two-week distribution sprints: test narrative hooks natively, seed cohorts of fifty to three hundred creators simultaneously, and put paid spend exclusively behind clips the algorithm has already validated.",
      image: "/images/hero-editorial-wave.jpg",
      imageAlt: "Editorial risograph illustration of concentric charcoal propagation waves intersected by a terracotta signal arc",
    },
    homeFaqs: [
      {
        question: "What makes a viral marketing agency different from a traditional social media agency?",
        answer:
          "A traditional social agency focuses on publishing calendars and brand consistency on owned channels. A viral marketing agency focuses on algorithmic distribution beyond your existing followers—using hook testing, high-volume creator seeding, share mechanics, and whitelisted paid amplification to acquire net-new audiences at lower CPMs.",
      },
      {
        question: "Can virality actually be engineered, or is it mostly luck?",
        answer:
          "Individual posts always carry variance, which is why single-video campaigns fail. What can be engineered is portfolio math: shipping 20 to 40 native creative variants per month across tested hooks and creator cohorts so outlier breakout clips occur predictably every quarter.",
      },
      {
        question: "How long does it take to see measurable traction from creator seeding and short-form video?",
        answer:
          "Initial hook retention data and first creator posts land within 14 to 21 days. Meaningful search lift, repeat viral outliers, and whitelisted Spark or Partnership Ad CPA reductions typically compound between days 45 and 90.",
      },
      {
        question: "How does organic viral content connect to SEO and AI search visibility?",
        answer:
          "Spikes in short-form brand mentions directly drive branded search volume on Google, TikTok, and YouTube. Pairing those cultural spikes with structured editorial articles, benchmark tables, and schema markup converts fleeting social views into permanent search and AI-citation authority.",
      },
    ],
  },
} as const;

export type SiteConfig = typeof siteConfig;
