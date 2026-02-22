"use client";

import FadeIn from "@/components/ui/FadeIn";
import GlassCard from "@/components/ui/GlassCard";
import SectionHeading from "@/components/ui/SectionHeading";

export default function VideoSection() {
  return (
    <section className="py-[length:var(--spacing-section)] bg-surface">
      <div className="mx-auto max-w-4xl px-6 lg:px-12">
        <SectionHeading subtitle="Watch">
          See AI in Action
        </SectionHeading>

        <FadeIn>
          <GlassCard hover={false} className="overflow-hidden p-0">
            <div className="relative aspect-video w-full">
              <iframe
                src="https://www.youtube.com/embed/VIDEO_ID"
                title="AI Presentation by Steve Metcalf"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="absolute inset-0 h-full w-full"
              />
            </div>
          </GlassCard>
        </FadeIn>
      </div>
    </section>
  );
}
