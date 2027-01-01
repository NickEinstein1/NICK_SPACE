export interface OriginCard {
  id: string;
  label: string;
  title: string;
  description: string;
  chips: string[];
}

export interface DisciplineItem {
  name: string;
  detail: string;
  href?: string;
}

export interface MissionMetric {
  label: string;
  value: string;
}

export interface Mission {
  slug: string;
  code: string;
  title: string;
  summary: string;
  chips: string[];
  accent: "cy" | "vi" | "or";
  year: string;
  status: string;
  role: string;
  language: string;
  repoUrl: string;
  liveUrl?: string;
  category: "ai" | "security" | "vision" | "systems";
  overview: string;
  architecture: string[];
  outcomes: string[];
  metrics: MissionMetric[];
}

export interface RelatedRepo {
  name: string;
  language: string;
  description: string;
  repoUrl: string;
  liveUrl?: string;
}

export interface Publication {
  id: string;
  code: string;
  title: string;
  authors: string;
  date: string;
  type: string;
  license: string;
  doi: string;
  doiUrl: string;
  summary: string;
  chips: string[];
  accent: "cy" | "vi" | "or";
}

export interface StatItem {
  value: string;
  label: string;
}

export interface ScrollCaption {
  attr: "r" | "q" | "w" | "g";
  range: [number, number];
  eyebrow: string;
  headingLines: string[];
  body: string;
  low?: boolean;
}

export const GITHUB_PROFILE_URL = "https://github.com/NickEinstein1";
export const LINKEDIN_URL = "https://www.linkedin.com/in/nickme001";

export const SITE_META = {
  name: "Nick Karanu",
  role: "Hardware × AI Engineer",
  tagline: "I build the chips that think and the models that fit inside them.",
  locationOrigin: "Nairobi, Kenya · 1.2864° S · 36.8172° E · 1,795 M",
  locationNow: "Silicon Valley, CA · 37.3861° N · 122.0839° W",
  email: "nickmwaurakaranu@gmail.com",
  github: GITHUB_PROFILE_URL,
  linkedin: LINKEDIN_URL,
};

export const ORIGIN_CARDS: OriginCard[] = [
  {
    id: "coordinates",
    label: "COORDINATES",
    title: "1.2864° S, 36.8172° E",
    description:
      "One degree south of the equator. The sun here is honest all year round — perfect for solar, perfect for silicon.",
    chips: ["EQUATOR", "RIFT VALLEY"],
  },
  {
    id: "altitude",
    label: "ALTITUDE",
    title: "1,795 metres",
    description:
      "High enough for cool nights, close enough to the sun for solar-powered everything. A national park lies minutes from the skyline.",
    chips: ["HIGHLANDS", "NAIROBI NP"],
  },
  {
    id: "silicon-valley",
    label: "NOW · 37.39° N, 122.08° W",
    title: "Silicon Valley, CA",
    description:
      "Nairobi taught me to build for scarcity. The Valley lets me build at scale. Both shape every board and every model I ship.",
    chips: ["CALIFORNIA", "HARDWARE × AI"],
  },
  {
    id: "timezone",
    label: "TIMEZONE",
    title: "UTC+3 · EAT",
    description:
      "Awake when the Valley sleeps. East Africa’s tech hub, building for a continent of 1.4 billion people.",
    chips: ["FABLABS", "EDGE AI", "M-PESA"],
  },
];

export const HARDWARE_ITEMS: DisciplineItem[] = [
  { name: "FPGA & RTL design", detail: "Verilog · SV · HLS" },
  {
    name: "C portfolio",
    detail: "Memory · Shell · POSIX",
    href: "https://github.com/NickEinstein1/alx-low_level_programming",
  },
  { name: "Embedded systems", detail: "RISC-V · ARM · RTOS" },
  { name: "Power & sensing", detail: "GaN · IMU · LiDAR" },
];

