"use client";

import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { motion } from "framer-motion";
import { testimonials } from "@/lib/testimonials";
import SectionHeading from "@/components/ui/SectionHeading";
import FadeIn from "@/components/ui/FadeIn";

export default function TestimonialsSection() {
  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, align: "center" },
    [Autoplay({ delay: 5000, stopOnInteraction: false })]
  );
  const [selectedIndex, setSelectedIndex] = useState(0);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    emblaApi.on("select", onSelect);
    onSelect();
  }, [emblaApi, onSelect]);

  return (
    <section className="py-[length:var(--spacing-section)]">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <SectionHeading subtitle="Testimonials">
          What People Are Saying
        </SectionHeading>

        <FadeIn>
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex">
              {testimonials.map((testimonial, i) => (
                <div
                  key={i}
                  className="min-w-0 flex-[0_0_100%] px-4 md:flex-[0_0_60%] lg:flex-[0_0_50%]"
                >
                  <div className="glass rounded-2xl p-8 md:p-10">
                    <svg
                      className="mb-6 h-8 w-8 text-accent/40"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10H14.017zM0 21v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151C7.563 6.068 6 8.789 6 11h4v10H0z" />
                    </svg>
                    <blockquote className="text-lg leading-relaxed text-foreground/90">
                      &ldquo;{testimonial.quote}&rdquo;
                    </blockquote>
                    <div className="mt-6 border-t border-border-subtle pt-6">
                      {testimonial.name && (
                        <p className="font-semibold text-foreground">
                          {testimonial.name}
                        </p>
                      )}
                      <p className="text-sm text-muted">
                        {testimonial.title
                          ? `${testimonial.title}, `
                          : ""}
                        {testimonial.company}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Dots */}
          <div className="mt-8 flex justify-center gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => emblaApi?.scrollTo(i)}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  i === selectedIndex
                    ? "w-8 bg-accent"
                    : "w-1.5 bg-foreground/20 hover:bg-foreground/40"
                }`}
                aria-label={`Go to testimonial ${i + 1}`}
              />
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
