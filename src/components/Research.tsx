"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { site, type Paper, type VenueStatus } from "@/data/content";
import { SectionWrapper } from "./SectionWrapper";
import { fadeUp, staggerContainer } from "@/lib/motion";

const statusStyles: Record<
  VenueStatus,
  { label: string; className: string }
> = {
  accepted: {
    label: "Accepted",
    className: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30",
  },
  "under-review": {
    label: "Under Review",
    className: "bg-amber-500/15 text-amber-400 border-amber-500/30",
  },
  ongoing: {
    label: "Ongoing",
    className: "bg-accent-cyan/15 text-accent-cyan border-accent-cyan/30",
  },
};

function AuthorList({ authors }: { authors: string[] }) {
  return (
    <p className="text-sm text-muted">
      {authors.map((author, i) => {
        const isSelf =
          author.toLowerCase().includes("kuchhal") ||
          author.startsWith("D Kuchhal");
        return (
          <span key={author}>
            {i > 0 && ", "}
            <span className={isSelf ? "font-semibold text-foreground" : ""}>
              {author}
            </span>
          </span>
        );
      })}
    </p>
  );
}

function PaperCard({ paper }: { paper: Paper }) {
  const [expanded, setExpanded] = useState(false);
  const badge = statusStyles[paper.status];

  return (
    <motion.article
      variants={fadeUp}
      className="glow-border rounded-xl border border-card-border bg-card p-6 transition-colors hover:border-accent-violet/30"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          <span
            className={`rounded-full border px-2.5 py-0.5 font-mono text-xs ${badge.className}`}
          >
            {badge.label}
          </span>
          <span className="rounded-full border border-card-border px-2.5 py-0.5 font-mono text-xs text-muted">
            {paper.venue} {paper.year}
          </span>
        </div>
      </div>

      <h3 className="mt-4 text-lg font-semibold leading-snug md:text-xl">
        {paper.title}
      </h3>

      <div className="mt-2">
        <AuthorList authors={paper.authors} />
      </div>

      <ul className="mt-4 space-y-2">
        {paper.contributions.map((c) => (
          <li key={c} className="flex gap-2 text-sm text-muted">
            <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent-violet" />
            {c}
          </li>
        ))}
      </ul>

      {paper.links && paper.links.length > 0 && (
        <div className="mt-4 flex gap-3">
          {paper.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-xs text-accent-cyan hover:underline"
            >
              {link.label} →
            </a>
          ))}
        </div>
      )}

      <button
        type="button"
        onClick={() => setExpanded(!expanded)}
        className="mt-4 font-mono text-xs text-accent-violet hover:underline"
        aria-expanded={expanded}
      >
        {expanded ? "Hide abstract" : "Read abstract"}
      </button>

      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <p className="mt-3 border-t border-card-border pt-3 text-sm leading-relaxed text-muted">
              {paper.abstract}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.article>
  );
}

export function Research() {
  return (
    <SectionWrapper id="research">
      <div className="mx-auto max-w-6xl">
        <p className="font-mono text-xs uppercase tracking-widest text-accent-cyan">
          Publications
        </p>
        <h2 className="mt-2 text-3xl font-bold md:text-4xl">Research</h2>
        <p className="mt-3 max-w-2xl text-muted">
          From interpretable ML for molecular science to benchmarking and
          mechanistically dissecting LLM reasoning.
        </p>

        <motion.div
          className="mt-10 grid gap-6"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
        >
          {site.papers.map((paper) => (
            <PaperCard key={paper.id} paper={paper} />
          ))}
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
