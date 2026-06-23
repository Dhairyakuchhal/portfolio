"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";

const TOKENS = [
  "Let",
  "us",
  "solve",
  "step",
  "by",
  "step",
  ":",
  "If",
  "3x",
  "+",
  "7",
  "=",
  "22",
  "then",
  "x",
  "=",
  "?",
];

// Precomputed attention patterns per hovered token (synthetic, illustrative)
function generateAttention(hoveredIdx: number): number[] {
  return TOKENS.map((_, i) => {
    const dist = Math.abs(i - hoveredIdx);
    const base = Math.exp(-dist * 0.45);
    const reasoningBoost =
      ["solve", "step", "If", "3x", "7", "22", "x"].includes(TOKENS[i])
        ? 0.15
        : 0;
    const selfBoost = i === hoveredIdx ? 0.35 : 0;
    return Math.min(1, base + reasoningBoost + selfBoost);
  });
}

export function AttentionVisualizer() {
  const [hoveredIdx, setHoveredIdx] = useState(8);
  const weights = useMemo(() => generateAttention(hoveredIdx), [hoveredIdx]);

  return (
    <div className="rounded-xl border border-card-border bg-card p-5">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="font-mono text-sm font-medium text-accent-cyan">
          Attention Head Visualizer
        </h3>
        <span className="font-mono text-xs text-muted">Layer 18 · Head 4</span>
      </div>

      <p className="mb-4 text-xs text-muted">
        Hover a token to see synthetic attention weights over a reasoning prompt.
        Inspired by circuit-tracing work in MindGraph.
      </p>

      <div className="flex flex-wrap gap-1.5">
        {TOKENS.map((token, i) => {
          const w = weights[i];
          const intensity = Math.round(w * 255);
          return (
            <motion.button
              key={`${token}-${i}`}
              type="button"
              onMouseEnter={() => setHoveredIdx(i)}
              onFocus={() => setHoveredIdx(i)}
              className="rounded px-2 py-1 font-mono text-xs transition-colors focus:outline-none focus:ring-1 focus:ring-accent-violet"
              style={{
                backgroundColor: `rgba(139, 92, 246, ${w * 0.7})`,
                color: intensity > 140 ? "#fff" : "#d4d4d8",
              }}
              animate={{ scale: i === hoveredIdx ? 1.08 : 1 }}
              transition={{ duration: 0.15 }}
            >
              {token}
            </motion.button>
          );
        })}
      </div>

      <div className="mt-5">
        <div className="mb-2 flex justify-between font-mono text-xs text-muted">
          <span>Attention distribution</span>
          <span>
            query: &quot;{TOKENS[hoveredIdx]}&quot;
          </span>
        </div>
        <div className="flex h-8 items-end gap-px overflow-hidden rounded bg-background">
          {weights.map((w, i) => (
            <motion.div
              key={i}
              className="flex-1 bg-gradient-to-t from-accent-violet to-accent-cyan"
              animate={{ height: `${w * 100}%` }}
              transition={{ duration: 0.2 }}
              title={`${TOKENS[i]}: ${(w * 100).toFixed(0)}%`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
