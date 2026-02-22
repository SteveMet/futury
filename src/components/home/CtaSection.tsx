"use client";

import { motion } from "framer-motion";
import { textReveal } from "@/lib/animations";
import Button from "@/components/ui/Button";
import FadeIn from "@/components/ui/FadeIn";

export default function CtaSection() {
  return (
    <section className="py-[length:var(--spacing-section)]">
      <div className="mx-auto max-w-7xl px-6 text-center lg:px-12">
        <div className="overflow-hidden">
          <motion.h2
            variants={textReveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="font-heading text-[length:var(--font-size-h1)] font-bold leading-tight"
          >
            Manifest Your{" "}
            <span className="text-gradient-gold">Futury</span>
          </motion.h2>
        </div>

        <FadeIn delay={0.3}>
          <p className="mx-auto mt-6 max-w-lg text-lg text-muted">
            Ready to explore how AI can transform your organization? Let&apos;s start the conversation.
          </p>
        </FadeIn>

        <FadeIn delay={0.5}>
          <div className="mt-10">
            <Button href="/contact" size="lg">
              Start a Conversation
            </Button>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
