"use client";

import { motion } from "framer-motion";
import { textReveal, lineGrow } from "@/lib/animations";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  children: React.ReactNode;
  subtitle?: string;
  className?: string;
  align?: "left" | "center";
}

export default function SectionHeading({
  children,
  subtitle,
  className,
  align = "center",
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "mb-16",
        align === "center" && "text-center",
        className
      )}
    >
      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-4 text-sm font-medium uppercase tracking-[0.2em] text-accent"
        >
          {subtitle}
        </motion.p>
      )}
      <div className="overflow-hidden">
        <motion.h2
          variants={textReveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="font-heading text-[length:var(--font-size-h2)] font-bold leading-tight"
        >
          {children}
        </motion.h2>
      </div>
      <motion.div
        variants={lineGrow}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className={cn(
          "mt-6 h-px w-16 origin-left bg-accent",
          align === "center" && "mx-auto"
        )}
      />
    </div>
  );
}
