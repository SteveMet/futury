"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { textReveal, staggerContainer, fadeIn } from "@/lib/animations";
import Button from "@/components/ui/Button";

export default function HeroSection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <section
      ref={ref}
      className="relative flex min-h-screen items-center overflow-hidden"
    >
      {/* Background image with parallax */}
      <motion.div
        style={{ y: imageY }}
        className="absolute inset-0 z-0"
      >
        <Image
          src="/images/hero-headshot.png"
          alt="Steve Metcalf"
          fill
          className="object-cover object-top opacity-60"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/20 via-background/40 to-background/95" />
      </motion.div>

      {/* Content */}
      <motion.div
        style={{ opacity, textShadow: "0 2px 20px rgba(0,0,0,0.5)" }}
        className="relative z-10 mx-auto w-full max-w-7xl px-6 pt-32 lg:px-12"
      >
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="max-w-3xl"
        >
          {/* Eyebrow */}
          <motion.p
            variants={fadeIn}
            className="mb-6 text-sm font-medium uppercase tracking-[0.3em] text-accent"
          >
            AI Strategist &bull; Speaker &bull; Advisor
          </motion.p>

          {/* Heading */}
          <div className="overflow-hidden">
            <motion.h1
              variants={textReveal}
              className="font-heading text-[length:var(--font-size-display)] font-bold leading-[1.1]"
            >
              Shaping the
              <br />
              <span className="text-gradient-gold">Future of AI</span>
            </motion.h1>
          </div>

          {/* Subtitle */}
          <motion.p
            variants={fadeIn}
            className="mt-8 max-w-lg text-lg leading-relaxed text-muted"
          >
            Empowering organizations to harness AI through strategic advisory,
            inspiring keynotes, and actionable insights.
          </motion.p>

          {/* CTA */}
          <motion.div variants={fadeIn} className="mt-10 flex gap-4">
            <Button href="/contact">Get in Touch</Button>
            <Button href="/about" variant="secondary">
              Learn More
            </Button>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 z-10 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="flex flex-col items-center gap-2"
        >
          <span className="text-xs uppercase tracking-widest text-muted">
            Scroll
          </span>
          <div className="h-8 w-px bg-gradient-to-b from-accent to-transparent" />
        </motion.div>
      </motion.div>
    </section>
  );
}
