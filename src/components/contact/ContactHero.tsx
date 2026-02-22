"use client";

import { motion } from "framer-motion";
import { textReveal } from "@/lib/animations";

export default function ContactHero() {
  return (
    <section className="pt-40 pb-16">
      <div className="mx-auto max-w-7xl px-6 text-center lg:px-12">
        <p className="mb-4 text-sm font-medium uppercase tracking-[0.3em] text-accent">
          Get in Touch
        </p>
        <div className="overflow-hidden">
          <motion.h1
            variants={textReveal}
            initial="hidden"
            animate="visible"
            className="font-heading text-[length:var(--font-size-display)] font-bold leading-tight"
          >
            Manifest Your{" "}
            <span className="text-gradient-gold">Futury</span>
          </motion.h1>
        </div>
      </div>
    </section>
  );
}