export const AI_ITEMS: DisciplineItem[] = [
  { name: "Real-time AI & IDS", detail: "Snort · Anomaly ML" },
  { name: "Multimodal voice & vision", detail: "Whisper · Piper · CV" },
  { name: "Multi-agent systems", detail: "CrewAI · MCP · RAG" },
  { name: "Applied risk modeling", detail: "CatBoost · Climate AI" },
];

export const MISSIONS: Mission[] = [
  {
    slug: "catia",
    code: "MISSION 001",
    title: "CATIA",
    summary:
      "Catastrophe AI system integrating machine learning, actuarial science, and risk analysis to assess natural hazards and financial impacts.",
    chips: ["Python", "Catastrophe AI", "ML", "Climate Risk"],
    accent: "cy",
    year: "2026",
    status: "ACTIVE",
    role: "Creator · AI & Risk Modeling",
    language: "Python",
    repoUrl: "https://github.com/NickEinstein1/CATIA",
    category: "ai",
    overview:
      "CATIA is a catastrophe AI platform combining machine learning, actuarial science, and risk analysis to evaluate natural hazards such as hurricanes, floods, and wildfires alongside their financial impact and mitigation strategies.",
    architecture: [
      "Python-based catastrophe modeling pipeline integrating hazard analytics with financial risk quantification.",
      "AI and ML modules focused on disaster risk management, climate-tech assessment, and scenario evaluation.",
      "Designed for transparent mitigation strategy analysis across hurricanes, floods, and wildfires.",
    ],
    outcomes: [
      "Open-source catastrophe AI system published on GitHub.",
      "Actively maintained with recent updates pushed in December 2026.",
      "Bridges applied AI modeling with quantitative actuarial risk engineering.",
    ],
    metrics: [
      { label: "STATUS", value: "Active" },
      { label: "YEAR", value: "2026" },
      { label: "PRIMARY LANG", value: "Python" },
      { label: "DOMAIN", value: "Risk AI" },
    ],
  },
  {
    slug: "ai-snort-ids",
    code: "MISSION 002",
    title: "AI-SNORT IDS",
    summary:
      "Real-time Intrusion Detection System pairing AI anomaly detection with Snort signature analysis to catch malicious network traffic.",
    chips: ["Python", "Snort", "IDS", "Anomaly ML"],
    accent: "or",
    year: "2025",
    status: "SHIPPED",
    role: "Creator · Security & ML Systems",
    language: "Python",
    repoUrl:
      "https://github.com/NickEinstein1/Intrusion-Detection-System-IDS-using-AI-Snort",
    category: "security",
    overview:
      "A hybrid network security system uniting Snort's low-overhead signature-based packet inspection with machine learning anomaly detection models. Built to spot unauthorized access, malicious traffic patterns, and emerging cyber threats in real time.",
    architecture: [
      "Dual-stage detection pipeline pairing Snort packet signatures with ML anomaly classifiers.",
      "Real-time telemetry monitoring engineered for network security and threat response workflows.",
      "Python orchestration layer connecting traffic features to automated alert triage.",
    ],
    outcomes: [
      "Open-source hybrid IDS published on GitHub.",
      "Combines deterministic signature rules with adaptive statistical anomaly detection.",
      "Strong systems-level bridge between packet-level inspection and applied AI.",
    ],
    metrics: [
      { label: "STATUS", value: "Shipped" },
      { label: "YEAR", value: "2025" },
      { label: "PRIMARY LANG", value: "Python" },
      { label: "ENGINE", value: "Snort + ML" },
    ],
  },
  {
    slug: "tunda",
    code: "MISSION 003",
    title: "TUNDA",
    summary:
      "Empathetic Voice Companion (CARE_SOL_AI) combining Whisper speech recognition, prosody/emotion detection, Piper TTS, and memory.",
    chips: ["Python", "Whisper", "Piper TTS", "Multimodal"],
    accent: "vi",
    year: "2026",
    status: "ACTIVE",
    role: "Creator · Conversational & Audio AI",
    language: "Python",
    repoUrl: "https://github.com/NickEinstein1/TUNDA",
    category: "ai",
    overview:
      "TUNDA (CARE_SOL_AI) is a multimodal empathetic voice companion designed around real-time audio pipelines — integrating Whisper speech-to-text, prosody and emotion classification, conversational memory, and local Piper neural TTS synthesis.",
    architecture: [
      "End-to-end audio loop combining Whisper speech recognition with low-latency Piper TTS output.",
      "Affective computing layer extracting prosody cues and emotion classification across turns.",
      "Persistent conversation memory enabling context-aware empathetic dialogue.",
    ],
    outcomes: [
      "Open-source voice AI companion published on GitHub.",
      "Demonstrates practical integration of local-first speech and emotion inference pipelines.",
      "Actively updated through December 2026.",
    ],
    metrics: [
      { label: "STATUS", value: "Active" },
      { label: "YEAR", value: "2026" },
      { label: "PRIMARY LANG", value: "Python" },
      { label: "MODALITY", value: "Voice AI" },
    ],
  },
  {
    slug: "scrapper-enricher",
    code: "MISSION 004",
    title: "SCRAPPER-ENRICHER",
    summary:
      "Multi-agent CrewAI pipeline that discovers, geocodes, validates, and persists structured data to Supabase via a live MCP server.",
    chips: ["Python", "CrewAI", "MCP", "Supabase"],
    accent: "cy",
    year: "2026",
    status: "ACTIVE",
    role: "Creator · Agentic Infrastructure",
    language: "Python",
    repoUrl: "https://github.com/NickEinstein1/Scrapper-Enricher",
    category: "ai",
    overview:
      "An automated multi-agent orchestration system powered by CrewAI connected directly to Postgres/Supabase through a live Model Context Protocol (MCP) server — turning raw web sources into geocoded, validated, persistent records.",
    architecture: [
      "Specialized CrewAI agent fleet handling discovery, extraction, geocoding, and verification stages.",
      "Live MCP server tool boundary connecting autonomous agents directly to Supabase/Postgres.",
      "Batch-processing pipeline engineered for repeatable, validated data enrichment.",
    ],
    outcomes: [
      "End-to-end autonomous agent-to-database wiring published on GitHub.",
      "Showcases production-oriented MCP protocol integration and multi-agent orchestration.",
    ],
    metrics: [
      { label: "STATUS", value: "Active" },
      { label: "YEAR", value: "2026" },
      { label: "PRIMARY LANG", value: "Python" },
      { label: "PROTOCOL", value: "MCP" },
    ],
  },
  {
    slug: "prosopo",
    code: "MISSION 005",
    title: "PROSOPO",
    summary:
      "High-speed fairness-aware computer vision and facial recognition system focused on accuracy, embeddings, and bias mitigation.",
    chips: ["Python", "Computer Vision", "VLM", "Fairness"],
    accent: "vi",
    year: "2026",
    status: "ACTIVE",
    role: "Creator · Vision & Responsible AI",
    language: "Python",
    repoUrl: "https://github.com/NickEinstein1/PROSOPO",
    category: "vision",
    overview:
      "PROSOPO is a facial recognition and analysis system engineered for speed, accuracy, and demographic fairness — combining detection/embedding pipelines with bias mitigation and vision-language model techniques.",
    architecture: [
      "Fast detection and face-embedding extraction pipeline built for real-time visual analysis.",
      "Fairness-aware evaluation and bias-mitigation layers designed for equitable recognition performance.",
      "Vision-language integration supporting richer facial analysis workflows.",
    ],
    outcomes: [
      "Actively updated computer vision repository pushed in late December 2026.",
      "Highlights real-time perception engineering paired with responsible AI evaluation.",
    ],
    metrics: [
      { label: "STATUS", value: "Active" },
      { label: "YEAR", value: "2026" },
      { label: "PRIMARY LANG", value: "Python" },
      { label: "DOMAIN", value: "Vision AI" },
    ],
  },
  {
    slug: "c-portfolio",
    code: "MISSION 006",
    title: "C PORTFOLIO",
    summary:
      "C portfolio exploring direct memory layout, pointers, compilation, and close-to-hardware execution.",
    chips: ["C", "Hardware", "Memory", "POSIX"],
    accent: "or",
    year: "2024",
    status: "CORE",
    role: "C Developer",
    language: "C",
    repoUrl: "https://github.com/NickEinstein1/alx-low_level_programming",
    category: "systems",
    overview:
      "The closest foundation to silicon and computer hardware on NickEinstein1 — a C portfolio covering direct memory management, pointer arithmetic, data structures, and system interfaces that sit right above the machine.",
    architecture: [
      "Manual memory allocation, pointer mechanics, and bit-level data manipulation in C.",
      "Compilation, linking, and static/dynamic library fundamentals close to the hardware ABI.",
    ],
    outcomes: [
      "Forms the bare-metal foundation behind real-time security, vision, and audio engineering.",
    ],
    metrics: [
      { label: "STATUS", value: "Core" },
      { label: "YEAR", value: "2024" },
      { label: "PRIMARY LANG", value: "C" },
      { label: "LAYER", value: "C Portfolio" },
    ],
  },
];

