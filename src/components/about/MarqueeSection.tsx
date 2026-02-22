"use client";

import { MARQUEE_WORDS } from "@/lib/constants";

export default function MarqueeSection() {
  const words = [...MARQUEE_WORDS, ...MARQUEE_WORDS, ...MARQUEE_WORDS, ...MARQUEE_WORDS];

  return (
    <section className="overflow-hidden border-y border-border-subtle py-8">
      <div className="animate-marquee flex whitespace-nowrap">
        {words.map((word, i) => (
          <span key={i} className="flex items-center">
            <span className="mx-8 font-heading text-3xl font-bold text-foreground/10 md:text-5xl">
              {word}
            </span>
            <span className="text-accent/30">&bull;</span>
          </span>
        ))}
      </div>
    </section>
  );
}
