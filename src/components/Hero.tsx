"use client";

import { motion, useReducedMotion } from "framer-motion";
import { site } from "@/data/content";
import { CircuitCanvas } from "./CircuitCanvas";
import { fadeUp, staggerContainer } from "@/lib/motion";

export function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 pt-20 md:px-12">
      <CircuitCanvas />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-background/30 to-background" />

      <motion.div
        className="relative z-10 mx-auto max-w-4xl text-center"
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        transition={reduceMotion ? { duration: 0.01 } : undefined}
      >
        <motion.div variants={fadeUp} className="mb-6 inline-flex">
          <span className="rounded-full border border-accent-violet/40 bg-accent-violet/10 px-4 py-1.5 font-mono text-xs tracking-wide text-accent-violet">
            Catch me at ICML 2026
          </span>
        </motion.div>

        <motion.h1
          variants={fadeUp}
          className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl"
        >
          {site.name}
        </motion.h1>

        <motion.p
          variants={fadeUp}
          className="mt-4 text-lg text-muted sm:text-xl md:text-2xl"
        >
          <span className="gradient-text font-medium">{site.tagline}</span>
        </motion.p>

        <motion.p
          variants={fadeUp}
          className="mx-auto mt-6 max-w-2xl text-sm leading-relaxed text-muted md:text-base"
        >
          Studying when LLMs reason reliably, when they don&apos;t, and which
          internal circuits drive each — through distributional benchmarks and
          causal interventions.
        </motion.p>

        <motion.div
          variants={fadeUp}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <a
            href="#research"
            className="rounded-lg bg-accent-violet px-6 py-2.5 font-mono text-sm font-medium text-white transition-transform hover:scale-105 hover:bg-accent-violet/90"
          >
            View Research
          </a>
          <a
            href={site.github}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg border border-card-border px-6 py-2.5 font-mono text-sm text-foreground transition-colors hover:border-accent-cyan hover:text-accent-cyan"
          >
            GitHub
          </a>
        </motion.div>
      </motion.div>

      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={reduceMotion ? {} : { y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <a href="#research" className="font-mono text-xs text-muted hover:text-foreground">
          scroll ↓
        </a>
      </motion.div>
    </section>
  );
}