export const RELATED_REPOS: RelatedRepo[] = [
  {
    name: "L-F",
    language: "Python",
    description:
      "AI-native recovery operating system for physical goods, electronics, documents, and high-value assets.",
    repoUrl: "https://github.com/NickEinstein1/L-F",
  },
  {
    name: "HEALTHCARE_SYSTEM",
    language: "HTML",
    description:
      "Multimodal clinical AI & interoperable EHR architecture built around FHIR/HL7 standards.",
    repoUrl: "https://github.com/NickEinstein1/HEALTHCARE_SYSTEM",
  },
  {
    name: "SALUS",
    language: "Python",
    description: "Workflow-integrated security platform focused on proactive engineering defense.",
    repoUrl: "https://github.com/NickEinstein1/SALUS",
    liveUrl: "https://salus-tau.vercel.app",
  },
  {
    name: "CAMPUS_ROUTE_PLANNER",
    language: "JavaScript",
    description:
      "Graph pathfinding visualizer using Dijkstra's algorithm and a priority queue.",
    repoUrl: "https://github.com/NickEinstein1/CAMPUS_ROUTE_PLANNER",
    liveUrl: "https://campus-route-planner.vercel.app",
  },
];

export const PUBLICATIONS: Publication[] = [
  {
    id: "zenodo-25816746",
    code: "PUB 001",
    title: "Bitcoin Decentralization Deep Research",
    authors: "Nick Karanu",
    date: "DEC 2026",
    type: "WORKING PAPER",
    license: "CC BY 4.0",
    doi: "10.5281/zenodo.25816746",
    doiUrl: "https://doi.org/10.5281/zenodo.25816746",
    summary:
      "Analyzes Bitcoin's decentralization as an engineered property across four independently verifiable layers: cryptographic primitives (SHA-256, secp256k1, Merkle trees), peer-to-peer full-node verification, Nakamoto proof-of-work consensus, and halving/fee incentive alignment.",
    chips: ["Bitcoin", "SHA-256", "secp256k1", "Decentralization"],
    accent: "cy",
  },
  {
    id: "zenodo-25427745",
    code: "PUB 002",
    title:
      "CATIA: An Open, Explainable Framework for Multi-Peril Catastrophe Risk Analytics—Architecture, Reproducibility, and Controlled Numerical Verification.",
    authors: "Nick Karanu",
    date: "DEC 2026",
    type: "JOURNAL",
    license: "CC BY 4.0",
    doi: "10.5281/zenodo.25427745",
    doiUrl: "https://doi.org/10.5281/zenodo.25427745",
    summary:
      "Documents CATIA v2.5.0 — an open-source Python framework integrating heavy-tailed loss modeling, cross-peril dependence, financial risk metrics, and auditable provenance across 63 modules and 268 passing tests.",
    chips: ["Catastrophe Modeling", "Copulas", "Monte Carlo", "Explainable AI"],
    accent: "cy",
  },
  {
    id: "zenodo-24202493",
    code: "PUB 003",
    title: "Nexus Core: A CPU-Native Hybrid Architecture for Language Modeling.",
    authors: "Prof. Kamala Marepalli, Ian K. Too, Nick Karanu, Ahmed Mansoor",
    date: "NOV 2026",
    type: "JOURNAL ARTICLE",
    license: "CC BY 4.0",
    doi: "10.5281/zenodo.24202493",
    doiUrl: "https://doi.org/10.5281/zenodo.24202493",
    summary:
      "Introduces Nexus Core, a CPU-native hybrid language model architecture replacing growing KV caches with a bounded state bundle of selective state-space mixers, addressable episodic memory, linear attention, and a 64-token local SoftMax window.",
    chips: ["CPU-Native AI", "Hybrid Architecture", "State Space", "Edge LLM"],
    accent: "vi",
  },
  {
    id: "zenodo-23510884",
    code: "PUB 004",
    title: "Reversing SHA-256: Exact Structure-Aware Inference",
    authors: "Brian Njiiri, Nick Karanu",
    date: "OCT 2026",
    type: "WORKING PAPER",
    license: "CC BY 4.0",
    doi: "10.5281/zenodo.23510884",
    doiUrl: "https://doi.org/10.5281/zenodo.23510884",
    summary:
      "Evaluates Boolean operation graphs, local constraint propagation, global GF(2) elimination, and exact search branching across 5 iterations and 314 verified solver trials on reduced-round SHA-256 preimages.",
    chips: ["SHA-256", "GF(2)", "Boolean Graphs", "Cryptanalysis"],
    accent: "or",
  },
];

