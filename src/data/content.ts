export type VenueStatus = "accepted" | "under-review" | "ongoing";

export type ProjectCategory = "Systems" | "ML" | "Games";

export interface Paper {
  id: string;
  title: string;
  authors: string[];
  venue: string;
  status: VenueStatus;
  year: string;
  contributions: string[];
  abstract: string;
  links?: { label: string; href: string }[];
}

export interface Project {
  id: string;
  title: string;
  category: ProjectCategory;
  description: string;
  highlights: string[];
  tech: string[];
  github?: string;
  year: string;
}

export interface SiteContent {
  name: string;
  tagline: string;
  email: string;
  github: string;
  linkedin: string;
  bio: string;
  researchInterests: string[];
  currentRole: string;
  education: string;
  papers: Paper[];
  projects: Project[];
}

export const site: SiteContent = {
  name: "Dhairya Kuchhal",
  tagline: "Reasoning & Mechanistic Interpretability of LLMs",
  email: "cs5240396@cse.iitd.ac.in",
  github: "https://github.com/Dhairyakuchhal",
  linkedin: "https://www.linkedin.com/in/dhairya-kuchhal",
  bio: "B.Tech + M.Tech in Computer Science at IIT Delhi. I study how large language models reason — when they are stable, when they fail, and which internal circuits drive each behavior. My work spans distributional evaluation of reasoning (ReasonBENCH), causal interventions on model internals (MindGraph), and interpretable ML for scientific discovery (DISSOLVR).",
  researchInterests: [
    "Causal interventions in LLMs",
    "Graph-based analysis of reasoning",
    "Mechanistic interpretability",
    "AI for Science",
  ],
  currentRole:
    "ML Research Intern at CLAN, Aarhus University (Prof. Akhil Arora) — designing causal interventions to identify circuits responsible for stable vs. unstable reasoning patterns.",
  education:
    "B.Tech + M.Tech (Integrated Dual Degree), Computer Science & Engineering, IIT Delhi · CGPA 8.407/10 · Dept. Rank 20",
  papers: [
    {
      id: "dissolvr",
      title:
        "DISSOLVR: An Interpretable and Fast Framework for Aqueous and Organic Solubility Prediction",
      authors: [
        "D Kuchhal",
        "V Ramani",
        "H Arora",
        "Sayan Ranu",
        "T Karmakar",
      ],
      venue: "ICML",
      status: "accepted",
      year: "2026",
      contributions: [
        "Physically-constrained GBDT with 176 descriptors and cross-attention solute–solvent coupling; SOTA at the aleatoric limit across ESOL, AqSolDB, and BigSolDB 2.0.",
        "6-stage LLM-augmented explainer translating SHAP values into grounded chemical narratives; validated by 22 expert chemists.",
        "O(T N KL) training via oblivious trees — up to 7.8× inference speedups and 81× parameter reduction vs. deep models.",
      ],
      abstract:
        "We present DISSOLVR, an interpretable gradient-boosted framework for solubility prediction that couples solute and solvent representations through cross-attention over RDKit descriptors. The model achieves state-of-the-art accuracy near the aleatoric floor on three major benchmarks while remaining orders of magnitude smaller than deep alternatives. A six-stage LLM-augmented pipeline converts SHAP attributions into chemically grounded explanations, improving expert trust in model predictions.",
      links: [
        {
          label: "Code",
          href: "https://github.com/Dhairyakuchhal/fastsolv",
        },
      ],
    },
    {
      id: "sc3",
      title: "SC3: The Multi-Solvent Solubility Challenge and Benchmark",
      authors: [
        "V Ramani",
        "H Arora",
        "D Kuchhal",
        "S Tatarin",
        "L Krasnov",
        "Sayan Ranu",
        "T Karmakar",
      ],
      venue: "NeurIPS",
      status: "under-review",
      year: "2026",
      contributions: [
        "Curated 101,535 reproducible measurements; defined aleatoric floor ε = 0.106 log S (6× tighter than prior estimates).",
        "Evaluated 31 models — GBDTs with RDKit descriptors remain SOTA; power-law scaling shows residual error as bottleneck.",
        "QM-pretraining yields 5–20× data-efficiency improvement over purely data-driven baselines.",
      ],
      abstract:
        "SC3 introduces a large-scale, multi-solvent solubility benchmark with standardized noise-normalised Z-RMSE metrics. Through systematic evaluation of 31 model families, we establish that tree-based methods with molecular descriptors remain competitive with deep learning at scale, while quantum-mechanics pretraining dramatically improves sample efficiency.",
    },
    {
      id: "reasonbench",
      title: "ReasonBENCH: Benchmarking the (In)Stability of LLM Reasoning",
      authors: [
        "N Potamitis",
        "V Ramani",
        "H Arora",
        "D Kuchhal",
        "L Klein",
        "A Arora",
      ],
      venue: "EMNLP",
      status: "under-review",
      year: "2026",
      contributions: [
        "Suite recording 30 trials across 12 models and 10 reasoning strategies; two-component noise taxonomy (Global vs. Run).",
        "Variance persists under greedy decoding (T = 0) — models set the performance ceiling, strategies shift execution variance.",
        "Model scale and evaluator fidelity are the only reliable levers for variance reduction.",
      ],
      abstract:
        "ReasonBENCH systematically measures the distributional stability of LLM reasoning across models, prompts, and decoding strategies. We find that reasoning instability is not merely a sampling artifact: even at temperature zero, models exhibit substantial run-to-run variance. Our taxonomy separates global noise (across prompts) from run noise (within a fixed prompt), enabling targeted analysis of where and why reasoning fails.",
    },
    {
      id: "mindgraph",
      title:
        "MindGraph: Mechanistic Interpretation of LLM Reasoning Patterns using Graphs",
      authors: ["D Kuchhal", "V Ramani", "H Arora", "A Arora"],
      venue: "Ongoing",
      status: "ongoing",
      year: "2026",
      contributions: [
        "Graph-based representation of reasoning trajectories across model layers and heads.",
        "Causal interventions (activation patching, path ablation) to isolate circuits for stable vs. unstable reasoning.",
        "Bridges distributional findings from ReasonBENCH with mechanistic hypotheses about internal computation.",
      ],
      abstract:
        "MindGraph maps LLM reasoning into interpretable graph structures where nodes represent computational motifs (attention heads, MLP features, residual stream states) and edges capture information flow during multi-step reasoning. By combining graph analysis with causal interventions, we aim to identify the internal circuits that produce stable, reproducible reasoning versus fragile, high-variance execution paths.",
    },
  ],
  projects: [
    {
      id: "orderbook",
      title: "C++ Order Book Simulator",
      category: "Systems",
      description:
        "High-performance NSE market data replay engine reconstructing real-time order book state from UDP packet captures.",
      highlights: [
        "70% latency reduction vs. vector-based implementation via hash-indexed price levels.",
        "NSE MTBT protocol parsing with mmap I/O and cache-friendly hot paths.",
      ],
      tech: ["C++", "NSE MTBT", "mmap", "UDP"],
      year: "2026",
    },
    {
      id: "riscv",
      title: "Out-of-Order RISC-V Processor Simulator",
      category: "Systems",
      description:
        "Cycle-accurate OoO processor with Tomasulo's algorithm, ROB-based commit, and branch prediction.",
      highlights: [
        "Full pipeline: fetch, decode, execute, commit with precise exception handling.",
        "Reservation stations, RATs, ROBs, LSQs, and 2-bit saturating branch predictor.",
      ],
      tech: ["C++", "RISC-V", "Tomasulo", "Computer Architecture"],
      year: "2026",
    },
    {
      id: "ocaml-lang",
      title: "Functional Language & Abstract Machines",
      category: "Systems",
      description:
        "Toy functional language with lexer, parser, type checker, and multiple execution strategies.",
      highlights: [
        "Krivine (call-by-name) and SECD (call-by-value) abstract machine interpreters.",
        "Lambda calculus compilation to combinatory logic with stack-based evaluator.",
      ],
      tech: ["OCaml", "Lambda Calculus", "Type Systems"],
      year: "2026",
    },
    {
      id: "fastsolv",
      title: "fastsolv — Solubility Prediction Package",
      category: "ML",
      description:
        "Python package and web interface for fast, interpretable solubility prediction — companion to DISSOLVR.",
      highlights: [
        "End-to-end pipeline from SMILES input to SHAP-grounded explanations.",
        "Optimized inference for batch screening workflows.",
      ],
      tech: ["Python", "scikit-learn", "RDKit", "SHAP"],
      github: "https://github.com/Dhairyakuchhal/fastsolv",
      year: "2025",
    },
    {
      id: "uttt",
      title: "Ultimate Tic-Tac-Toe Engine",
      category: "Games",
      description:
        "MCTS agent achieving adaptive play in a highly combinatorial state space without hand-coded heuristics.",
      highlights: [
        "25k simulations/sec via bitboards, branchless code, and root-parallel MCTS.",
        "Tuned UCT coefficients for exploration–exploitation balance.",
      ],
      tech: ["C++", "MCTS", "Bitboards"],
      year: "2025",
    },
    {
      id: "tetris",
      title: "Tetris Bot — Genetic Algorithm",
      category: "Games",
      description:
        "Evolved heuristic Tetris agent clearing 200k+ lines through high-frequency bitboard simulation.",
      highlights: [
        "O(1) collision detection and move generation at scale.",
        "GA-evolved feature weights for hole depth, bumpiness, and line clears.",
      ],
      tech: ["C++", "Genetic Algorithms", "Bitboards"],
      year: "2025",
    },
  ],
};

export const navLinks = [
  { label: "Research", href: "#research" },
  { label: "Interactive", href: "#interactive" },
  { label: "Projects", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];
