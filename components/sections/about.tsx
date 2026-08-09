"use client";

import { motion } from "framer-motion";
import { siteConfig } from "@/constants/config";
import Reveal from "@/components/ui/reveal";

const letters = [
  { letter: "G", word: "Group" },
  { letter: "R", word: "of Research" },
  { letter: "I", word: "and Innovative" },
  { letter: "D", word: "Development" },
];

export default function About() {
  return (
    <section id="about" className="relative py-28">
      <div className="mx-auto max-w-5xl px-6 lg:px-8">
        <Reveal className="mx-auto max-w-3xl text-center">
          <span className="mb-3 inline-block rounded-full border border-border px-3 py-1 text-xs font-medium tracking-wide text-accent">
            What is {siteConfig.name}?
          </span>
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            A society built for students who build.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted">
            {siteConfig.description}
          </p>
        </Reveal>

        <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {letters.map((item, i) => (
            <motion.div
              key={item.letter}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ y: -6 }}
              className="glass rounded-2xl px-4 py-8 text-center"
            >
              <div className="text-4xl font-bold text-gradient">{item.letter}</div>
              <div className="mt-2 text-xs text-muted sm:text-sm">{item.word}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
