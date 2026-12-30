export type Lang = "en" | "bn";

export const uiCopy = {
  en: {
    nav: {
      about: "About",
      projects: "Projects",
      experience: "Experience",
      contact: "Contact",
      langLabel: "বাংলা",
    },
    hero: {
      availability: "Available for freelance & select projects",
      nameRole: "Al-Amin · Full-Stack Developer & Design Engineer",
      headlinePrefix: "I design and engineer",
      headlineHighlight: "high-converting web products",
      headlineSuffix: "that feel effortless to use.",
      shortBioBtn: "Short Bio",
      fullStoryBtn: "Full Story",
      shortBio:
        "I partner with founders, agencies, and product teams to turn complex ideas into fast, accessible, and visually refined web applications—combining clean engineering with thoughtful motion.",
      detailedBio: [
        "Over the past 4+ years, I have shipped production web apps, SaaS dashboards, e-commerce experiences, and AI-powered automation tools for clients worldwide.",
        "My workflow bridges UI/UX craft and full-stack architecture: from designing responsive component systems in Figma & Tailwind CSS to building type-safe APIs with Next.js, TypeScript, and modern databases.",
        "Clients hire me when they want one reliable person who sweats the micro-interactions, cares about Core Web Vitals, and communicates clearly from kickoff to launch.",
      ],
      hireMe: "Hire Me / Start a Project",
      copiedEmail: "Copied Email!",
      metrics: [
        { label: "Projects Shipped", value: "25+" },
        { label: "Client Satisfaction", value: "100%" },
        { label: "Years Experience", value: "4+" },
        { label: "Lighthouse Perf", value: "99/100" },
      ],
    },
    projects: {
      eyebrow: "Selected Work",
      heading: "Projects Built for Impact",
      categories: {
        All: "All",
        "Web Apps": "Web Apps",
        "AI & Automation": "AI & Automation",
        "UI/UX": "UI/UX",
      },
      problemLabel: "Problem:",
      impactLabel: "Impact:",
      caseStudy: "Case Study",
      live: "Live",
      drawerProblem: "The Problem",
      drawerSolution: "Engineering & Design Solution",
      drawerImpact: "Measurable Impact",
      drawerHighlights: "Key Highlights",
      drawerStack: "Tech Stack",
      viewLive: "View Live Project",
      sourceCode: "Source Code",
    },
    github: {
      live: "GitHub Pulse • Live",
      highlighted: "GitHub Pulse • Highlighted",
      heading: "Open-Source & Recent Repositories",
      viewProfile: "View GitHub Profile",
    },
    experience: {
      eyebrow: "Track Record",
      heading: "Experience",
      capEyebrow: "Capabilities",
      capHeading: "Core Stack",
      items: [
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
      ],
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
      ],
    },
    testimonials: {
      eyebrow: "Social Proof",
      heading: "What Clients Say",
      items: [
        {
          quote:
            "Al-Amin has a rare combination of engineering speed and design taste. He took our rough wireframe and shipped a fast, polished product four days ahead of schedule.",
          author: "Sarah Jenkins",
          role: "Founder",
          company: "Northstar Digital",
          projectTag: "Web App MVP",
        },
        {
          quote:
            "Communication was effortless from day one. Every micro-interaction felt intentional, and our mobile checkout conversion jumped immediately after launch.",
          author: "Tariq Rahman",
          role: "Product Lead",
          company: "Roast & Craft",
          projectTag: "Headless Commerce",
        },
      ],
    },
    contact: {
      eyebrow: "Let's Work Together",
      heading: "Have a project in mind?",
      subtitle:
        "Tell me a bit about what you're building. Inquiries are saved directly to my dashboard and I typically reply within a few hours.",
      directEmail: "Direct Email",
      copy: "Copy",
      copied: "Copied",
      whatsappTitle: "Chat on WhatsApp",
      connectElsewhere: "Connect Elsewhere",
      projectType: "Project Type",
      types: ["Web App / SaaS", "Portfolio / Landing", "AI & Automation", "UI/UX Redesign"],
      yourName: "Your Name",
      emailAddress: "Email Address",
      projectDetails: "Project Details",
      placeholderDetails: "Share your goals, timeline, or links...",
      sending: "Sending...",
      sendInquiry: "Send Inquiry",
      savedTitle: "Inquiry Saved!",
      savedDesc: "Your inquiry has been recorded. I'll get back to you soon at",
      sendAnother: "Send another inquiry",
    },
    footer: {
      location: "Dhaka, Bangladesh",
      admin: "Admin",
      press: "Press",
    },
    ai: {
      btn: "Ask AI",
      title: "Ask AI about Al-Amin",
      subtitle: "Grounded in live portfolio data",
      greeting:
        "Hi! I'm Al-Amin's AI Portfolio Assistant. Ask me about his skills, projects, availability, or how to start a project together.",
      prompts: [
        "What tech stack do you use?",
        "Tell me about your recent projects",
        "How can I hire or contact you?",
      ],
      placeholder: "Ask a question...",
      thinking: "Thinking...",
    },
    cmd: {
      placeholder: "Jump to section, project, social link, or theme...",
      empty: "No matching command found.",
      nav: "Navigation",
      cases: "Case Studies",
      socials: "Socials & Quick Actions",
      appearance: "Appearance",
      switchLang: "Switch to বাংলা (Bengali)",
    },
  },
  bn: {
    nav: {
      about: "পরিচিতি",
      projects: "প্রজেক্ট",
      experience: "অভিজ্ঞতা",
      contact: "যোগাযোগ",
      langLabel: "EN",
    },
    hero: {
      availability: "ফ্রিল্যান্স ও নতুন প্রজেক্টের জন্য অ্যাভেইলেবল",
      nameRole: "আল-আমিন · ফুল-স্ট্যাক ডেভেলপার ও ডিজাইন ইঞ্জিনিয়ার",
      headlinePrefix: "আমি ডিজাইন ও তৈরি করি",
      headlineHighlight: "হাই-কনভার্টিং ওয়েব প্রোডাক্ট",
      headlineSuffix: "যা ব্যবহার করতে দারুণ সহজ ও দ্রুত।",
      shortBioBtn: "সংক্ষিপ্ত বায়ো",
      fullStoryBtn: "বিস্তারিত",
      shortBio:
        "আমি ফাউন্ডার, এজেন্সি ও প্রোডাক্ট টিমের সাথে কাজ করে জটিল আইডিয়াকে দ্রুত, অ্যাক্সেসিবল ও আধুনিক ওয়েব অ্যাপ্লিকেশনে রূপান্তর করি—ক্লিন ইঞ্জিনিয়ারিংয়ের সাথে সূক্ষ্ম মোশনের সমন্বয়ে।",
      detailedBio: [
        "গত ৪+ বছরে আমি বিশ্বজুড়ে ক্লায়েন্টদের জন্য প্রোডাকশন ওয়েব অ্যাপ, SaaS ড্যাশবোর্ড, ই-কমার্স স্টোর এবং AI অটোমেশন টুল তৈরি করেছি।",
        "আমার কাজের ধারা UI/UX ডিজাইন ও ফুল-স্ট্যাক আর্কিটেকচারকে একসাথে মেলায়: Figma ও Tailwind CSS-এ রেসপন্সিভ ডিজাইন থেকে শুরু করে Next.js, TypeScript ও আধুনিক ডাটাবেজে টাইপ-সেফ API তৈরি পর্যন্ত।",
        "ক্লায়েন্টরা আমাকে বেছে নেন যখন তারা এমন একজন নির্ভরযোগ্য ডেভেলপার চান যিনি প্রতিটি মাইক্রো-ইন্টার‍্যাকশন, স্পিড ও স্পষ্ট যোগাযোগের দিকে নজর রাখেন।",
      ],
      hireMe: "কাজ দিন / প্রজেক্ট শুরু করুন",
      copiedEmail: "ইমেইল কপি হয়েছে!",
      metrics: [
        { label: "সম্পন্ন প্রজেক্ট", value: "২৫+" },
        { label: "ক্লায়েন্ট সন্তুষ্টি", value: "১০০%" },
        { label: "অভিজ্ঞতা", value: "৪+ বছর" },
        { label: "লাইটহাউস স্পিড", value: "৯৯/১০০" },
      ],
    },
    projects: {
      eyebrow: "বাছাইকৃত কাজ",
      heading: "রেজাল্ট-ড্রিভেন প্রজেক্টসমূহ",
      categories: {
        All: "সবগুলো",
        "Web Apps": "ওয়েব অ্যাপস",
        "AI & Automation": "AI ও অটোমেশন",
        "UI/UX": "UI/UX ডিজাইন",
      },
      problemLabel: "সমস্যা:",
      impactLabel: "ফলাফল:",
      caseStudy: "কেস স্টাডি",
      live: "লাইভ",
      drawerProblem: "মূল সমস্যা",
      drawerSolution: "ইঞ্জিনিয়ারিং ও ডিজাইন সমাধান",
      drawerImpact: "বাস্তব ফলাফল",
      drawerHighlights: "উল্লেখযোগ্য দিক",
      drawerStack: "ব্যবহৃত টেকনোলজি",
      viewLive: "লাইভ প্রজেক্ট দেখুন",
      sourceCode: "সোর্স কোড",
    },
    github: {
      live: "গিটহাব পালস • লাইভ",
      highlighted: "গিটহাব পালস • হাইলাইটেড",
      heading: "ওপেন-সোর্স ও সাম্প্রতিক রিপোজিটরি",
      viewProfile: "গিটহাব প্রোফাইল দেখুন",
    },
    experience: {
      eyebrow: "কাজের ইতিহাস",
      heading: "অভিজ্ঞতা",
      capEyebrow: "দক্ষতা",
      capHeading: "মূল টেক স্ট্যাক",
      items: [
        {
          role: "সিনিয়র ফ্রিল্যান্স ফুল-স্ট্যাক ও ডিজাইন ইঞ্জিনিয়ার",
          company: "ইন্ডিপেনডেন্ট স্টুডিও",
          period: "২০২৪ — বর্তমান",
          location: "রিমোট (গ্লোবাল)",
          summary:
            "SaaS ফাউন্ডার ও এজেন্সিগুলোর জন্য কাস্টম ওয়েব অ্যাপ্লিকেশন, MVP লঞ্চ এবং হাই-কনভার্টিং পোর্টফোলিও/বিজনেস সাইট তৈরি।",
          achievements: [
            "১৫+ এন্ড-টু-এন্ড ক্লায়েন্ট প্রজেক্ট ১০০% সময়মতো ডেলিভারি।",
            "UX অডিট, স্পিড অপটিমাইজেশন ও মাইক্রো-ইন্টার‍্যাকশনের মাধ্যমে কনভার্সন ২৫–৪০% বৃদ্ধি।",
          ],
          stack: ["Next.js", "TypeScript", "React", "Tailwind", "Node.js", "Motion"],
        },
        {
          role: "ফ্রন্টএন্ড ও UI ইঞ্জিনিয়ার",
          company: "TechCraft Labs",
          period: "২০২২ — ২০২৪",
          location: "ঢাকা / রিমোট",
          summary:
            "মাল্টি-টেন্যান্ট B2B SaaS ড্যাশবোর্ডের ফ্রন্টএন্ড আর্কিটেকচার ও ডিজাইন সিস্টেম নেতৃত্ব দেওয়া।",
          achievements: [
            "বান্ডেল সাইজ ৪২% কমানো এবং ৩০+ রিইউজেবল UI কম্পোনেন্ট স্ট্যান্ডার্ডাইজ করা।",
            "জুনিয়র ইঞ্জিনিয়ারদের TypeScript, অ্যাক্সেসিবিলিটি ও কোড রিভিউয়ে মেন্টরশিপ।",
          ],
          stack: ["React", "Next.js", "TypeScript", "GraphQL", "Figma"],
        },
      ],
      skills: [
        {
          category: "ফ্রন্টএন্ড ও মোশন",
          items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Motion", "Lenis"],
        },
        {
          category: "ব্যাকএন্ড ও ডাটাবেজ",
          items: ["Node.js", "SQLite / LibSQL", "PostgreSQL", "Cloudflare Workers / D1", "REST & GraphQL"],
        },
        {
          category: "AI ও অটোমেশন",
          items: ["LLM Workflows", "Gemini API", "AI SDK", "Prompt Engineering", "Webhook Pipelines"],
        },
        {
          category: "ডিজাইন ও ক্রাফট",
          items: ["UI/UX Systems", "Figma", "Micro-interactions", "Accessibility (a11y)", "SEO"],
        },
      ],
    },
    testimonials: {
      eyebrow: "ক্লায়েন্ট মতামত",
      heading: "ক্লায়েন্টরা যা বলেন",
      items: [
        {
          quote:
            "আল-আমিনের মধ্যে ইঞ্জিনিয়ারিং স্পিড ও ডিজাইন রুচির দারুণ সমন্বয় রয়েছে। আমাদের রাফ ওয়্যারফ্রেম থেকে তিনি নির্ধারিত সময়ের ৪ দিন আগেই দ্রুত ও পরিপাটি প্রোডাক্ট ডেলিভারি দিয়েছেন।",
          author: "Sarah Jenkins",
          role: "ফাউন্ডার",
          company: "Northstar Digital",
          projectTag: "Web App MVP",
        },
        {
          quote:
            "প্রথম দিন থেকেই যোগাযোগ ছিল খুবই সহজ। প্রতিটি মাইক্রো-ইন্টার‍্যাকশন ছিল নিখুঁত, এবং লঞ্চের পরপরই আমাদের মোবাইল চেকআউট কনভার্সন উল্লেখযোগ্যভাবে বেড়েছে।",
          author: "Tariq Rahman",
          role: "প্রোডাক্ট লিড",
          company: "Roast & Craft",
          projectTag: "Headless Commerce",
        },
      ],
    },
    contact: {
      eyebrow: "চলুন একসাথে কাজ করি",
      heading: "আপনার কি কোনো প্রজেক্টের আইডিয়া আছে?",
      subtitle:
        "আপনি কী বানাতে চাচ্ছেন তা সংক্ষেপে জানান। আপনার মেসেজ সরাসরি আমার ড্যাশবোর্ডে সেভ হবে এবং আমি সাধারণত কয়েক ঘণ্টার মধ্যেই উত্তর দিই।",
      directEmail: "সরাসরি ইমেইল",
      copy: "কপি",
      copied: "কপি হয়েছে",
      whatsappTitle: "WhatsApp-এ চ্যাট করুন",
      connectElsewhere: "অন্যান্য মাধ্যমে যুক্ত হোন",
      projectType: "প্রজেক্টের ধরন",
      types: ["ওয়েব অ্যাপ / SaaS", "পোর্টফোলিও / ল্যান্ডিং", "AI ও অটোমেশন", "UI/UX রিডিজাইন"],
      yourName: "আপনার নাম",
      emailAddress: "ইমেইল ঠিকানা",
      projectDetails: "প্রজেক্টের বিস্তারিত",
      placeholderDetails: "আপনার লক্ষ্য, সময়সীমা বা কোনো লিংক শেয়ার করুন...",
      sending: "পাঠানো হচ্ছে...",
      sendInquiry: "মেসেজ পাঠান",
      savedTitle: "আপনার মেসেজ সেভ হয়েছে!",
      savedDesc: "আপনার প্রজেক্ট ইনকোয়ারি রেকর্ড করা হয়েছে। আমি খুব দ্রুত আপনার সাথে যোগাযোগ করব:",
      sendAnother: "আরেকটি মেসেজ পাঠান",
    },
    footer: {
      location: "ঢাকা, বাংলাদেশ",
      admin: "অ্যাডমিন",
      press: "শর্টকাট",
    },
    ai: {
      btn: "AI-কে জিজ্ঞেস করুন",
      title: "আল-আমিন সম্পর্কে AI-কে জানুন",
      subtitle: "লাইভ পোর্টফোলিও ডেটা থেকে উত্তর",
      greeting:
        "হ্যালো! আমি আল-আমিনের AI পোর্টফোলিও অ্যাসিস্ট্যান্ট। তার দক্ষতা, প্রজেক্ট, অ্যাভেইলেবিলিটি বা কীভাবে কাজ শুরু করবেন—যেকোনো প্রশ্ন করতে পারেন।",
      prompts: [
        "আপনি কোন টেক স্ট্যাক ব্যবহার করেন?",
        "সাম্প্রতিক প্রজেক্টগুলো সম্পর্কে বলুন",
        "কীভাবে হায়ার বা যোগাযোগ করব?",
      ],
      placeholder: "আপনার প্রশ্ন লিখুন...",
      thinking: "উত্তর তৈরি হচ্ছে...",
    },
    cmd: {
      placeholder: "সেকশন, প্রজেক্ট, সোশ্যাল লিংক বা থিম খুঁজুন...",
      empty: "কোনো মিল পাওয়া যায়নি।",
      nav: "ন্যাভিগেশন",
      cases: "কেস স্টাডি",
      socials: "সোশ্যাল ও কুইক অ্যাকশন",
      appearance: "অ্যাপিয়ারেন্স ও ভাষা",
      switchLang: "Switch to English",
    },
  },
} as const;

