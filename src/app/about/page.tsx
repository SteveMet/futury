import type { Metadata } from "next";
import BioSection from "@/components/about/BioSection";
import PodcastSection from "@/components/about/PodcastSection";
import MarqueeSection from "@/components/about/MarqueeSection";
import EmailSignup from "@/components/about/EmailSignup";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Steve Metcalf — AI Strategist, Speaker, and Advisor helping organizations harness artificial intelligence.",
};

export default function AboutPage() {
  return (
    <>
      <BioSection />
      <MarqueeSection />
      <PodcastSection />
      <EmailSignup />
    </>
  );
}
