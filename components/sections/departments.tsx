"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { departments } from "@/constants/config";
import { Icon } from "@/components/ui/icon-map";
import SectionHeading from "@/components/ui/section-heading";

const badgeStyles: Record<string, string> = {
  Mandatory: "bg-accent/15 text-accent",
  Optional: "bg-emerald-500/15 text-emerald-400",
  Leadership: "bg-amber-500/15 text-amber-400",
};

export default function Departments() {
  const [activeId, setActiveId] = useState<string | null>(null);
  const active = departments.find((d) => d.id === activeId) ?? null;

  return (
    <section id="departments" className="relative py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          eyebrow="Departments"
          title="Find where you fit."
          description="Every member starts in Software Development, then can branch into other departments."
        />

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
          {departments.map((dept, i) => (
            <motion.button
              key={dept.id}
              type="button"
              onClick={() => setActiveId(dept.id)}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ scale: 1.02, y: -6 }}
              whileTap={{ scale: 0.99 }}
              className="group relative overflow-hidden rounded-2xl border border-border bg-surface p-8 text-left transition-colors hover:border-accent/60 focus-visible:outline-2"
              aria-haspopup="dialog"
            >
              <div
                aria-hidden="true"
                className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-accent/10 blur-3xl transition-transform duration-500 group-hover:scale-125"
              />
              <div className="relative flex items-start justify-between gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10 text-accent">
                  <Icon name={dept.icon} className="h-6 w-6" />
                </div>
                <span
                  className={`rounded-full px-3 py-1 text-xs font-medium ${badgeStyles[dept.badge]}`}
                >
                  {dept.badge}
                </span>
              </div>
              <h3 className="relative mt-5 text-xl font-semibold">{dept.name}</h3>
              <p className="relative mt-2 line-clamp-2 text-sm leading-relaxed text-muted">
                {dept.description}
              </p>
              <span className="relative mt-4 inline-block text-sm font-medium text-accent">
                Learn more →
              </span>
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={active.name}
            className="fixed inset-0 z-[70] flex items-center justify-center px-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              onClick={() => setActiveId(null)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 w-full max-w-lg rounded-2xl border border-border bg-surface p-8"
            >
              <button
                type="button"
                aria-label="Close"
                onClick={() => setActiveId(null)}
                className="absolute right-5 top-5 flex h-8 w-8 items-center justify-center rounded-full border border-border hover:border-accent"
              >
                <X className="h-4 w-4" />
              </button>
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10 text-accent">
                <Icon name={active.icon} className="h-6 w-6" />
              </div>
              <span
                className={`mt-5 inline-block rounded-full px-3 py-1 text-xs font-medium ${badgeStyles[active.badge]}`}
              >
                {active.badge}
              </span>
              <h3 className="mt-3 text-2xl font-semibold">{active.name}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {active.description}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
