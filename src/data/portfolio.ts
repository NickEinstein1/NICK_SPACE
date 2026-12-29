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
  overview: string;
  architecture: string[];
  outcomes: string[];
  metrics: MissionMetric[];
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

export const SITE_META = {
  name: "KAEL ORION",
  role: "Hardware × AI Engineer",
  tagline: "I build the chips that think and the models that fit inside them.",
  locationOrigin: "Nairobi, Kenya · 1.2864° S · 36.8172° E · 1,795 M",
  locationNow: "Silicon Valley, CA · 37.3861° N · 122.0839° W",
  email: "hello@example.com",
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
  { name: "PCB & high-speed layout", detail: "12-layer · DDR4" },
  { name: "Embedded systems", detail: "RISC-V · ARM · RTOS" },
  { name: "Power & sensing", detail: "GaN · IMU · LiDAR" },
];

export const AI_ITEMS: DisciplineItem[] = [
  { name: "Edge inference", detail: "INT4 · TensorRT" },
  { name: "Vision & sensor fusion", detail: "ViT · SLAM" },
  { name: "LLMs & agents", detail: "LoRA · RAG" },
  { name: "Reinforcement learning", detail: "PPO · sim2real" },
];

export const MISSIONS: Mission[] = [
  {
    slug: "neuron-x",
    code: "MISSION 001",
    title: "NEURON-X",
    summary:
      "A 3-watt FPGA accelerator that runs transformer inference at the edge, with custom quantized MAC arrays.",
    chips: ["FPGA", "INT4", "3 W", "40 TOPS"],
    accent: "cy",
    year: "2026",
    status: "SILICON PROVEN",
    role: "Lead RTL & Quantization Architect",
    overview:
      "NEURON-X shrinks transformer inference down to a pocket power envelope. By co-designing an INT4 weight-stationary systolic MAC array alongside a hardware-aware quantization pipeline, it removes off-chip DDR4 bottlenecks for real-time edge language and vision models.",
    architecture: [
      "Custom SystemVerilog systolic array with dual-issue INT4/INT8 fused multiply-accumulate tiles.",
      "Zero-bubble scratchpad DMA scheduler keeping on-chip BRAM utilization above 92% during attention sweeps.",
      "Calibration and post-training quantization compiler lowering PyTorch graphs directly to microcode.",
      "4-layer impedance-controlled carrier PCB with GaN point-of-load regulation and thermal telemetry.",
    ],
    outcomes: [
      "Achieved 40 TOPS peak throughput within a sustained 3.0 W thermal budget.",
      "Reduced per-token energy draw by 1,000× compared to a discrete desktop GPU baseline.",
      "Maintained within 0.8% perplexity parity on distilled 1B-parameter edge transformers.",
    ],
    metrics: [
      { label: "POWER ENVELOPE", value: "3.0 W" },
      { label: "PEAK COMPUTE", value: "40 TOPS" },
      { label: "PRECISION", value: "INT4 / INT8" },
      { label: "HOST LINK", value: "PCIe / SPI" },
    ],
  },
  {
    slug: "aurora-swarm",
    code: "MISSION 002",
    title: "AURORA SWARM",
    summary:
      "Twelve drones, one hive mind. Onboard vision and mesh radio coordinate without a ground station.",
    chips: ["PCB", "SLAM", "MARL", "LoRa"],
    accent: "vi",
    year: "2025",
    status: "FIELD DEPLOYED",
    role: "Autonomy & Avionics Engineer",
    overview:
      "AURORA SWARM enables GPS-denied search and environmental mapping across twelve cooperative micro-UAVs. Every node runs visual-inertial SLAM and decentralized multi-agent reinforcement learning locally, synchronizing topology over low-latency sub-GHz LoRa mesh packets.",
    architecture: [
      "Custom 6-layer flight-controller PCB integrating dual IMUs, stereo global-shutter cameras, and LoRa transceiver.",
      "Onboard visual-inertial odometry running at 60 Hz inside a tightly constrained RTOS scheduler.",
      "Decentralized MARL collision-avoidance policy distilled from 10M parallel simulation episodes.",
      "Self-healing TDMA mesh protocol tolerating up to 40% packet drop or node failure.",
    ],
    outcomes: [
      "Completed autonomous canopy mapping missions with zero ground-station intervention.",
      "Sub-18 ms peer-to-peer consensus convergence across a 12-vehicle formation.",
      "Survived high-wind ridge trials above the Rift Valley escarpment.",
    ],
    metrics: [
      { label: "FLEET SIZE", value: "12 UAVs" },
      { label: "VIO LOOP", value: "60 Hz" },
      { label: "MESH LATENCY", value: "18 ms" },
      { label: "LINK BAND", value: "LoRa 915" },
    ],
  },
  {
    slug: "synapse-glove",
    code: "MISSION 003",
    title: "SYNAPSE GLOVE",
    summary:
      "A haptic wearable that translates sign language to speech in real time, on a coin-sized neural co-processor.",
    chips: ["Flex-PCB", "TinyML", "BLE"],
    accent: "or",
    year: "2025",
    status: "PROTOTYPE V3",
    role: "Hardware & Embedded ML Engineer",
    overview:
      "SYNAPSE GLOVE bridges signed and spoken conversation without cloud latency or cameras. Custom flex-PCB strain and IMU ribbons capture fine finger articulation across 18 degrees of freedom and run sequence classification directly on a coin-sized neural co-processor.",
    architecture: [
      "Ultra-thin polyimide flex-PCB routing differential sensor pairs over high-cycle bend knuckles.",
      "Multi-modal TinyML temporal convolution model quantized below 180 KB flash footprint.",
      "Low-energy BLE audio bridge with onboard haptic feedback cues for two-way confirmation.",
      "USB-C magnetic dock and energy-aware sleep state delivering all-day battery endurance.",
    ],
    outcomes: [
      "End-to-end gesture-to-speech latency under 45 ms fully offline.",
      "96.4% top-1 accuracy across continuous conversational vocabulary tests.",
      "Washable modular sleeve architecture built for repairability and low BOM cost.",
    ],
    metrics: [
      { label: "LATENCY", value: "< 45 ms" },
      { label: "MODEL SIZE", value: "176 KB" },
      { label: "DOF SENSING", value: "18 axes" },
      { label: "ACCURACY", value: "96.4%" },
    ],
  },
  {
    slug: "helios",
    code: "MISSION 004",
    title: "HELIOS",
    summary:
      "A self-learning solar tracker. Reinforcement learning trained in sim, deployed on a custom motor-driver board.",
    chips: ["RL", "GaN", "sim2real"],
    accent: "cy",
    year: "2024",
    status: "PRODUCTION",
    role: "Control Systems & Power Electronics",
    overview:
      "HELIOS maximizes photovoltaic harvest across unpredictable equatorial cloud fronts. Rather than following static astronomical tables, its PPO policy balances irradiance gradients against actuator energy cost and wind loading on a high-efficiency GaN motor-driver board.",
    architecture: [
      "Dual-axis brushless actuator board powered by GaN half-bridges with 97.8% conversion efficiency.",
      "Custom sky-dome photodiode ring providing diffuse vs. direct irradiance vectors.",
      "Domain-randomized PPO controller trained in physics sim with wind-gust and sensor-drift noise.",
      "Embedded fault protection with autonomous stow posture during high-gust alerts.",
    ],
    outcomes: [
      "Increased daily energy harvest by +28% over fixed-tilt arrays during broken-cloud seasons.",
      "Cut parasitic actuator draw by 61% relative to greedy sun-tracking firmware.",
      "Over 18 months of uninterrupted outdoor operation under equatorial UV cycles.",
    ],
    metrics: [
      { label: "HARVEST GAIN", value: "+28%" },
      { label: "BRIDGE EFF.", value: "97.8%" },
      { label: "ACTUATOR SAVE", value: "61%" },
      { label: "UPTIME", value: "18+ mo" },
    ],
  },
];

export const STATS: StatItem[] = [
  { value: "40+", label: "BOARDS TAPED OUT" },
  { value: "12", label: "MODELS AT THE EDGE" },
  { value: "1000×", label: "ENERGY SAVED VS GPU" },
  { value: "∞", label: "CURIOSITY" },
];

export const TECH_STACK: string[] = [
  "VERILOG",
  "PYTORCH",
  "KICAD",
  "TENSORRT",
  "RISC-V",
  "CUDA",
  "ALTIUM",
  "ONNX",
  "ROS 2",
  "C++",
  "RUST",
  "VIVADO",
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
    body: "Andromeda still burns overhead — the way we came. Preparing landing…",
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
