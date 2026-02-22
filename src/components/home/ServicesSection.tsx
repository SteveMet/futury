"use client";

import { motion } from "framer-motion";
import { staggerContainer, fadeUp } from "@/lib/animations";
import { services } from "@/lib/services";
import GlassCard from "@/components/ui/GlassCard";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";

export default function ServicesSection() {
  return (
    <section className="py-[length:var(--spacing-section)] bg-surface">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <SectionHeading subtitle="Services">
          How I Can Help
        </SectionHeading>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid gap-8 md:grid-cols-3"
        >
          {services.map((service) => (
            <motion.div key={service.title + service.description} variants={fadeUp}>
              <GlassCard className="flex h-full flex-col">
                <div className="mb-6 h-px w-8 bg-accent" />
                <h3 className="font-heading text-xl font-bold">
                  {service.title}
                </h3>
                <p className="mt-1 text-sm font-medium text-accent">
                  {service.description}
                </p>
                <p className="mt-4 flex-1 text-sm leading-relaxed text-muted">
                  {service.details}
                </p>
                <div className="mt-8">
                  <Button
                    href={service.href}
                    variant="secondary"
                    size="sm"
                    external
                  >
                    {service.cta}
                  </Button>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
