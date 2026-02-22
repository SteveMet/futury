"use client";

import { useState } from "react";
import Image from "next/image";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion, AnimatePresence } from "framer-motion";
import { CONTACT_SERVICES } from "@/lib/constants";
import FadeIn from "@/components/ui/FadeIn";

const schema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Valid email is required"),
  company: z.string().optional(),
  services: z.array(z.string()).min(1, "Select at least one service"),
  message: z.string().min(1, "Message is required"),
});

type FormData = z.infer<typeof schema>;

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { services: [] },
  });

  const selectedServices = watch("services");

  const toggleService = (service: string) => {
    const current = selectedServices || [];
    const updated = current.includes(service)
      ? current.filter((s) => s !== service)
      : [...current, service];
    setValue("services", updated, { shouldValidate: true });
  };

  const onSubmit = async (data: FormData) => {
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error();
      setStatus("success");
      reset();
    } catch {
      setStatus("error");
    }
  };

  return (
    <section className="pb-[length:var(--spacing-section)]">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <div className="grid gap-16 lg:grid-cols-2">
          {/* Photo */}
          <FadeIn direction="left">
            <div className="relative overflow-hidden rounded-2xl">
              <Image
                src="/images/contact-photo.jpg"
                alt="Steve Metcalf"
                width={600}
                height={800}
                className="w-full rounded-2xl object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="absolute -bottom-2 -left-2 h-24 w-24 rounded-bl-2xl border-b-2 border-l-2 border-accent/30" />
            </div>
          </FadeIn>

          {/* Form */}
          <FadeIn direction="right">
            <AnimatePresence mode="wait">
              {status === "success" ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex h-full items-center justify-center rounded-2xl border border-accent/20 bg-accent/5 p-12"
                >
                  <div className="text-center">
                    <div className="mb-4 text-4xl">&#10003;</div>
                    <h3 className="font-heading text-2xl font-bold">
                      Message Sent!
                    </h3>
                    <p className="mt-2 text-muted">
                      Thank you for reaching out. I&apos;ll get back to you soon.
                    </p>
                    <button
                      onClick={() => setStatus("idle")}
                      className="mt-6 text-sm text-accent transition-colors hover:text-accent-light"
                    >
                      Send another message
                    </button>
                  </div>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  onSubmit={handleSubmit(onSubmit)}
                  className="space-y-6"
                >
                  {/* Name */}
                  <div>
                    <label className="mb-2 block text-sm font-medium text-muted">
                      Name *
                    </label>
                    <input
                      {...register("name")}
                      className="w-full rounded-xl border border-border bg-surface-elevated px-5 py-3.5 text-foreground placeholder:text-muted/50 focus:border-accent/50 focus:outline-none focus:ring-1 focus:ring-accent/30 transition-colors"
                      placeholder="Your name"
                    />
                    {errors.name && (
                      <p className="mt-1.5 text-xs text-red-400">
                        {errors.name.message}
                      </p>
                    )}
                  </div>

                  {/* Email */}
                  <div>
                    <label className="mb-2 block text-sm font-medium text-muted">
                      Email *
                    </label>
                    <input
                      {...register("email")}
                      type="email"
                      className="w-full rounded-xl border border-border bg-surface-elevated px-5 py-3.5 text-foreground placeholder:text-muted/50 focus:border-accent/50 focus:outline-none focus:ring-1 focus:ring-accent/30 transition-colors"
                      placeholder="your@email.com"
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs text-red-400">
                        {errors.email.message}
                      </p>
                    )}
                  </div>

                  {/* Company */}
                  <div>
                    <label className="mb-2 block text-sm font-medium text-muted">
                      Company
                    </label>
                    <input
                      {...register("company")}
                      className="w-full rounded-xl border border-border bg-surface-elevated px-5 py-3.5 text-foreground placeholder:text-muted/50 focus:border-accent/50 focus:outline-none focus:ring-1 focus:ring-accent/30 transition-colors"
                      placeholder="Your company"
                    />
                  </div>

                  {/* Services */}
                  <div>
                    <label className="mb-3 block text-sm font-medium text-muted">
                      Interested In *
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {CONTACT_SERVICES.map((service) => (
                        <button
                          key={service}
                          type="button"
                          onClick={() => toggleService(service)}
                          className={`rounded-full border px-4 py-2 text-sm transition-all ${
                            selectedServices?.includes(service)
                              ? "border-accent bg-accent/10 text-accent"
                              : "border-border text-muted hover:border-foreground/20 hover:text-foreground"
                          }`}
                        >
                          {service}
                        </button>
                      ))}
                    </div>
                    {errors.services && (
                      <p className="mt-1.5 text-xs text-red-400">
                        {errors.services.message}
                      </p>
                    )}
                  </div>

                  {/* Message */}
                  <div>
                    <label className="mb-2 block text-sm font-medium text-muted">
                      Message *
                    </label>
                    <textarea
                      {...register("message")}
                      rows={5}
                      className="w-full resize-none rounded-xl border border-border bg-surface-elevated px-5 py-3.5 text-foreground placeholder:text-muted/50 focus:border-accent/50 focus:outline-none focus:ring-1 focus:ring-accent/30 transition-colors"
                      placeholder="Tell me about your project or event..."
                    />
                    {errors.message && (
                      <p className="mt-1.5 text-xs text-red-400">
                        {errors.message.message}
                      </p>
                    )}
                  </div>

                  {/* Submit */}
                  <motion.button
                    type="submit"
                    disabled={status === "sending"}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full rounded-full bg-foreground py-4 text-sm font-semibold uppercase tracking-wide text-primary transition-colors hover:bg-accent disabled:opacity-50"
                  >
                    {status === "sending" ? "Sending..." : "Send Message"}
                  </motion.button>

                  {status === "error" && (
                    <p className="text-center text-sm text-red-400">
                      Something went wrong. Please try again or email directly.
                    </p>
                  )}
                </motion.form>
              )}
            </AnimatePresence>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
