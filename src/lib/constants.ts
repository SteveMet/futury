export const SITE = {
  name: "Steve Metcalf",
  title: "Steve Metcalf — AI Futurist, Speaker & Advisor",
  description:
    "AI Futurist, Speaker, and Advisor helping organizations harness the power of artificial intelligence. Book a speaking engagement or advisory session.",
  url: "https://futury.ai",
  email: "steve@imagineai.live",
  company: "ACE Dynamics, Inc.",
  copyright: `© ${new Date().getFullYear()} ACE Dynamics, Inc. All Rights Reserved.`,
} as const;

export const SOCIAL = {
  x: "https://x.com/BigBrother_Jane",
  linkedin: "https://www.linkedin.com/in/steve-metcalf-bbj/",
} as const;

export const EXTERNAL_LINKS = {
  imagineAi: "https://www.imagineai.live/",
  adLegends: "https://www.adlegends.ai/",
  podcast: "https://ai-use-cases.onpodcastai.com/",
} as const;

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

export const MARQUEE_WORDS = [
  "Imagine",
  "Discover",
  "Learn",
  "Create",
  "Celebrate",
] as const;

export const CONTACT_SERVICES = [
  "AI Strategy",
  "AI Speaking",
  "AI Advisory",
  "AI Presentation",
  "Other",
] as const;