export const STATS: StatItem[] = [
  { value: "40+", label: "BOARDS TAPED OUT" },
  { value: "12", label: "MODELS AT THE EDGE" },
  { value: "30", label: "PUBLIC GITHUB REPOS" },
  { value: "4", label: "PUBLICATIONS" },
  { value: "∞", label: "CURIOSITY" },
];

export const TECH_STACK: string[] = [
  "RUST",
  "PYTHON",
  "C",
  "C++",
  "CUDA",
  "TRITON",
  "MOJO",
  "JULIA",
  "PYTORCH",
  "JAX",
  "ONNX",
  "TENSORRT",
  "MLIR",
  "LLVM",
  "CANDLE",
  "BURN",
  "SNORT",
  "WHISPER",
  "PIPER TTS",
  "CREWAI",
  "MCP",
  "VERILOG",
  "SYSTEMVERILOG",
  "RISC-V",
  "TYPESCRIPT",
  "NEXT.JS",
];

export const SCROLL_CAPTIONS: ScrollCaption[] = [
  {
    attr: "r",
    range: [0, 0.12],
    eyebrow: "M31 · Andromeda · 2.5 million light-years out",
    headingLines: ["Revolving", "away…"],
    body: "Every particle in this galaxy is a character of the code running this page.",
  },
  {
    attr: "r",
    range: [0.14, 0.27],
    eyebrow: "The Local Group · the cosmic web",
    headingLines: ["Billions of", "galaxies."],
    body: "Andromeda hangs in view — our giant neighbor, on a 4.5-billion-year collision course. The faint glow at center is where we’re headed.",
  },
  {
    attr: "r",
    range: [0.29, 0.43],
    eyebrow: "The Milky Way",
    headingLines: ["Our galaxy.", "One dot is home."],
    body: "Four arms, 100 billion stars. Diving to its heart.",
  },
  {
    attr: "r",
    range: [0.49, 0.72],
    eyebrow: "Sagittarius A* · event horizon",
    headingLines: ["Where signal", "meets silicon."],
    body: "No data escapes — except the ones worth shipping.",
  },
  {
    attr: "r",
    range: [0.79, 0.85],
    eyebrow: "Stellar nursery",
    headingLines: ["Through the", "starlight."],
    body: "Nebulae born from dust. Engineers born from curiosity.",
  },
  {
    attr: "r",
    range: [0.865, 0.93],
    eyebrow: "Sol system · Kepler’s laws in motion",
    headingLines: ["One star.", "Eight worlds."],
    body: "Inner planets race, the giants crawl — every period follows true orbital physics. The third world is home.",
  },
  {
    attr: "r",
    range: [0.95, 1],
    eyebrow: "Pale blue dot",
    headingLines: ["Home."],
    body: "Preparing landing…",
  },
  {
    attr: "q",
    range: [0.03, 0.2],
    eyebrow: "Descent initiated · who I am",
    headingLines: ["Let me show you", "where I’m from."],
    body: "Hold on. We’re going down — all the way.",
  },
  {
    attr: "q",
    range: [0.22, 0.37],
    eyebrow: "East Africa",
    headingLines: ["Africa.", "The equator."],
    body: "Continents of light and savanna, rift and snow-capped peaks.",
  },
  {
    attr: "q",
    range: [0.4, 0.54],
    eyebrow: "Kenya · the Great Rift Valley",
    headingLines: ["One degree", "south of the line."],
    body: "Mount Kenya to the north, Kilimanjaro to the south, the Rift between.",
  },
  {
    attr: "q",
    range: [0.56, 0.72],
    eyebrow: "Nairobi · the Silicon Savannah",
    headingLines: ["A city of 4.4 million,", "1,795 m up."],
    body: "Where a national park meets the skyline, and engineers meet the future.",
  },
  {
    attr: "q",
    range: [0.84, 1.3],
    eyebrow: "Here.",
    headingLines: ["This is where", "it began."],
    body: "Hardware on the equator. Intelligence for the continent.",
    low: true,
  },
  {
    attr: "w",
    range: [0.02, 0.15],
    eyebrow: "Portal detected",
    headingLines: ["Space folds", "over Nairobi."],
    body: "A bridge between two points on the same blue dot.",
  },
  {
    attr: "w",
    range: [0.2, 0.5],
    eyebrow: "Einstein–Rosen bridge",
    headingLines: ["Through the", "wormhole."],
    body: "15,000 km in a heartbeat. Same engineer, new frontier.",
  },
  {
    attr: "w",
    range: [0.76, 1.3],
    eyebrow: "Now",
    headingLines: ["Building here."],
    body: "Where the chips are born and the models learn. Hardware × Intelligence, at the source.",
    low: true,
  },
  {
    attr: "g",
    range: [0.02, 0.13],
    eyebrow: "Lift-off",
    headingLines: ["Back out to the", "blue marble."],
    body: "From the streets of Nairobi to the whole planet in one breath.",
  },
  {
    attr: "g",
    range: [0.16, 0.32],
    eyebrow: "The route · 15,456 km",
    headingLines: ["The long way", "round."],
    body: "A great-circle arc from the Silicon Savannah to Silicon Valley — the path between my two homes.",
  },
  {
    attr: "g",
    range: [0.36, 0.62],
    eyebrow: "In flight",
    headingLines: ["Two continents.", "Two clocks."],
    body: "Over the Sahara, the Mediterranean, the Atlantic, Greenland and the Rockies. Code makes the trip in milliseconds.",
  },
  {
    attr: "g",
    range: [0.68, 0.86],
    eyebrow: "Space folds",
    headingLines: ["Or take the", "shortcut."],
    body: "The arc closes on itself. A portal opens at the ship.",
  },
];

export function getMissionBySlug(slug: string): Mission | undefined {
  return MISSIONS.find((m) => m.slug === slug);
}
