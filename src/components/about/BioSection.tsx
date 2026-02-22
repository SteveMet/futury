"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import FadeIn from "@/components/ui/FadeIn";
import { EXTERNAL_LINKS } from "@/lib/constants";

export default function BioSection() {
  const imageRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: imageRef,
    offset: ["start end", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "10%"]);

  return (
    <section className="py-[length:var(--spacing-section)] pt-40">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
          {/* Photo */}
          <div ref={imageRef} className="relative overflow-hidden rounded-2xl">
            <motion.div style={{ y: imageY }}>
              <Image
                src="/images/event-photo.jpg"
                alt="Steve Metcalf speaking at an event"
                width={800}
                height={600}
                className="w-full rounded-2xl object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </motion.div>
            {/* Decorative accent */}
            <div className="absolute -bottom-2 -right-2 h-24 w-24 rounded-br-2xl border-b-2 border-r-2 border-accent/30" />
          </div>

          {/* Bio */}
          <div>
            <FadeIn direction="right">
              <p className="mb-4 text-sm font-medium uppercase tracking-[0.2em] text-accent">
                About
              </p>
              <h1 className="font-heading text-[length:var(--font-size-h1)] font-bold leading-tight">
                Steve Metcalf
              </h1>
              <div className="mt-6 h-px w-16 bg-accent" />
              <div className="mt-8 space-y-5 text-[length:var(--font-size-body)] leading-relaxed text-muted">
                <p>
                  Steve Metcalf is an AI Strategist and the driving force behind{" "}
                  <a
                    href={EXTERNAL_LINKS.imagineAi}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-accent transition-colors hover:text-accent-light"
                  >
                    ImagineAI
                  </a>{" "}
                  and{" "}
                  <a
                    href={EXTERNAL_LINKS.adLegends}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-accent transition-colors hover:text-accent-light"
                  >
                    AdLegends.ai
                  </a>
                  . With deep expertise in artificial intelligence, he helps organizations
                  navigate the rapidly evolving AI landscape.
                </p>
                <p>
                  Through strategic advisory sessions, dynamic speaking engagements,
                  and hands-on workshops, Steve empowers teams to harness AI&apos;s
                  transformative potential — making it accessible, practical, and
                  actionable for businesses of every size.
                </p>
                <p>
                  His presentations have been called &ldquo;the singular best&rdquo;
                  by industry leaders, and his practical approach to AI strategy
                  continues to inspire organizations across the country.
                </p>
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
