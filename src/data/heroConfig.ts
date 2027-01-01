export type HeroMetricIcon = "code" | "users" | "star";

export interface NavLinkConfig {
  id: string;
  labelEn: string;
  labelBn: string;
  href: string;
}

export interface HeroMetricCardConfig {
  id: string;
  icon: HeroMetricIcon;
  value: string;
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
    { id: "experience", labelEn: "Experience", labelBn: "অভিজ্ঞতা", href: "#experience" },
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
 * Every visible element in the Hero section (badge, headline, subtitle,
 * buttons, portrait image, floating metric cards, and background visuals)
 * can be customized directly from this object.
 */
export const heroConfig = {
  badge: {
    labelEn: "Available for Freelance",
    labelBn: "ফ্রিল্যান্স কাজের জন্য উপলব্ধ",
    dotColor: "#10b981",
    href: "#contact",
  },
  headline: {
    line1En: "Crafting",
    line2En: "High-Converting",
    line3En: "Web Products.",
    line1Bn: "তৈরি করছি",
    line2Bn: "হাই-কনভার্টিং",
    line3Bn: "ওয়েব প্রোডাক্ট।",
  },
  subtitle: {
    en: "Turning complex ideas into fast, accessible web apps — combining clean engineering with thoughtful motion.",
    bn: "জটিল আইডিয়াকে দ্রুত, রেসপন্সিভ ও হাই-কনভার্টিং ওয়েব অ্যাপ ও এআই অটোমেশনে রূপান্তর করি।",
  },
  primaryCta: {
    labelEn: "Hire Me / Start a Project",
    labelBn: "হায়ার করুন / প্রজেক্ট শুরু করুন",
    href: "#contact",
  },
  secondaryCta: {
    labelEn: "Explore My Work",
    labelBn: "আমার কাজ দেখুন",
    href: "#projects",
  },
  portrait: {
    src: "/images/al-amin-portrait.png",
    alt: "Al-Amin — Full-Stack Developer & AI Automation Engineer",
    href: "#contact",
  },
  metricCards: [
    {
      id: "projects-shipped",
      icon: "code",
      value: "25+",
      labelEn: "Projects Shipped",
      labelBn: "সম্পন্ন প্রজেক্ট",
      href: "#projects",
    },
    {
      id: "client-satisfaction",
      icon: "users",
      value: "100%",
      labelEn: "Client Satisfaction",
      labelBn: "ক্লায়েন্ট সন্তুষ্টি",
      href: "#contact",
    },
    {
      id: "years-experience",
      icon: "star",
      value: "4+",
      labelEn: "Years Experience",
      labelBn: "বছরের অভিজ্ঞতা",
      href: "#experience",
    },
  ] as HeroMetricCardConfig[],
  visuals: {
    showWaves: true,
    showDotGrids: true,
    showPortraitCircles: true,
    showWebGL: true,
  },
};
