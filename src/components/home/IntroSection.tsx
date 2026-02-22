"use client";

import { motion } from "framer-motion";
import { staggerContainer, fadeUp, lineGrow } from "@/lib/animations";
import FadeIn from "@/components/ui/FadeIn";

const roles = [
  "AI Strategist",
  "Keynote Speaker",
  "Strategic Advisor",
  "AI Evangelist",
];

export default function IntroSection() {
  return (
    <section className="py-[length:var(--spacing-section)]">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
          {/* Role titles */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-4"
          >
            {roles.map((role) => (
              <motion.div
                key={role}
                variants={fadeUp}
                className="overflow-hidden"
              >
                <span className="block font-heading text-[length:var(--font-size-h2)] font-bold leading-tight text-foreground/10">
                  {role}
                </span>
              </motion.div>
            ))}
          </motion.div>

          {/* Bio text */}
          <div>
            <FadeIn direction="right">
              <motion.div
                variants={lineGrow}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="mb-8 h-px w-16 origin-left bg-accent"
              />
              <p className="text-lg leading-relaxed text-muted">
                Steve Metcalf is an AI Strategist and the driving force behind{" "}
                <a
                  href="https://www.imagineai.live/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent transition-colors hover:text-accent-light"
                >
                  ImagineAI
                </a>
                . With deep expertise in artificial intelligence, he helps
                organizations navigate the rapidly evolving AI landscape through
                strategic advisory sessions, dynamic speaking engagements, and
                hands-on workshops.
              </p>
              <p className="mt-6 text-lg leading-relaxed text-muted">
                His mission: making AI accessible, practical, and transformative
                for businesses of every size.
              </p>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
