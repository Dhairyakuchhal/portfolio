"use client";

import { useEffect, useRef, useState } from "react";
import {
  forceCenter,
  forceLink,
  forceManyBody,
  forceSimulation,
  type Simulation,
  type SimulationLinkDatum,
  type SimulationNodeDatum,
} from "d3-force";

interface GraphNode extends SimulationNodeDatum {
  id: string;
  label: string;
  type: "stable" | "unstable" | "neutral";
  description: string;
}

interface GraphLink extends SimulationLinkDatum<GraphNode> {
  stability: "stable" | "unstable" | "neutral";
}

const NODES: GraphNode[] = [
  {
    id: "input",
    label: "Input Parse",
    type: "neutral",
    description: "Token embedding & positional encoding",
  },
  {
    id: "cot",
    label: "CoT Scaffold",
    type: "stable",
    description: "Chain-of-thought template activation",
  },
  {
    id: "arith",
    label: "Arith Circuit",
    type: "stable",
    description: "Head cluster for numeric manipulation",
  },
  {
    id: "self-check",
    label: "Self-Check",
    type: "unstable",
    description: "High-variance verification pathway",
  },
  {
    id: "shortcut",
    label: "Shortcut Head",
    type: "unstable",
    description: "Direct answer without intermediate steps",
  },
  {
    id: "answer",
    label: "Answer Head",
    type: "neutral",
    description: "Final logits over vocabulary",
  },
  {
    id: "residual",
    label: "Residual Mix",
    type: "neutral",
    description: "Residual stream aggregation",
  },
];

const LINKS: GraphLink[] = [
  { source: "input", target: "cot", stability: "stable" },
  { source: "cot", target: "arith", stability: "stable" },
  { source: "arith", target: "answer", stability: "stable" },
  { source: "input", target: "shortcut", stability: "unstable" },
  { source: "shortcut", target: "answer", stability: "unstable" },
  { source: "cot", target: "self-check", stability: "unstable" },
  { source: "self-check", target: "answer", stability: "unstable" },
  { source: "input", target: "residual", stability: "neutral" },
  { source: "residual", target: "answer", stability: "neutral" },
];

const nodeColor: Record<GraphNode["type"], string> = {
  stable: "#34d399",
  unstable: "#f87171",
  neutral: "#06b6d4",
};

const linkColor: Record<GraphLink["stability"], string> = {
  stable: "rgba(52, 211, 153, 0.5)",
  unstable: "rgba(248, 113, 113, 0.5)",
  neutral: "rgba(161, 161, 170, 0.3)",
};

export function MindGraphDemo() {
  const svgRef = useRef<SVGSVGElement>(null);
  const simRef = useRef<Simulation<GraphNode, GraphLink> | null>(null);
  const [hovered, setHovered] = useState<GraphNode | null>(null);
  const [dimensions, setDimensions] = useState({ width: 500, height: 320 });

  useEffect(() => {
    const container = svgRef.current?.parentElement;
    if (!container) return;

    const observer = new ResizeObserver(([entry]) => {
      const { width } = entry.contentRect;
      setDimensions({ width: Math.max(width, 300), height: 320 });
    });
    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;

    const { width, height } = dimensions;

    const nodes: GraphNode[] = NODES.map((n) => ({ ...n }));
    const links: GraphLink[] = LINKS.map((l) => ({ ...l }));

    simRef.current?.stop();
    const simulation = forceSimulation(nodes)
      .force(
        "link",
        forceLink<GraphNode, GraphLink>(links)
          .id((d) => d.id)
          .distance(90)
          .strength(0.6),
      )
      .force("charge", forceManyBody().strength(-280))
      .force("center", forceCenter(width / 2, height / 2))
      .alpha(0.8);

    simRef.current = simulation;

    while (svg.firstChild) svg.removeChild(svg.firstChild);

    const linkGroup = document.createElementNS("http://www.w3.org/2000/svg", "g");
    const nodeGroup = document.createElementNS("http://www.w3.org/2000/svg", "g");
    svg.appendChild(linkGroup);
    svg.appendChild(nodeGroup);

    const linkEls = links.map((link) => {
      const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
      line.setAttribute("stroke", linkColor[link.stability]);
      line.setAttribute("stroke-width", link.stability === "neutral" ? "1" : "2");
      linkGroup.appendChild(line);
      return { el: line, link };
    });

    const nodeEls = nodes.map((node) => {
      const g = document.createElementNS("http://www.w3.org/2000/svg", "g");
      g.style.cursor = "pointer";

      const circle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
      circle.setAttribute("r", "18");
      circle.setAttribute("fill", nodeColor[node.type]);
      circle.setAttribute("fill-opacity", "0.25");
      circle.setAttribute("stroke", nodeColor[node.type]);
      circle.setAttribute("stroke-width", "2");

      const text = document.createElementNS("http://www.w3.org/2000/svg", "text");
      text.setAttribute("text-anchor", "middle");
      text.setAttribute("dy", "32");
      text.setAttribute("fill", "#a1a1aa");
      text.setAttribute("font-size", "10");
      text.setAttribute("font-family", "var(--font-ibm-plex-mono), monospace");
      text.textContent = node.label;

      g.appendChild(circle);
      g.appendChild(text);
      nodeGroup.appendChild(g);

      g.addEventListener("mouseenter", () => setHovered(node));
      g.addEventListener("mouseleave", () => setHovered(null));

      return { el: g, circle, node };
    });

    simulation.on("tick", () => {
      linkEls.forEach(({ el, link }) => {
        const s = link.source as GraphNode;
        const t = link.target as GraphNode;
        el.setAttribute("x1", String(s.x ?? 0));
        el.setAttribute("y1", String(s.y ?? 0));
        el.setAttribute("x2", String(t.x ?? 0));
        el.setAttribute("y2", String(t.y ?? 0));
      });

      nodeEls.forEach(({ el, node }) => {
        el.setAttribute("transform", `translate(${node.x ?? 0},${node.y ?? 0})`);
      });
    });

    return () => {
      simulation.stop();
    };
  }, [dimensions]);

  return (
    <div className="rounded-xl border border-card-border bg-card p-5">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="font-mono text-sm font-medium text-accent-violet">
          MindGraph — Reasoning Circuits
        </h3>
        <div className="flex gap-3 font-mono text-xs text-muted">
          <span className="flex items-center gap-1">
            <span className="inline-block h-2 w-2 rounded-full bg-emerald-400" />
            stable
          </span>
          <span className="flex items-center gap-1">
            <span className="inline-block h-2 w-2 rounded-full bg-red-400" />
            unstable
          </span>
        </div>
      </div>

      <p className="mb-3 text-xs text-muted">
        Interactive graph of hypothesized reasoning pathways. Hover nodes to inspect
        circuit roles — stable paths vs. high-variance shortcuts.
      </p>

      <div className="relative overflow-hidden rounded-lg bg-background">
        <svg
          ref={svgRef}
          width={dimensions.width}
          height={dimensions.height}
          className="w-full"
        />
        {hovered && (
          <div className="absolute bottom-2 left-2 right-2 rounded border border-card-border bg-card/95 px-3 py-2 backdrop-blur-sm">
            <p className="font-mono text-xs font-medium text-foreground">
              {hovered.label}
            </p>
            <p className="mt-0.5 text-xs text-muted">{hovered.description}</p>
          </div>
        )}
      </div>
    </div>
  );
}
