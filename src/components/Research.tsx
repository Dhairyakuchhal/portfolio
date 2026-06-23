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
    className: "bg-emerald-600/10 text-emerald-700 border-emerald-600/30",
  },
  "under-review": {
    label: "Under Review",
    className: "bg-amber-600/10 text-amber-700 border-amber-600/30",
  },
  ongoing: {
    label: "Ongoing",
    className: "bg-accent-soft/10 text-accent-soft border-accent-soft/30",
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
      className="card-raised rounded-2xl border border-card-border bg-card p-6 transition-colors hover:border-accent/40"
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

      <h3 className="mt-4 font-display text-xl leading-snug md:text-2xl">
        {paper.title}
      </h3>

      <div className="mt-2">
        <AuthorList authors={paper.authors} />
      </div>

      <ul className="mt-4 space-y-2">
        {paper.contributions.map((c) => (
          <li key={c} className="flex gap-2 text-sm text-muted">
            <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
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
              className="font-mono text-xs text-accent-soft hover:underline"
            >
              {link.label} →
            </a>
          ))}
        </div>
      )}

      <button
        type="button"
        onClick={() => setExpanded(!expanded)}
        className="mt-4 font-mono text-xs text-accent hover:underline"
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
        <div className="flex items-center gap-3">
          <span className="h-px w-8 accent-rule" />
          <p className="font-mono text-xs uppercase tracking-widest text-accent">
            Publications
          </p>
        </div>
        <h2 className="mt-3 font-display text-4xl md:text-5xl">Research</h2>
        <p className="mt-3 max-w-2xl text-muted">
          From interpretable ML for molecular science to benchmarking LLM
          reasoning stability at scale.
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
