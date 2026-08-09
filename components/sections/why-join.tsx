"use client";

import { motion } from "framer-motion";
import { whyJoinCards } from "@/constants/config";
import { Icon } from "@/components/ui/icon-map";
import SectionHeading from "@/components/ui/section-heading";

export default function WhyJoin() {
  return (
    <section id="why-join" className="relative py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          eyebrow="Why Join"
          title="Why Join GRID?"
          description="A community that pushes you to learn, build, and lead."
        />

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {whyJoinCards.map((card, i) => (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.1 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="group relative overflow-hidden rounded-2xl border border-border bg-surface p-7 transition-colors hover:border-accent/60"
            >
              <div
                aria-hidden="true"
                className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-accent/10 blur-2xl transition-transform duration-500 group-hover:scale-150"
              />
              <div className="relative flex h-11 w-11 items-center justify-center rounded-xl bg-accent/10 text-accent">
                <Icon name={card.icon} className="h-5 w-5" />
              </div>
              <h3 className="relative mt-5 text-lg font-semibold">{card.title}</h3>
              <p className="relative mt-2 text-sm leading-relaxed text-muted">
                {card.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
