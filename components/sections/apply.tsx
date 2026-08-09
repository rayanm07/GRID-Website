"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, ExternalLink } from "lucide-react";
import { applicationLink, applicationEmbedLink } from "@/constants/config";
import MagneticButton from "@/components/ui/magnetic-button";
import Reveal from "@/components/ui/reveal";

export default function Apply() {
  const [embedFailed, setEmbedFailed] = useState(false);

  return (
    <section id="apply" className="relative py-28">
      <div className="mx-auto max-w-4xl px-6 lg:px-8">
        <Reveal className="relative overflow-hidden rounded-3xl border border-border bg-surface px-8 py-16 text-center sm:px-16">
          <div
            aria-hidden="true"
            className="absolute -top-24 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-accent/20 blur-[100px]"
          />
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="relative"
          >
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              Ready to build with us?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base text-muted">
              Applications are open. Fill out the form below or open it in a new tab.
            </p>
            <div className="mt-8 flex justify-center">
              <MagneticButton
                href={applicationLink}
                target="_blank"
                rel="noopener noreferrer"
                ariaLabel="Apply to G.R.I.D now"
              >
                Apply Now
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </MagneticButton>
            </div>
          </motion.div>
        </Reveal>

        <Reveal delay={0.15} className="mt-10 overflow-hidden rounded-2xl border border-border">
          {!embedFailed ? (
            <iframe
              src={applicationEmbedLink}
              title="G.R.I.D Application Form"
              className="h-[900px] w-full bg-white"
              loading="lazy"
              onError={() => setEmbedFailed(true)}
            >
              Loading application form…
            </iframe>
          ) : (
            <div className="flex flex-col items-center gap-4 px-6 py-16 text-center">
              <p className="text-sm text-muted">
                The embedded form couldn&apos;t load. Open it directly instead:
              </p>
              <a
                href={applicationLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold text-accent"
              >
                Open Application Form <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          )}
        </Reveal>
      </div>
    </section>
  );
}
