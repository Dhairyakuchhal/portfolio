export type VenueStatus = "accepted" | "under-review" | "ongoing";

export type ProjectCategory = "Systems" | "ML" | "Games" | "Web";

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

export interface CurrentWork {
  id: string;
  title: string;
  tagline: string;
  description: string;
  highlights: string[];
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
  currentWork: CurrentWork;
  papers: Paper[];
  projects: Project[];
}

export const site: SiteContent = {
  name: "Dhairya Kuchhal",
  tagline: "LLM Reasoning, Evaluation & AI for Science",
  email: "cs5240396@cse.iitd.ac.in",
  github: "https://github.com/Dhairyakuchhal",
  linkedin: "https://www.linkedin.com/in/dhairya-kuchhal",
  bio: "B.Tech + M.Tech in Computer Science at IIT Delhi. I work on how large language models reason — when outputs are stable, when they aren't, and how to measure that rigorously. My research spans distributional evaluation of reasoning (ReasonBENCH), interpretable ML for molecular science (DISSOLVR), and building hard benchmarks for AI coding agents (Repo Resurrection).",
  researchInterests: [
    "LLM reasoning & evaluation",
    "AI coding agents & benchmarks",
    "Interpretable ML",
    "AI for Science",
  ],
  currentRole:
    "ML Research Intern at CLAN, Aarhus University (Prof. Akhil Arora) — studying reasoning stability and graph-based analysis of model behavior.",
  education:
    "B.Tech + M.Tech (Integrated Dual Degree), Computer Science & Engineering, IIT Delhi · CGPA 8.407/10 · Dept. Rank 20",
  currentWork: {
    id: "repo-resurrection",
    title: "Repo Resurrection",
    tagline: "A new benchmark for AI coding agents — in progress",
    description:
      "Can an AI coding agent rebuild a real software project from its specification alone, without ever seeing the original code? I'm building a benchmark and evaluation harness to answer that rigorously and at scale. Full methodology and results are coming with the paper.",
    highlights: [
      "Measures genuine engineering ability, not memorisation of public code.",
      "Behaviour-based scoring against held-out tests the agent never sees.",
      "Reproducible, isolated evaluation across multiple agents and models.",
    ],
  },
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
        "MindGraph: Graph-Based Analysis of LLM Reasoning Patterns",
      authors: ["D Kuchhal", "V Ramani", "H Arora", "A Arora"],
      venue: "Ongoing",
      status: "ongoing",
      year: "2026",
      contributions: [
        "Graph-based representation of reasoning trajectories across prompts and model families.",
        "Comparing stable vs. unstable reasoning paths surfaced by ReasonBENCH.",
        "Linking distributional evaluation findings to structural hypotheses about model behaviour.",
      ],
      abstract:
        "MindGraph represents LLM reasoning as graphs where nodes capture intermediate reasoning states and edges capture transitions during multi-step problem solving. The goal is to connect distributional instability — measured at scale in ReasonBENCH — with recurring structural patterns in how models execute reasoning tasks.",
    },
  ],
  projects: [
    {
      id: "repo-resurrection",
      title: "Repo Resurrection — Agent Benchmark",
      category: "ML",
      description:
        "A benchmark for evaluating whether AI coding agents can rebuild real software from its spec alone. Work in progress — details under wraps pre-publication.",
      highlights: [
        "Behaviour-based scoring in an isolated, reproducible harness.",
        "Designed to separate real engineering ability from code memorisation.",
      ],
      tech: ["Python", "Docker", "LLM Agents"],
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
      id: "jira",
      title: "Jira-like Task Management System",
      category: "Web",
      description:
        "Full-stack task platform with projects, tasks, comments, RBAC, and a full audit log of user actions.",
      highlights: [
        "RESTful APIs over a normalised Postgres schema with multi-statement transactions.",
        "Auth, membership, and archival workflows with consistency guarantees.",
      ],
      tech: ["React", "Express", "PostgreSQL", "Prisma"],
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
      id: "scrabble",
      title: "Scrabble Game Engine",
      category: "Games",
      description:
        "Agent with fast legal move generation and depth-limited search balancing immediate score against rack value.",
      highlights: [
        "95%+ speedup over brute-force via GADDAG trie indexing.",
        "Rack-evaluation heuristics for long-term tile value.",
      ],
      tech: ["C++", "GADDAG", "Search"],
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
    {
      id: "reason-trace",
      title: "ReasonTrace",
      category: "ML",
      description:
        "Interactive visualizer that renders LLM chain-of-thought reasoning as navigable directed graphs with branching, backtracking, and dead-end detection.",
      highlights: [
        "Parses CoT outputs from multiple models into a unified graph IR with step-level semantic similarity edges.",
        "Side-by-side model comparison mode revealing structural divergence points in reasoning chains.",
      ],
      tech: ["Python", "React", "D3.js", "PyTorch"],
      year: "2026",
    },
    {
      id: "contami-probe",
      title: "ContamiProbe",
      category: "ML",
      description:
        "Toolkit that detects benchmark contamination in LLMs by probing memorization signals — completion likelihood spikes, verbatim continuation rates, and ordering biases.",
      highlights: [
        "Four detection methods: canary insertion, perturbation sensitivity, n-gram completion, membership inference.",
        "Per-question contamination risk scores with confidence intervals for any HuggingFace benchmark.",
      ],
      tech: ["Python", "PyTorch", "HuggingFace Transformers", "NumPy"],
      year: "2026",
    },
    {
      id: "sae-playground",
      title: "SAE Playground",
      category: "ML",
      description:
        "Lightweight web app for exploring and steering sparse autoencoder features in small language models, showing how activating or suppressing features changes generation in real time.",
      highlights: [
        "Real-time feature activation heatmap over generated tokens with top-k feature attribution per position.",
        "Steering slider UI: blend feature directions and observe output distribution shifts live.",
      ],
      tech: ["Python", "React", "PyTorch", "WebSocket"],
      year: "2026",
    },
  ],
};

export const navLinks = [
  { label: "Current", href: "#current" },
  { label: "Research", href: "#research" },
  { label: "Projects", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];
