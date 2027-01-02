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
  topics?: string[];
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
      id: "shuddho-bazar",
      title: "Shuddho Bazar — Organic E-Commerce & CMS",
      tagline: "100% admin-controlled Bangladeshi organic food marketplace on Cloudflare Workers & D1",
      category: "Web Apps",
      year: "2026",
      metric: "100% Admin CMS",
      problem:
        "Local organic food brands needed a fast, zero-maintenance storefront where non-technical admins can manage products, orders, and content without developer intervention.",
      solution:
        "Engineered a full-stack React + TypeScript + Tailwind CSS commerce platform backed by Cloudflare Workers, D1 SQL, and an integrated Admin CMS.",
      impact:
        "Delivered sub-second edge page loads and complete 100% admin control over catalog, inventory, and customer orders.",
      highlights: [
        "100% admin-controlled product, order & CMS dashboard",
        "Edge-native API powered by Cloudflare Workers & D1",
        "Mobile-first responsive shopping & checkout experience",
      ],
      stack: ["React", "TypeScript", "Tailwind CSS", "Cloudflare Workers", "Cloudflare D1"],
      liveUrl: "https://shuddho-bazar.livebd.workers.dev",
      githubUrl: "https://github.com/alamin4410/shuddho-bazar",
      featured: true,
    },
    {
      id: "ai-portfolio-engine",
      title: "Al-Amin Studio — 3D WebGL & AI Automation Hub",
      tagline: "Interactive AI workflow sandbox, Three.js WebGL hero, GSAP ScrollTrigger & D1-backed platform",
      category: "AI & Automation",
      year: "2027",
      metric: "3D WebGL + Edge AI",
      problem:
        "Standard static developer portfolios fail to demonstrate real-time AI workflow engineering, smooth section transitions, and interactive motion craft.",
      solution:
        "Built a Next.js 16 + Cloudflare Workers portfolio featuring a Three.js 3D node constellation, GSAP ScrollTrigger choreography, Focus Blur Dissolve transitions, and a live AI Automation Sandbox.",
      impact:
        "Showcases interactive workflow execution telemetry, Editorial Botanical UX, and D1-backed client inquiry capture at 60fps.",
      highlights: [
        "Interactive Live AI Workflow Sandbox with real-time telemetry",
        "Three.js WebGL backdrop + GSAP ScrollTrigger + Focus Blur Dissolve",
        "Editorial Botanical UI with D1 persistence & AI Assistant",
      ],
      stack: ["Next.js 16", "TypeScript", "Three.js", "GSAP", "Cloudflare D1"],
      liveUrl: "https://portfolio-website.livebd.workers.dev",
      githubUrl: "https://github.com/alamin4410/portfolio-website",
      featured: true,
    },
    {
      id: "local-coffee-shop",
      title: "Artisan Coffee & Bakery — Full-Stack Storefront",
      tagline: "Responsive 5-page cafe & bakery web app with Cloudflare Workers + D1, reviews & admin panel",
      category: "Web Apps",
      year: "2026",
      metric: "5-Page + D1 Admin",
      problem:
        "Local cafes and bakeries often rely on static brochures with no live menu management, customer review moderation, or admin controls.",
      solution:
        "Developed a responsive 5-page web application with a Cloudflare Workers + D1 backend supporting customer reviews and a full admin dashboard.",
      impact:
        "Enabled instant menu updates, verified customer reviews, and fast mobile browsing across all devices.",
      highlights: [
        "5-page responsive hospitality layout (Home, Menu, Story, Reviews, Contact)",
        "Cloudflare Workers + D1 database for live customer reviews",
        "Dedicated admin dashboard for content and review management",
      ],
      stack: ["JavaScript", "HTML5", "CSS3", "Cloudflare Workers", "Cloudflare D1"],
      liveUrl: "https://github.com/alamin4410/local-coffee-shop",
      githubUrl: "https://github.com/alamin4410/local-coffee-shop",
      featured: true,
    },
    {
      id: "bangladesh-organic-store",
      title: "Bangladesh Organic Store — Edge KV Commerce",
      tagline: "Enterprise-grade edge storefront powered by Cloudflare Workers & globally distributed KV storage",
      category: "UI/UX",
      year: "2026",
      metric: "Cloudflare KV Edge",
      problem:
        "Traditional centralized storefronts suffer from high latency and slow catalog reads during traffic spikes.",
      solution:
        "Architected an edge-first e-commerce storefront leveraging Cloudflare Workers and Workers KV for ultra-low-latency product delivery.",
      impact:
        "Achieved near-instant global read performance with clean, accessible UI patterns tailored for Bangladeshi shoppers.",
      highlights: [
        "Globally distributed Cloudflare Workers KV catalog storage",
        "Clean editorial UI/UX optimized for high mobile readability",
        "Zero cold-start edge routing architecture",
      ],
      stack: ["Cloudflare Workers", "Workers KV", "HTML5", "Tailwind CSS"],
      liveUrl: "https://github.com/alamin4410/Bangladesh-Organic-Store",
      githubUrl: "https://github.com/alamin4410/Bangladesh-Organic-Store",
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
      name: "portfolio-website",
      description:
        "3D WebGL & AI Automation portfolio built with Next.js 16, Three.js, GSAP, and Cloudflare D1.",
      language: "TypeScript",
      topics: ["Next.js 16", "React 19", "Three.js", "GSAP", "Cloudflare D1"],
      stars: 0,
      forks: 0,
      url: "https://github.com/alamin4410/portfolio-website",
    },
    {
      name: "shuddho-bazar",
      description:
        "Full-stack Bangladeshi Organic Food E-Commerce & 100% Admin-Controlled CMS Platform on Cloudflare Workers & D1.",
      language: "TypeScript",
      topics: ["React", "TypeScript", "Tailwind CSS", "Workers", "D1 SQL"],
      stars: 0,
      forks: 0,
      url: "https://github.com/alamin4410/shuddho-bazar",
    },
    {
      name: "local-coffee-shop",
      description:
        "Responsive 5-page website for Local Coffee Shop & Bakery with Cloudflare Workers + D1 backend, customer reviews, and admin dashboard.",
      language: "JavaScript",
      topics: ["JavaScript", "HTML5", "CSS3", "Workers", "D1 Admin"],
      stars: 0,
      forks: 0,
      url: "https://github.com/alamin4410/local-coffee-shop",
    },
    {
      name: "Bangladesh-Organic-Store",
      description:
        "Enterprise-grade organic e-commerce storefront powered by Cloudflare Workers and Workers KV.",
      language: "HTML",
      topics: ["Cloudflare Workers", "Workers KV", "HTML5", "Tailwind CSS"],
      stars: 0,
      forks: 0,
      url: "https://github.com/alamin4410/Bangladesh-Organic-Store",
    },
    {
      name: "My-Page-Bot-Policy",
      description: "Automation & messaging compliance policy documentation.",
      language: "HTML",
      topics: ["HTML5", "Automation Policy", "Docs"],
      stars: 0,
      forks: 0,
      url: "https://github.com/alamin4410/My-Page-Bot-Policy",
    },
  ] satisfies FallbackRepo[],
};
