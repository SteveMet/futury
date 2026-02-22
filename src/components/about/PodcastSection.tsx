"use client";

import Image from "next/image";
import FadeIn from "@/components/ui/FadeIn";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import GlassCard from "@/components/ui/GlassCard";
import { EXTERNAL_LINKS } from "@/lib/constants";

export default function PodcastSection() {
  return (
    <section className="py-[length:var(--spacing-section)] bg-surface">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <SectionHeading subtitle="Podcast">
          AI Use Cases
        </SectionHeading>

        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <FadeIn direction="left">
            <GlassCard hover={false}>
              <div className="overflow-hidden rounded-xl">
                <Image
                  src="/images/podcast-photo.jpg"
                  alt="Steve Metcalf podcast recording"
                  width={600}
                  height={400}
                  className="w-full rounded-xl object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
            </GlassCard>
          </FadeIn>

          <FadeIn direction="right">
            <h3 className="font-heading text-[length:var(--font-size-h3)] font-bold">
              AI Use Cases Podcast
            </h3>
            <p className="mt-4 text-[length:var(--font-size-body)] leading-relaxed text-muted">
              Tune in to explore real-world AI applications, cutting-edge strategies,
              and conversations with industry leaders who are shaping the future of
              artificial intelligence.
            </p>
            <div className="mt-8">
              <Button href={EXTERNAL_LINKS.podcast} external variant="primary">
                Listen Now
              </Button>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
