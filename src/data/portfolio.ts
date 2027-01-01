export type ProjectCategory = "All" | "Web Apps" | "AI & Automation" | "UI/UX";

export interface ProjectItem {
  id: string;
  title: string;
  tagline: string;
  category: Exclude<ProjectCategory, "All">;
  year: string;
  metric: string;
  problem: string;
  solution: string;
  impact: string;
  highlights: string[];
  stack: string[];
  liveUrl: string;
  githubUrl: string;
  featured?: boolean;
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  location: string;
  summary: string;
  achievements: string[];
  stack: string[];
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface TestimonialItem {
  quote: string;
  author: string;
  role: string;
  company: string;
  linkedinUrl: string;
  projectTag: string;
}

export interface FallbackRepo {
  name: string;
  description: string;
  language: string;
  stars: number;
  forks: number;
  url: string;
}

export const portfolioData = {
  profile: {
    name: "Al-Amin",
    handle: "@alamin4410",
    role: "Full-Stack Developer & Design Engineer",
    location: "Dhaka, Bangladesh",
    timezone: "Asia/Dhaka",
    availability: "Available for freelance & select projects",
    headlinePrefix: "I design and engineer",
    headlineHighlight: "high-converting web products",
    headlineSuffix: "that feel effortless to use.",
    shortBio:
      "I partner with founders, agencies, and product teams to turn complex ideas into fast, accessible, and visually refined web applications—combining clean engineering with thoughtful motion.",
    detailedBio: [
      "Over the past 4+ years, I have shipped production web apps, SaaS dashboards, e-commerce experiences, and AI-powered automation tools for clients worldwide.",
      "My workflow bridges UI/UX craft and full-stack architecture: from designing responsive component systems in Figma & Tailwind CSS to building type-safe APIs with Next.js, TypeScript, and modern databases.",
      "Clients hire me when they want one reliable person who sweats the micro-interactions, cares about Core Web Vitals, and communicates clearly from kickoff to launch.",
    ],
    email: "alamin.asdi4410@gmail.com",
    // Set to "/images/profile-portrait.png" after placing your cutout/portrait photo in public/images/
    portraitUrl: "",
    githubUsername: "alamin4410",
    whatsappUrl: "https://wa.me/8801613295859",
    whatsappDisplay: "+8801613295859",
  },

  socials: [
    {
      id: "github",
      label: "GitHub",
      handle: "github.com/alamin4410",
      url: "https://github.com/alamin4410",
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      handle: "linkedin.com/in/alaminru611",
      url: "https://www.linkedin.com/in/alaminru611/",
    },
    {
      id: "facebook",
      label: "Facebook",
      handle: "facebook.com/alamin01613295859",
      url: "https://www.facebook.com/alamin01613295859/",
    },
    {
      id: "x",
      label: "X (Twitter)",
      handle: "x.com/alaminru611",
      url: "https://x.com/alaminru611",
    },
    {
      id: "whatsapp",
      label: "WhatsApp",
      handle: "+8801613295859",
      url: "https://wa.me/8801613295859",
    },
    {
      id: "telegram",
      label: "Telegram",
      handle: "+8801613295859",
      url: "https://t.me/+8801613295859",
    },
    {
      id: "tiktok",
      label: "TikTok",
      handle: "tiktok.com/@uiv5xjfn",
      url: "https://www.tiktok.com/@uiv5xjfn",
    },
    {
      id: "bluesky",
      label: "Bluesky",
      handle: "@alaminasdi4410.bsky.social",
      url: "https://bsky.app/profile/alaminasdi4410.bsky.social",
    },
    {
      id: "mastodon",
      label: "Mastodon",
      handle: "@alaminasdi4410@mastodon.social",
      url: "https://mastodon.social/@alaminasdi4410",
    },
  ],

  metrics: [
    { label: "Projects Shipped", value: "25+" },
    { label: "Client Satisfaction", value: "100%" },
    { label: "Years Experience", value: "4+" },
    { label: "Lighthouse Perf", value: "99/100" },
  ],

  projects: [
    {
      id: "commerce-engine",
      title: "Roast & Craft — Headless Commerce",
      tagline: "High-speed local specialty storefront with real-time order tracking",
      category: "Web Apps",
      year: "2026",
      metric: "+38% Mobile Checkout",
      problem:
        "Local specialty stores struggled with slow, clunky templates that caused high mobile cart abandonment.",
      solution:
        "Engineered a Next.js + Cloudflare D1 storefront with instant cart drawers, optimistic updates, and sub-second page transitions.",
      impact:
        "Cut mobile checkout time in half and lifted completed mobile orders by 38% within the first month.",
      highlights: [
        "Edge-cached catalog with dynamic inventory sync",
        "Accessible keyboard-navigable cart & checkout drawer",
        "99/100 Lighthouse Performance & SEO score",
      ],
      stack: ["Next.js", "TypeScript", "Tailwind CSS", "Cloudflare D1", "Motion"],
      liveUrl: "https://example.com",
      githubUrl: "https://github.com/alamin4410",
      featured: true,
    },
    {
      id: "ai-workflow-studio",
      title: "PulseFlow — AI Support & Lead Triage",
      tagline: "Automated customer inquiry classifier and instant proposal drafter",
      category: "AI & Automation",
      year: "2026",
      metric: "12 hrs/wk Saved",
      problem:
        "Growing agencies were losing warm leads because manual inquiry sorting and proposal replies took over 24 hours.",
      solution:
        "Built an LLM-assisted triage pipeline that scores incoming leads, summarizes requirements, and drafts tailored responses in Slack & Gmail.",
      impact:
        "Reduced first-response time from 24 hours to under 10 minutes and saved 12+ hours per week per team.",
      highlights: [
        "Structured JSON extraction with strict schema validation",
        "Human-in-the-loop approval before sending any client reply",
        "Real-time analytics dashboard for lead conversion",
      ],
      stack: ["TypeScript", "Next.js", "AI SDK", "PostgreSQL", "Tailwind CSS"],
      liveUrl: "https://example.com",
      githubUrl: "https://github.com/alamin4410",
      featured: true,
    },
    {
      id: "design-system-kit",
      title: "Kinetix UI — Accessible Component Kit",
      tagline: "Minimalist React + Tailwind + Motion primitives for SaaS teams",
      category: "UI/UX",
      year: "2025",
      metric: "1.4k+ GitHub Stars",
      problem:
        "Product teams repeatedly rebuilt the same command palettes, drawers, and smooth-scroll sections with inconsistent accessibility.",
      solution:
        "Created a zero-bloat collection of 28 composable React primitives with built-in ARIA semantics, reduced-motion support, and spring physics.",
      impact:
        "Adopted by 15+ startup teams and starred over 1,400 times on GitHub.",
      highlights: [
        "Full keyboard navigation & focus-trap management",
        "Copy-paste friendly architecture with zero lock-in",
        "Sub-4KB gzipped core motion helpers",
      ],
      stack: ["React", "TypeScript", "Motion", "Tailwind CSS", "Radix Primitives"],
      liveUrl: "https://example.com",
      githubUrl: "https://github.com/alamin4410",
      featured: true,
    },
    {
      id: "saas-analytics-hub",
      title: "MetricLens — Founder Revenue Cockpit",
      tagline: "Unified Stripe, GitHub, and traffic telemetry in one clean view",
      category: "Web Apps",
      year: "2025",
      metric: "< 120ms Query Time",
      problem:
        "Indie founders had to juggle 5 separate tabs every morning to track MRR, churn, deployments, and user signups.",
      solution:
        "Designed a calm bento-grid telemetry dashboard with real-time webhooks, sparkline trends, and Cmd+K quick filtering.",
      impact:
        "Used daily by 400+ SaaS founders with sub-120ms cached API responses.",
      highlights: [
        "Custom SVG sparklines with zero heavy charting bloat",
        "Webhook ingestion with idempotent event processing",
        "Dark & Light editorial themes",
      ],
      stack: ["Next.js", "TypeScript", "Edge Cache", "Tailwind CSS"],
      liveUrl: "https://example.com",
      githubUrl: "https://github.com/alamin4410",
    },
  ] satisfies ProjectItem[],

  experience: [
    {
      role: "Senior Freelance Full-Stack & Design Engineer",
      company: "Independent Studio",
      period: "2024 — Present",
      location: "Remote (Global)",
      summary:
        "Building custom web applications, MVP launches, and high-converting marketing/portfolio sites for SaaS founders and agencies.",
      achievements: [
        "Delivered 15+ end-to-end client projects with 100% on-time milestone completion.",
        "Improved conversion rates by 25–40% through UX audits, speed optimization, and micro-interactions.",
      ],
      stack: ["Next.js", "TypeScript", "React", "Tailwind", "Node.js", "Motion"],
    },
    {
      role: "Frontend & UI Engineer",
      company: "TechCraft Labs",
      period: "2022 — 2024",
      location: "Dhaka / Remote",
      summary:
        "Led frontend architecture and design system implementation for multi-tenant B2B SaaS dashboards.",
      achievements: [
        "Reduced bundle size by 42% and standardized 30+ reusable UI components.",
        "Mentored junior engineers on TypeScript patterns, accessibility, and code reviews.",
      ],
      stack: ["React", "Next.js", "TypeScript", "GraphQL", "Figma"],
    },
  ] satisfies ExperienceItem[],

  skills: [
    {
      category: "Frontend & Motion",
      items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Motion", "Lenis"],
    },
    {
      category: "Backend & Data",
      items: ["Node.js", "SQLite / LibSQL", "PostgreSQL", "Cloudflare Workers / D1", "REST & GraphQL"],
    },
    {
      category: "AI & Automation",
      items: ["LLM Workflows", "Gemini API", "AI SDK", "Prompt Engineering", "Webhook Pipelines"],
    },
    {
      category: "Design & Craft",
      items: ["UI/UX Systems", "Figma", "Micro-interactions", "Accessibility (a11y)", "SEO"],
    },
  ] satisfies SkillGroup[],

  testimonials: [
    {
      quote:
        "Al-Amin has a rare combination of engineering speed and design taste. He took our rough wireframe and shipped a fast, polished product four days ahead of schedule.",
      author: "Sarah Jenkins",
      role: "Founder",
      company: "Northstar Digital",
      linkedinUrl: "https://www.linkedin.com/in/alaminru611/",
      projectTag: "Web App MVP",
    },
    {
      quote:
        "Communication was effortless from day one. Every micro-interaction felt intentional, and our mobile checkout conversion jumped immediately after launch.",
      author: "Tariq Rahman",
      role: "Product Lead",
      company: "Roast & Craft",
      linkedinUrl: "https://www.linkedin.com/in/alaminru611/",
      projectTag: "Headless Commerce",
    },
  ] satisfies TestimonialItem[],

  fallbackRepos: [
    {
      name: "kinetix-ui",
      description: "Minimalist accessible React + Motion primitives for modern web apps.",
      language: "TypeScript",
      stars: 1420,
      forks: 184,
      url: "https://github.com/alamin4410",
    },
    {
      name: "pulseflow-triage",
      description: "AI-powered client inquiry classifier and automated proposal drafter.",
      language: "TypeScript",
      stars: 318,
      forks: 42,
      url: "https://github.com/alamin4410",
    },
    {
      name: "edge-commerce-starter",
      description: "Sub-second headless storefront built on Next.js App Router & D1.",
      language: "TypeScript",
      stars: 265,
      forks: 39,
      url: "https://github.com/alamin4410",
    },
    {
      name: "lenis-motion-recipes",
      description: "Clean scroll-triggered & cursor-spotlight patterns for React 19.",
      language: "CSS",
      stars: 192,
      forks: 27,
      url: "https://github.com/alamin4410",
    },
  ] satisfies FallbackRepo[],
};
