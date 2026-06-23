"use client";

import { motion, useReducedMotion } from "framer-motion";
import { site } from "@/data/content";
import { CircuitCanvas } from "./CircuitCanvas";
import { fadeUp, staggerContainer } from "@/lib/motion";

export function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 pt-20 md:px-12">
      <div className="paper-grid pointer-events-none absolute inset-0 opacity-70" />
      <CircuitCanvas />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-background/20 via-transparent to-background" />

      <motion.div
        className="relative z-10 mx-auto max-w-4xl text-center"
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        transition={reduceMotion ? { duration: 0.01 } : undefined}
      >
        <motion.div variants={fadeUp} className="mb-8 inline-flex">
          <span className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent-wash px-4 py-1.5 font-mono text-xs tracking-wide text-accent">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            Catch me at ICML 2026
          </span>
        </motion.div>

        <motion.h1
          variants={fadeUp}
          className="font-display text-5xl leading-[1.05] tracking-tight sm:text-6xl md:text-7xl lg:text-8xl"
        >
          {site.name}
        </motion.h1>

        <motion.p
          variants={fadeUp}
          className="mx-auto mt-6 max-w-2xl font-display text-xl italic text-accent sm:text-2xl"
        >
          {site.tagline}
        </motion.p>

        <motion.p
          variants={fadeUp}
          className="mx-auto mt-6 max-w-2xl text-sm leading-relaxed text-muted md:text-base"
        >
          Benchmarking how language models reason, building rigorous evaluations
          for coding agents, and interpretable ML for scientific discovery.
        </motion.p>

        <motion.div
          variants={fadeUp}
          className="mt-10 flex flex-wrap items-center justify-center gap-3"
        >
          <a
            href="#current"
            className="rounded-full bg-accent px-6 py-2.5 font-mono text-sm font-medium text-background transition-transform hover:-translate-y-0.5"
          >
            Current Work
          </a>
          <a
            href="#research"
            className="rounded-full border border-card-border bg-card px-6 py-2.5 font-mono text-sm text-foreground transition-colors hover:border-accent hover:text-accent"
          >
            Research
          </a>
          <a
            href={site.github}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-card-border bg-card px-6 py-2.5 font-mono text-sm text-foreground transition-colors hover:border-accent-soft hover:text-accent-soft"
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
        <a
          href="#current"
          className="font-mono text-xs text-muted hover:text-foreground"
        >
          scroll ↓
        </a>
      </motion.div>
    </section>
  );
}
