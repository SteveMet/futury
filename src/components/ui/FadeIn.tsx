"use client";

import { motion, type Variants } from "framer-motion";
import { fadeUp, fadeIn, slideInLeft, slideInRight, fadeDown } from "@/lib/animations";
import { cn } from "@/lib/utils";

type Direction = "up" | "down" | "left" | "right" | "none";

const variantMap: Record<Direction, Variants> = {
  up: fadeUp,
  down: fadeDown,
  left: slideInLeft,
  right: slideInRight,
  none: fadeIn,
};

interface FadeInProps {
  children: React.ReactNode;
  direction?: Direction;
  delay?: number;
  className?: string;
  once?: boolean;
}

export default function FadeIn({
  children,
  direction = "up",
  delay = 0,
  className,
  once = true,
}: FadeInProps) {
  return (
    <motion.div
      variants={variantMap[direction]}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, margin: "-80px" }}
      transition={{ delay }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
}
