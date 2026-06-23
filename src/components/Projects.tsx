"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { site, type ProjectCategory } from "@/data/content";
import { SectionWrapper } from "./SectionWrapper";
import { fadeUp, staggerContainer } from "@/lib/motion";

const categories: (ProjectCategory | "All")[] = [
  "All",
  "Systems",
  "ML",
  "Web",
  "Games",
];

export function Projects() {
  const [filter, setFilter] = useState<ProjectCategory | "All">("All");

  const filtered =
    filter === "All"
      ? site.projects
      : site.projects.filter((p) => p.category === filter);

  return (
    <SectionWrapper id="projects">
      <div className="mx-auto max-w-6xl">
        <div className="flex items-center gap-3">
          <span className="h-px w-8 accent-rule" />
          <p className="font-mono text-xs uppercase tracking-widest text-accent">
            Engineering
          </p>
        </div>
        <h2 className="mt-3 font-display text-4xl md:text-5xl">Projects</h2>
        <p className="mt-3 max-w-2xl text-muted">
          Systems, benchmarks, and algorithms — from sandboxed agent evals to
          low-latency C++ engines.
        </p>

        <div className="mt-8 flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              className={`rounded-full border px-4 py-1.5 font-mono text-xs transition-colors ${
                filter === cat
                  ? "border-accent bg-accent text-background"
                  : "border-card-border bg-card text-muted hover:border-accent hover:text-accent"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <motion.div
          key={filter}
          className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
        >
          {filtered.map((project) => (
            <motion.article
              key={project.id}
              variants={fadeUp}
              className="card-raised flex flex-col rounded-2xl border border-card-border bg-card p-5 transition-colors hover:border-accent/40"
            >
              <div className="flex items-start justify-between gap-2">
                <h3 className="font-display text-lg leading-snug">
                  {project.title}
                </h3>
                <span className="shrink-0 font-mono text-xs text-muted">
                  {project.year}
                </span>
              </div>

              <span className="mt-2 inline-block w-fit rounded border border-card-border px-2 py-0.5 font-mono text-xs text-muted">
                {project.category}
              </span>

              <p className="mt-3 flex-1 text-sm text-muted">
                {project.description}
              </p>

              <ul className="mt-3 space-y-1">
                {project.highlights.map((h) => (
                  <li key={h} className="text-xs text-muted">
                    · {h}
                  </li>
                ))}
              </ul>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded bg-background px-2 py-0.5 font-mono text-xs text-accent-soft"
                  >
                    {t}
                  </span>
                ))}
              </div>

              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 font-mono text-xs text-accent hover:underline"
                >
                  View on GitHub →
                </a>
              )}
            </motion.article>
          ))}
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
