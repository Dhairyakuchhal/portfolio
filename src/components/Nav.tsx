"use client";

import { motion, useReducedMotion } from "framer-motion";
import { navLinks, site } from "@/data/content";

export function Nav() {
  const reduceMotion = useReducedMotion();

  return (
    <motion.nav
      className="fixed top-0 left-0 right-0 z-50 border-b border-card-border/60 bg-background/80 backdrop-blur-md"
      initial={reduceMotion ? false : { y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4 }}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 md:px-12">
        <a
          href="#"
          className="font-mono text-sm font-medium tracking-tight text-foreground hover:text-accent-cyan transition-colors"
        >
          dk
        </a>
        <div className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-mono text-xs uppercase tracking-wider text-muted hover:text-accent-violet transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>
        <a
          href={`mailto:${site.email}`}
          className="font-mono text-xs text-accent-cyan hover:underline"
        >
          contact
        </a>
      </div>
    </motion.nav>
  );
}
