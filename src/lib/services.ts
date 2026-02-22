export interface Service {
  title: string;
  description: string;
  details: string;
  href: string;
  cta: string;
}

export const services: Service[] = [
  {
    title: "AI Strategy",
    description: "1-Hour Advisory Session",
    details:
      "A focused advisory session to help you craft a clear AI strategy for your organization. Walk away with actionable insights and a roadmap.",
    href: "https://calendly.com/steve-metcalf/advisory-meeting",
    cta: "Book Session",
  },
  {
    title: "AI Speaking",
    description: "Remote Engagement",
    details:
      "Up to a 2-hour remote speaking engagement, including a prep meeting and custom presentation tailored to your audience.",
    href: "https://calendly.com/steve-metcalf/ai-speaking-engagement-online",
    cta: "Book Remote",
  },
  {
    title: "AI Speaking",
    description: "In-Person Event",
    details:
      "A custom in-person speaking engagement with a tailored presentation designed to inspire and educate your audience on AI.",
    href: "https://calendly.com/steve-metcalf/ai-speaking-engagement-in-person",
    cta: "Book In-Person",
  },
];
