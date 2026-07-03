import type { VenueStatus } from "./content";

export interface PaperDetail {
  id: string;
  title: string;
  authors: string[];
  venue: string;
  status: VenueStatus;
  year: string;
  abstract: string;
  discussion: string[];
  keyFindings: string[];
  links: { label: string; href: string }[];
}

export const paperDetails: PaperDetail[] = [
  {
    id: "dissolvr",
    title:
      "DISSOLVR: An Interpretable and Fast Framework for Aqueous and Organic Solubility Prediction",
    authors: [
      "V Ramani",
      "H Arora",
      "D Kuchhal",
      "Sayan Ranu",
      "T Karmakar",
    ],
    venue: "ICML",
    status: "accepted",
    year: "2026",
    abstract:
      "High-fidelity solubility prediction is fundamental to pharmaceutical development and environmental partitioning, where accurate modeling must couple molecular structure with thermodynamic behavior across diverse chemical environments. However, recent advancements have been dominated by deep learning architectures that often sacrifice physical interpretability for predictive power. We challenge this trend by showing that state-of-the-art performance does not require such non-transparent architectures. To address this, we introduce DISSOLVR, a transparent framework for molecular solubility prediction. We show that DISSOLVR approaches the aleatoric limit of experimental uncertainty and achieves OOD generalization through structural invariance derived by mapping molecules to physically-grounded descriptors. We present an LLM-assisted post-hoc explanation pipeline that bridges symbolic model artifacts and chemically grounded narratives, validated in a survey with 22 expert chemists.",
    discussion: [
      "Predicting how well a molecule dissolves in a given solvent is one of the most consequential problems in drug discovery — poor solubility is a leading reason promising compounds never reach trials. Recent work has drifted toward large neural models that score well on benchmarks but offer little insight into why a prediction was made.",
      "DISSOLVR takes the opposite bet: a compact, interpretable gradient-boosted framework built on a hierarchy of 176 physicochemical descriptors (RDKit plus MOSE, Joback, and Abraham blocks) with learned solute–solvent coupling. It approaches the experimental noise floor on major benchmarks, generalizes out-of-distribution via physically grounded features, and runs on CPU — roughly 80× smaller than comparable deep learning baselines. A post-hoc LLM pipeline translates SHAP attributions into chemically grounded narratives.",
      "Accepted as a poster at ICML 2026, DISSOLVR shows that interpretability and state-of-the-art accuracy need not trade off in scientific ML — especially when models are built around domain structure rather than raw capacity.",
    ],
    keyFindings: [
      "Approaches the aleatoric limit of experimental solubility uncertainty on established benchmarks.",
      "~80× smaller than comparable deep learning baselines; trains and infers on CPU.",
      "Physically grounded descriptor hierarchy (176 features) with learned solute–solvent interaction modeling.",
      "LLM-assisted post-hoc explanation pipeline validated in a blinded survey with 22 expert chemists.",
      "Strong out-of-distribution generalization via structural invariance from domain descriptors.",
    ],
    links: [
      {
        label: "ICML 2026 Poster",
        href: "https://icml.cc/virtual/2026/poster/63766",
      },
      {
        label: "ChemRxiv",
        href: "https://chemrxiv.org/doi/10.26434/chemrxiv.15000014",
      },
      {
        label: "Code (GitHub)",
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
    abstract:
      "Solubility prediction is a standard benchmark in computational chemistry, yet multi-solvent models which reportedly approach the experimental-noise ceiling are not yet reliable enough to be deployed. We argue that this gap is partly artefactual: published benchmarks differ in curation policies, evaluate on count-weighted RMSE that hides failure on tail-heavy solvent distributions, and treat the widely cited 0.6–0.8 log S inter-laboratory figure as the aleatoric ceiling even though it reflects worst-case, not expected, disagreement. We introduce SC3, a multi-solvent solubility benchmark built on BigSolDB v2.1 with a reproducible curation pipeline yielding 101,535 measurements, a recalibrated aleatoric floor of 0.106 log S, nested Gold/Silver/Bronze consensus tiers, and a 31-model benchmark across six families.",
    discussion: [
      "Before you can claim a solubility model is \"good enough,\" you need to know what \"good enough\" means — the irreducible noise floor from experimental disagreement. The field has long used a 0.6–0.8 log S inter-laboratory figure as the aleatoric ceiling, but that reflects worst-case spread, not expected error. SC3 recalibrates this floor to ε = 0.106 log S — roughly 6× tighter — from 481 multi-source measurement pairs in BigSolDB v2.1.",
      "SC3 provides a reproducible seven-stage curation pipeline over 101,535 measurements (1,327 solutes × 206 solvents), nested Gold/Silver/Bronze consensus tiers with per-point uncertainty, leakage-checked Eval/OOD/tier splits, and a metric suite headlined by per-solvent RMSE (PS-RMSE). It benchmarks 31 models spanning thermodynamic, tree-based, fingerprint, descriptor-deep, graph, and foundation-model families under fixed protocols.",
      "The headline result reframes the field: even the best model sits at ≈5× the true aleatoric floor on Bronze-tier data — a gap no deep alternative tested closes. Follow-on analyses show power-law scaling asymptotes above the floor (a representation bottleneck, not a data bottleneck), and that quantum-mechanics pretraining on ~10⁶ solvation energies yields 5–20× data-efficiency gains.",
    ],
    keyFindings: [
      "101,535 curated measurements; aleatoric floor recalibrated to 0.106 log S (≈6× tighter than the conventional 0.6–0.8 figure).",
      "31 models benchmarked across six families with PS-RMSE and noise-normalised Z-RMSE metrics.",
      "Best Bronze PS-RMSE ≈5× ε_aleatoric — substantial headroom remains above the true noise ceiling.",
      "Descriptor-based tree models remain highly competitive; foundation-model fine-tunes lag on multi-solvent generalisation.",
      "QM-pretraining from CombiSolv-QM partially closes the representation gap and improves sample efficiency 5–20×.",
    ],
    links: [
      { label: "arXiv", href: "https://arxiv.org/abs/2606.07656" },
      { label: "PDF", href: "https://arxiv.org/pdf/2606.07656" },
      { label: "HTML", href: "https://arxiv.org/html/2606.07656v1" },
      {
        label: "Code",
        href: "https://anonymous.4open.science/r/SC3-Benchmark",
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
    abstract:
      "Benchmark scores for LLM reasoning systems are reported as single numbers, yet the same model, strategy, and task can produce meaningfully different answers and costs across repeated executions — even under greedy decoding (T=0). We introduce ReasonBENCH, a benchmark suite recording 30 independent trials across 10 reasoning strategies, 12 models, and 6 tasks, treating quality and cost as distributions rather than point estimates. We find that variance is structured: a two-component taxonomy of Global Noise and Run Noise reveals that strategy architecture predicts stability profiles, while models and strategies shift orthogonal aspects of the distribution. These findings establish instability as an inherent property of reasoning systems and motivate distribution-aware evaluation as standard practice.",
    discussion: [
      "When an LLM \"reasons,\" we usually report one number: did it get the answer right? But even under greedy decoding, the same model–strategy–task configuration can trace different reasoning paths, arrive at different answers, and incur different costs across repeated runs. ReasonBENCH asks a question the field has largely ignored: how stable is that reasoning, and what should we actually report?",
      "ReasonBENCH is a benchmark suite and open-source library that runs 30 independent trials per configuration across 10 reasoning strategies (CoT, ReAct, ToT, GoT, FoA, and others), 12 contemporary models, and 6 diverse tasks spanning math, code, multi-hop QA, science, and creative writing. It introduces a two-axis noise taxonomy — Global Noise (cross-benchmark unevenness) and Run Noise (within-benchmark stochasticity) — and reports both quality and cost as empirical distributions with confidence intervals.",
      "The results challenge how we read leaderboards: variance persists at T=0, single-run scores can flip model rankings, and the top strategy beats its nearest competitor in only 77% of head-to-head runs. Presented at the EIML Workshop @ ICML 2026, ReasonBENCH motivates distribution-aware evaluation as a first-class metric for reliable LLM reasoning research.",
    ],
    keyFindings: [
      "30 trials × 10 strategies × 12 models × 6 tasks; quality and cost reported as distributions, not point estimates.",
      "Top strategy wins only 77% of head-to-head runs vs. its nearest competitor — single-run scores can misrank systems.",
      "Two-component noise taxonomy: Global Noise (cross-benchmark) vs. Run Noise (within-benchmark stochasticity).",
      "Variance persists under greedy decoding (T=0), ruling out token-level sampling as the sole explanation.",
      "~75% of score variance attributed to benchmark, system, and item structure; cost and quality decouple asymmetrically across methods.",
    ],
    links: [
      { label: "arXiv", href: "https://arxiv.org/abs/2512.07795" },
      { label: "PDF", href: "https://arxiv.org/pdf/2512.07795" },
      { label: "HTML (v2)", href: "https://arxiv.org/html/2512.07795v2" },
      { label: "Code (GitHub)", href: "https://github.com/au-clan/ReasonBench" },
      {
        label: "EIML Workshop @ ICML 2026",
        href: "https://icml.cc/virtual/2026/workshop/54075",
      },
    ],
  },
  {
    id: "mindgraph",
    title: "MindGraph: Graph-Based Analysis of LLM Reasoning Patterns",
    authors: ["D Kuchhal", "V Ramani", "H Arora", "A Arora"],
    venue: "Ongoing research (CLAN, Aarhus University)",
    status: "ongoing",
    year: "2026",
    abstract:
      "Large language models are increasingly evaluated on reasoning tasks, yet benchmarks like ReasonBENCH show that reasoning outputs are highly unstable across repeated runs — even under deterministic decoding. MindGraph is an ongoing research project that represents LLM reasoning trajectories as graphs, where nodes capture intermediate reasoning states and edges capture transitions during multi-step problem solving. The goal is to connect distributional instability measured at scale with recurring structural patterns in how models execute reasoning, and to use causal interventions to identify circuits associated with stable versus unstable reasoning paths.",
    discussion: [
      "ReasonBENCH establishes that LLM reasoning is unstable — but a single accuracy number does not tell you where in the computation things break down. MindGraph is an ongoing effort at Aarhus University's CLAN lab (with Prof. Akhil Arora) to bridge distributional evaluation with structural analysis: treating reasoning traces as graphs and comparing stable versus unstable execution paths across models, prompts, and strategies.",
      "The project builds on findings from ReasonBENCH by asking mechanistic questions: do unstable runs share topological signatures? Can graph-based representations reveal when a model is about to diverge? Work includes designing causal interventions on LLMs to map how and why reasoning fails, linking large-scale variance measurements to hypotheses about internal computation.",
      "MindGraph is active research with no public preprint as of June 2026. It extends the ReasonBENCH agenda from measuring instability to explaining it.",
    ],
    keyFindings: [
      "Graph-based representation of LLM reasoning trajectories (states as nodes, transitions as edges).",
      "Connects ReasonBENCH distributional instability findings to structural hypotheses about model behaviour.",
      "Causal intervention framework to distinguish circuits associated with stable vs. unstable reasoning.",
      "Ongoing work at CLAN, Aarhus University — no public preprint or code repository yet.",
    ],
    links: [
      {
        label: "Related: ReasonBENCH (arXiv)",
        href: "https://arxiv.org/abs/2512.07795",
      },
      {
        label: "Prof. Akhil Arora (Aarhus)",
        href: "https://pure.au.dk/portal/en/persons/akhil.arora@cs.au.dk",
      },
      {
        label: "Aarhus University — Computer Science",
        href: "https://cs.au.dk/",
      },
    ],
  },
];
