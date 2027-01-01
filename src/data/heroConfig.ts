export type HeroFeatureIcon = "cog" | "bot" | "globe";

export interface NavLinkConfig {
  id: string;
  labelEn: string;
  labelBn: string;
  href: string;
}

export interface HeroFeatureCardConfig {
  id: string;
  icon: HeroFeatureIcon;
  labelEn: string;
  labelBn: string;
  href: string;
}

/**
 * Editable Navbar Configuration
 * Edit any brand text, navigation link, or CTA button here.
 */
export const navbarConfig = {
  brandInitials: "AL",
  brandName: "Al-Amin",
  links: [
    { id: "about", labelEn: "About", labelBn: "পরিচিতি", href: "#about" },
    { id: "projects", labelEn: "Projects", labelBn: "প্রজেক্ট", href: "#projects" },
    { id: "skills", labelEn: "Skills", labelBn: "দক্ষতা", href: "#skills" },
    { id: "contact", labelEn: "Contact", labelBn: "যোগাযোগ", href: "#contact" },
  ] as NavLinkConfig[],
  hireButton: {
    labelEn: "Hire Me",
    labelBn: "হায়ার করুন",
    href: "#contact",
  },
};

/**
 * Editable Hero Banner Configuration
 * Every visible element in the Hero section matches the source banner
 * and can be customized directly from this object.
 */
export const heroConfig = {
  badge: {
    labelEn: "AI AUTOMATION · AI AGENTS · WEB SOLUTIONS",
    labelBn: "এআই অটোমেশন · এআই এজেন্ট · ওয়েব সলিউশনস",
    dotColor: "#10b981",
    href: "#automation",
  },
  headline: {
    line1En: "Building Smarter",
    line2En: "Workflows with AI.",
    line1Bn: "তৈরি করছি স্মার্টার",
    line2Bn: "এআই ওয়ার্কফ্লো ও ওয়েব।",
  },
  subtitle: {
    en: "Focused on practical AI automation, helpful AI agents, and accessible web solutions.",
    bn: "প্র্যাকটিক্যাল এআই অটোমেশন, কার্যকর এআই এজেন্ট এবং সহজলভ্য ওয়েব সলিউশন তৈরিতে নিবেদিত।",
  },
  primaryCta: {
    labelEn: "Explore My Projects",
    labelBn: "আমার প্রজেক্ট দেখুন",
    href: "#projects",
  },
  secondaryCta: {
    labelEn: "Contact Me",
    labelBn: "যোগাযোগ করুন",
    href: "#contact",
  },
  portrait: {
    src: "/images/al-amin-portrait.png",
    alt: "Al-Amin — AI Automation & Web Solutions",
    href: "#contact",
  },
  featureCards: [
    {
      id: "workflow-automation",
      icon: "cog",
      labelEn: "Workflow Automation",
      labelBn: "ওয়ার্কফ্লো অটোমেশন",
      href: "#automation",
    },
    {
      id: "ai-agents",
      icon: "bot",
      labelEn: "AI Agents",
      labelBn: "এআই এজেন্টস",
      href: "#automation",
    },
    {
      id: "web-solutions",
      icon: "globe",
      labelEn: "Web Solutions",
      labelBn: "ওয়েব সলিউশনস",
      href: "#projects",
    },
  ] as HeroFeatureCardConfig[],
  visuals: {
    showWaves: true,
    showDotGrids: true,
    showPortraitCircles: true,
    showWebGL: true,
  },
};
