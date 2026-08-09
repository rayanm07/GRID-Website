"use client";

import { motion } from "framer-motion";
import { rules } from "@/constants/config";
import { Icon } from "@/components/ui/icon-map";
import SectionHeading from "@/components/ui/section-heading";

export default function Rules() {
  return (
    <section className="relative py-28">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <SectionHeading eyebrow="Expectations" title="Society Rules" />

        <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
          {rules.map((rule, i) => (
            <motion.div
              key={rule.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              whileHover={{ y: -4 }}
              className="flex flex-col items-center gap-3 rounded-2xl border border-border bg-surface px-4 py-7 text-center"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent/10 text-accent">
                <Icon name={rule.icon} className="h-4.5 w-4.5" />
              </div>
              <p className="text-sm font-medium leading-snug">{rule.title}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
