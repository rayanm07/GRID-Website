"use client";

import { motion } from "framer-motion";
import { timelineSteps } from "@/constants/config";
import SectionHeading from "@/components/ui/section-heading";

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="relative py-28">
      <div className="mx-auto max-w-4xl px-6 lg:px-8">
        <SectionHeading
          eyebrow="Process"
          title="How GRID Works"
          description="From application to leadership — a clear, simple path."
        />

        <div className="relative mt-16">
          <div
            aria-hidden="true"
            className="absolute left-5 top-0 h-full w-px bg-border sm:left-1/2"
          />
          <motion.div
            aria-hidden="true"
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: "easeInOut" }}
            style={{ transformOrigin: "top" }}
            className="absolute left-5 top-0 h-full w-px bg-accent sm:left-1/2"
          />

          <ol className="space-y-10">
            {timelineSteps.map((step, i) => {
              const isEven = i % 2 === 0;
              return (
                <li key={step.id} className="relative flex sm:justify-center">
                  <motion.div
                    initial={{ opacity: 0, x: isEven ? -30 : 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ duration: 0.5 }}
                    className={`ml-14 w-full sm:ml-0 sm:w-[calc(50%-2.5rem)] ${
                      isEven ? "sm:mr-auto sm:text-right" : "sm:ml-auto"
                    }`}
                  >
                    <div className="glass inline-block rounded-2xl px-6 py-5">
                      <div className="text-xs font-medium text-accent">Step {i + 1}</div>
                      <div className="mt-1 text-lg font-semibold">{step.title}</div>
                      <p className="mt-1 text-sm text-muted">{step.description}</p>
                    </div>
                  </motion.div>

                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.15 }}
                    className="absolute left-5 top-6 flex h-3.5 w-3.5 -translate-x-1/2 items-center justify-center rounded-full bg-accent ring-4 ring-background sm:left-1/2"
                  />
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
