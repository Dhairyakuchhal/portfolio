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

export interface NewsItem {
  date: string;
  text: string;
  link?: { label: string; href: string };
}

export interface Experience {
  id: string;
  role: string;
  period: string;
  organization: string;
  location: string;
  description: string;
}

export interface SiteContent {
  name: string;
  tagline: string;
  email: string;
  personalEmail?: string;
  github: string;
  linkedin: string;
  googleScholar: string;
  profileImage: string;
  bio: string;
  researchInterests: string[];
  currentRole: string;
  education: string;
  news: NewsItem[];
  experience: Experience[];
  papers: Paper[];
  projects: Project[];
}

export const site: SiteContent = {
  name: "Dhairya Kuchhal",
  tagline: "LLM Reasoning, Evaluation & AI for Science",
  email: "cs5240396@cse.iitd.ac.in",
  personalEmail: "kuchhaldhairya@gmail.com",
  github: "https://github.com/Dhairyakuchhal",
  linkedin: "https://www.linkedin.com/in/dhairya-kuchhal",
  googleScholar: "https://scholar.google.com/citations?user=DdWfV9gAAAAJ&hl=en",
  profileImage: "/profile.jpg",
  bio: "I am a B.Tech + M.Tech student in Computer Science and Engineering at the Indian Institute of Technology Delhi. My research focuses on how large language models reason — when outputs are stable, when they fail, and how to measure that rigorously. I work on distributional evaluation of LLM reasoning (ReasonBENCH), interpretable ML for molecular science (DISSOLVR, SC3), and benchmarks for AI coding agents. I am currently a Machine Learning Research Intern at CLAN, Aarhus University with Prof. Akhil Arora, working on graph-based analysis of reasoning patterns. Previously, I spent nearly a year at CCMB & DSIRe Labs, IIT Delhi with Dr. Tarak Karmakar and Prof. Sayan Ranu, where I led core contributions to DISSOLVR and the SC3 solubility benchmark. I also serve as Research Co-ordinator at ARIES (IIT Delhi's AI/ML club). I will be at ICML 2026 in Seoul — always happy to chat about reasoning, evaluation, or interpretable ML.",
  researchInterests: [
    "LLM reasoning & evaluation",
    "AI coding agents & benchmarks",
    "Interpretable ML",
    "AI for Science",
  ],
  currentRole:
    "ML Research Intern at CLAN, Aarhus University (Prof. Akhil Arora) — studying reasoning stability and graph-based analysis of model behavior.",
  education:
    "B.Tech + M.Tech (Integrated Dual Degree), Computer Science & Engineering, IIT Delhi · CGPA 8.41/10 · Dept. Rank 12",
  news: [
    {
      date: "Jun 26",
      text: 'DISSOLVR accepted at ICML 2026! Interpretable solubility prediction at the aleatoric limit with LLM-augmented chemical explanations.',
      link: {
        label: "ICML",
        href: "https://icml.cc/virtual/2026/poster/63766",
      },
    },
    {
      date: "Jun 26",
      text: "ReasonBENCH presented at the EIML Workshop @ ICML 2026 — benchmarking the instability of LLM reasoning across models and strategies.",
      link: {
        label: "arXiv",
        href: "https://arxiv.org/abs/2512.07795",
      },
    },
    {
      date: "May 26",
      text: "Starting ML Research Internship at CLAN, Aarhus University with Prof. Akhil Arora — MindGraph and reasoning stability.",
    },
    {
      date: "May 26",
      text: "Awarded Danish Data Science Academy Visitor Research Grant (15,000 DKK) for research at Aarhus University.",
    },
    {
      date: "Feb 26",
      text: 'SC3: The Multi-Solvent Solubility Challenge submitted — 101k+ measurements, 31 models benchmarked.',
      link: {
        label: "arXiv",
        href: "https://arxiv.org/abs/2606.07656",
      },
    },
    {
      date: "Jul 25",
      text: "Began ML Research Internship at CCMB & DSIRe Labs, IIT Delhi — led DISSOLVR pipeline design and SC3 benchmarking.",
    },
    {
      date: "Apr 24",
      text: "JEE Advanced 2024 — All India Rank 179 (CRL), 99.97 percentile in JEE Mains.",
    },
  ],
  experience: [
    {
      id: "aarhus",
      role: "ML Research Intern",
      period: "May 2026 – Jul 2026",
      organization: "CLAN, Aarhus University",
      location: "Aarhus, Denmark",
      description:
        "Working with Prof. Akhil Arora on MindGraph — graph-based analysis of LLM reasoning patterns. Studying reasoning stability, comparing stable vs. unstable execution paths, and linking distributional findings from ReasonBENCH to structural hypotheses about model behaviour.",
    },
    {
      id: "iitd",
      role: "ML Research Intern",
      period: "Jul 2025 – May 2026",
      organization: "CCMB & DSIRe Labs, IIT Delhi",
      location: "New Delhi, India",
      description:
        "Worked with Dr. Tarak Karmakar and Prof. Sayan Ranu. Led design and ablation of interpretable ML pipelines for DISSOLVR and SC3, including descriptor engineering, cross-attention solute–solvent modelling, and SHAP-based explanation generation. Owned end-to-end benchmarking against SOTA baselines and authored substantial portions of the ICML 2026 submission.",
    },
    {
      id: "aries",
      role: "Research Co-ordinator",
      period: "2025 – Present",
      organization: "ARIES (AI/ML Club), IIT Delhi",
      location: "New Delhi, India",
      description:
        "Led research initiatives and conducted ML workshops at Tryst'26 for freshers and external registrants.",
    },
  ],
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
      contributions: [],
      abstract: "",
      links: [
        {
          label: "ICML",
          href: "https://icml.cc/virtual/2026/poster/63766",
        },
        {
          label: "ChemRxiv",
          href: "https://chemrxiv.org/doi/10.26434/chemrxiv.15000014",
        },
        {
          label: "Code",
          href: "https://github.com/VanshRamani/Dissolvr",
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
      contributions: [],
      abstract: "",
      links: [
        {
          label: "arXiv",
          href: "https://arxiv.org/abs/2606.07656",
        },
        {
          label: "PDF",
          href: "https://arxiv.org/pdf/2606.07656",
        },
      ],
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
      venue: "EIML Workshop @ ICML",
      status: "accepted",
      year: "2026",
      contributions: [],
      abstract: "",
      links: [
        {
          label: "arXiv",
          href: "https://arxiv.org/abs/2512.07795",
        },
        {
          label: "Code",
          href: "https://github.com/au-clan/ReasonBench",
        },
        {
          label: "EIML @ ICML",
          href: "https://icml.cc/virtual/2026/workshop/54075",
        },
      ],
    },
    {
      id: "mindgraph",
      title: "MindGraph: Graph-Based Analysis of LLM Reasoning Patterns",
      authors: ["D Kuchhal", "V Ramani", "H Arora", "A Arora"],
      venue: "Ongoing",
      status: "ongoing",
      year: "2026",
      contributions: [],
      abstract: "",
    },
  ],
  projects: [
    {
      id: "repo-resurrection",
      title: "Repo Resurrection — Agent Benchmark",
      category: "ML",
      description:
        "A benchmark for evaluating whether AI coding agents can rebuild real software from its spec alone. Work in progress.",
      highlights: [],
      tech: ["Python", "Docker", "LLM Agents"],
      year: "2026",
    },
    {
      id: "othellogpt",
      title: "OthelloGPT — Mechanistic Interpretability",
      category: "ML",
      description:
        "Investigated the internals of OthelloGPT using causal interventions, direct logit attribution, activation patching, and SVD circuit analysis.",
      highlights: [],
      tech: ["Python", "PyTorch", "TransformerLens"],
      year: "2026",
    },
    {
      id: "riscv",
      title: "Out-of-Order RISC-V Processor Simulator",
      category: "Systems",
      description:
        "Cycle-accurate OoO processor with Tomasulo scheduling, ROB-based commit, and branch prediction.",
      highlights: [],
      tech: ["C++", "RISC-V"],
      year: "2026",
    },
    {
      id: "jira",
      title: "Jira-like Task Management System",
      category: "Web",
      description:
        "Full-stack task platform with RBAC, audit logging, and transactional REST APIs over Postgres.",
      highlights: [],
      tech: ["React", "Express", "Prisma"],
      year: "2026",
    },
    {
      id: "ocaml-lang",
      title: "Functional Language & Abstract Machines",
      category: "Systems",
      description:
        "Toy functional language with Krivine and SECD abstract machine interpreters.",
      highlights: [],
      tech: ["OCaml", "Lambda Calculus"],
      year: "2026",
    },
    {
      id: "uttt",
      title: "Ultimate Tic-Tac-Toe Engine",
      category: "Games",
      description:
        "MCTS agent at 25k simulations/sec via bitboards and root-parallel search.",
      highlights: [],
      tech: ["C++", "MCTS"],
      year: "2025",
    },
    {
      id: "reason-trace",
      title: "Reasoning Trace Explorer",
      category: "Web",
      description:
        "Interactive visualizer for multi-sample LLM reasoning traces as navigable graphs.",
      highlights: [],
      tech: ["React", "Python", "D3.js"],
      year: "2026",
    },
    {
      id: "sae-playground",
      title: "SAE Playground",
      category: "ML",
      description:
        "Web app for exploring and steering sparse autoencoder features in small language models.",
      highlights: [],
      tech: ["React", "PyTorch", "WebSocket"],
      year: "2026",
    },
  ],
};