export const bnProjectOverrides: Record<
  string,
  {
    title: string;
    tagline: string;
    metric: string;
    problem: string;
    solution: string;
    impact: string;
    highlights: string[];
  }
> = {
  "commerce-engine": {
    title: "Roast & Craft — হেডলেস কমার্স",
    tagline: "রিয়েল-টাইম অর্ডার ট্র্যাকিংসহ সুপার-ফাস্ট লোকাল স্টোরফ্রন্ট",
    metric: "+৩৮% মোবাইল চেকআউট",
    problem:
      "ধীরগতির টেমপ্লেটের কারণে লোকাল স্টোরগুলোতে মোবাইল ইউজাররা চেকআউট শেষ না করেই বেরিয়ে যেতেন।",
    solution:
      "Next.js ও Cloudflare D1 দিয়ে ইনস্ট্যান্ট কার্ট ড্রয়ার, অপটিমিস্টিক আপডেট ও সাব-সেকেন্ড পেজ ট্রানজিশন তৈরি।",
    impact:
      "মোবাইল চেকআউট সময় অর্ধেকে নেমে আসে এবং প্রথম মাসেই মোবাইল অর্ডার ৩৮% বৃদ্ধি পায়।",
    highlights: [
      "ডায়নামিক ইনভেন্টরি সিঙ্কসহ এজ-ক্যাশড ক্যাটালগ",
      "কিবোর্ড-অ্যাক্সেসিবল কার্ট ও চেকআউট ড্রয়ার",
      "৯৯/১০০ লাইটহাউস পারফরম্যান্স ও SEO স্কোর",
    ],
  },
  "ai-workflow-studio": {
    title: "PulseFlow — AI সাপোর্ট ও লিড ট্রায়াজ",
    tagline: "স্বয়ংক্রিয় ক্লায়েন্ট ইনকোয়ারি ক্লাসিফায়ার ও প্রপোজাল ড্রাফটার",
    metric: "সপ্তাহে ১২ ঘণ্টা সাশ্রয়",
    problem:
      "ম্যানুয়াল ইনকোয়ারি বাছাই ও রিপ্লাই দিতে ২৪ ঘণ্টার বেশি সময় লাগায় এজেন্সিগুলো ভালো লিড হারাচ্ছিল।",
    solution:
      "LLM-ভিত্তিক ট্রায়াজ পাইপলাইন তৈরি করা হয়েছে যা ইনকামিং লিড স্কোর করে, সারসংক্ষেপ বানায় এবং Slack ও Gmail-এ ড্রাফট তৈরি করে।",
    impact:
      "প্রথম রিপ্লাইয়ের সময় ২৪ ঘণ্টা থেকে ১০ মিনিটের নিচে নেমে আসে এবং প্রতি টিমে সপ্তাহে ১২+ ঘণ্টা বাঁচে।",
    highlights: [
      "স্ট্রিক্ট স্কিমা ভ্যালিডেশনসহ স্ট্রাকচার্ড JSON এক্সট্র্যাকশন",
      "ক্লায়েন্টকে পাঠানোর আগে হিউম্যান-ইন-দ্য-লুপ অনুমোদন",
      "লিড কনভার্সনের জন্য রিয়েল-টাইম অ্যানালিটিক্স ড্যাশবোর্ড",
    ],
  },
  "design-system-kit": {
    title: "Kinetix UI — অ্যাক্সেসিবল কম্পোনেন্ট কিট",
    tagline: "SaaS টিমের জন্য মিনিমালিস্ট React + Tailwind + Motion প্রিমিটিভস",
    metric: "১.৪k+ গিটহাব স্টার",
    problem:
      "প্রোডাক্ট টিমগুলো বারবার একই কমান্ড প্যালেট, ড্রয়ার ও স্মুথ-স্ক্রল তৈরি করছিল কিন্তু অ্যাক্সেসিবিলিটি ঠিক থাকত না।",
    solution:
      "ARIA সাপোর্ট, reduced-motion এবং স্প্রিং ফিজিক্সসহ ২৮টি কম্পোজেবল React প্রিমিটিভস তৈরি করা হয়েছে।",
    impact:
      "১৫+ স্টার্টআপ টিম এটি ব্যবহার করছে এবং GitHub-এ ১,৪০০+ স্টার পেয়েছে।",
    highlights: [
      "সম্পূর্ণ কিবোর্ড ন্যাভিগেশন ও ফোকাস-ট্র্যাপ ম্যানেজমেন্ট",
      "কোনো লক-ইন ছাড়াই কপি-পেস্ট ফ্রেন্ডলি আর্কিটেকচার",
      "৪KB-এর নিচে জিপড কোর মোশন হেল্পার",
    ],
  },
  "saas-analytics-hub": {
    title: "MetricLens — ফাউন্ডার রেভিনিউ ককপিট",
    tagline: "একই ভিউতে Stripe, GitHub ও ট্রাফিক টেলিমেট্রি",
    metric: "< ১২০ms কোয়েরি টাইম",
    problem:
      "ইন্ডি ফাউন্ডারদের প্রতিদিন সকালে MRR, চার্ন, ডিপ্লয়মেন্ট ও ইউজার সাইনআপ দেখতে ৫টি আলাদা ট্যাব খুলতে হতো।",
    solution:
      "রিয়েল-টাইম ওয়েবহুক, স্পার্কলাইন ট্রেন্ড ও Cmd+K কুইক ফিল্টারসহ শান্ত বেন্টো-গ্রিড ড্যাশবোর্ড ডিজাইন।",
    impact:
      "৪০০+ SaaS ফাউন্ডার প্রতিদিন ১২০ms-এর কম রেসপন্স টাইমে এটি ব্যবহার করছেন।",
    highlights: [
      "ভারী চার্ট লাইব্রেরি ছাড়াই কাস্টম SVG স্পার্কলাইন",
      "আইডেমপোটেন্ট ইভেন্ট প্রসেসিংসহ ওয়েবহুক ইনজেশন",
      "ডার্ক ও লাইট এডিটোরিয়াল থিম",
    ],
  },
};
