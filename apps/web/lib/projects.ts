import { cn } from "@/lib/utils"

export type ProjectStatus = "planning" | "development" | "active" | "maintenance" | "archived" | "completed"

export interface TechnologyDetail {
  name: string
  category:
    | "language"
    | "framework"
    | "library"
    | "tool"
    | "platform"
    | "database"
    | "devops"
  verified: boolean
}

export interface ProjectOverviewSection {
  id: string
  title: string
  content: string
}

export interface Project {
  slug: string
  name: string
  short: string
  overview: string
  problem: string
  approach: string
  status: ProjectStatus
  categories: string[]
  tags: string[]
  technologies: TechnologyDetail[]
  features: string[]
  architecture?: string
  gallery: GalleryItem[]
  github?: string
  liveDemo?: string
  collaboration?: string
  icon: string
  color: string
}

export interface GalleryItem {
  id: string
  src: string
  alt: string
  caption?: string
  placeholder: boolean
}

export interface Category {
  slug: string
  name: string
  description: string
  icon: string
  color: string
  order: number
}

export interface Area {
  slug: string
  name: string
  description: string
  route: string
  icon: string
  color: string
}

/* ------------------------------------------------------------------ */
/* Categories                                                         */
/* ------------------------------------------------------------------ */

export const categories: Category[] = [
  {
    slug: "ai",
    name: "Artificial Intelligence",
    description:
      "Exploring intelligent systems, machine learning, computational neuroscience, and biological intelligence.",
    icon: "Brain",
    color: "dt-lilac",
    order: 1,
  },
  {
    slug: "software",
    name: "Software Engineering",
    description:
      "Designing and building applications, scalable systems, developer tools, and blockchain solutions.",
    icon: "Code2",
    color: "dt-violet",
    order: 2,
  },
  {
    slug: "robotics",
    name: "Robotics & Mechatronics",
    description:
      "Integrating software, electronics, embedded systems, intelligent machines, and physical computing.",
    icon: "Robot",
    color: "dt-mist",
    order: 3,
  },
]

export const categoryBySlug = Object.fromEntries(
  categories.map((c) => [c.slug, c]),
)

/* ------------------------------------------------------------------ */
/* Exploration areas (Level 1 hub cards)                              */
/* ------------------------------------------------------------------ */

export const areas: Area[] = [
  {
    slug: "ai",
    name: "Artificial Intelligence",
    description:
      "Exploring intelligent systems, machine learning, computational neuroscience, and biological intelligence.",
    route: "/portfolio/tech/ai",
    icon: "Brain",
    color: "dt-lilac",
  },
  {
    slug: "software",
    name: "Software Engineering",
    description:
      "Designing and building applications, scalable systems, developer tools, and blockchain solutions.",
    route: "/portfolio/tech/software",
    icon: "Code2",
    color: "dt-violet",
  },
  {
    slug: "robotics",
    name: "Robotics & Mechatronics",
    description:
      "Integrating software, electronics, embedded systems, intelligent machines, and physical computing.",
    route: "/portfolio/tech/robotics",
    icon: "Robot",
    color: "dt-mist",
  },
]

export const areaBySlug = Object.fromEntries(areas.map((a) => [a.slug, a]))

/* ------------------------------------------------------------------ */
/* Projects (single source of truth)                                  */
/* ------------------------------------------------------------------ */

export const projects: Project[] = [
  {
    slug: "astroneural",
    name: "AstroNeural",
    short:
      "Computational neuroscience research exploring neuronal dynamics, dendritic computation, and plasticity.",
    overview:
      "AstroNeural is an open research project that reconstructs and calibrates the published U(1) neural dynamics model, making it executable and testable. It separates the published mathematical framework from the numerical work needed to validate it, implementing a Hodgkin-Huxley-derived seventh-order phase fit and a reference HH neuron for comparison.",
    problem:
      "Published neuronal dynamics models often list only partial coefficients and leave convention ambiguities unresolved, preventing independent reproduction and computational validation.",
    approach:
      "Implemented the published radial equation and literal second-order phase fit in Python, then independently extracted phase-speed data from a classical Hodgkin-Huxley reference simulation to fit a seventh-order phase expansion. Includes calibration tooling, bifurcation audits, and waveform comparison against the HH reference.",
    status: "active",
    categories: ["ai"],
    tags: ["Neuroscience", "AI", "Mathematics", "Python", "Rust"],
    technologies: [
      { name: "Python", category: "language", verified: true },
      { name: "NumPy", category: "library", verified: false },
      { name: "Rust", category: "language", verified: false },
    ],
    features: [
      "Executable U(1) radial flow and phase fit",
      "Hodgkin-Huxley reference neuron for comparison",
      "Seventh-order HH-calibrated phase expansion",
      "Radial bifurcation audit tooling",
    ],
    architecture: "Single-neuron Python package with separate reference and fitted model modules.",
    gallery: [
      { id: "g1", src: "/astroneural-logo.jpg", alt: "AstroNeural logo design", caption: "AstroNeural computational neuroscience project", placeholder: false },
    ],
    github: "https://github.com/DARAKU17/AstroNeural",
    liveDemo: undefined,
    icon: "Brain",
    color: "dt-lilac",
  },
  {
    slug: "astinel",
    name: "Astinel",
    short:
      "AI-powered security analysis for the Soroban smart contract ecosystem.",
    overview:
      "Astinel is an AI-powered security platform for Soroban smart contracts, combining on-chain contracts, a Rust backend, and a TypeScript frontend to detect and analyze contract vulnerabilities.",
    problem:
      "Smart contract security on Soroban lacks accessible, AI-augmented analysis tooling for developers and auditors.",
    approach:
      "A three-part stack: Soroban smart contracts powering the platform, a Rust backend performing AI-powered security analysis, and a TypeScript frontend for interaction and reporting.",
    status: "active",
    categories: ["ai"],
    tags: ["AI", "Cybersecurity", "Soroban", "Web3", "Rust", "TypeScript"],
    technologies: [
      { name: "Rust", category: "language", verified: true },
      { name: "TypeScript", category: "language", verified: true },
      { name: "Soroban", category: "platform", verified: true },
      { name: "Stellar", category: "platform", verified: false },
    ],
    features: [
      "Soroban smart contract security analysis",
      "AI-powered vulnerability detection",
      "On-chain and off-chain components",
    ],
    gallery: [
      { id: "g1", src: "/placeholder/astinel-dashboard.svg", alt: "Astinel dashboard", caption: "Security analysis interface", placeholder: true },
    ],
    github: "https://github.com/Astinel-Org",
    liveDemo: undefined,
    icon: "Shield",
    color: "dt-lilac",
  },
  {
    slug: "kaizen",
    name: "Kaizen AI",
    short:
      "Locally hosted personal AI assistant with wakeword detection, speech recognition, and local LLM integration.",
    overview:
      "Kaizen is a local, lightweight voice activation and conversational AI system. It uses a hybrid CNN-GRU-Attention neural network trained on normalized log-mel spectrogram features to detect the wakeword \"Kaizen\" on a 16kHz audio stream, then integrates with a local Ollama LLM (Phi-3.5) and Whisper speech-to-text for offline voice interaction.",
    problem:
      "Cloud-based voice assistants raise privacy and latency concerns; a fully local wakeword + LLM stack keeps voice data on-device.",
    approach:
      "A CNN-GRU-Attention detection pipeline processes sliding 2-second audio windows: log-mel feature extraction via librosa, CNN spatial-temporal features, bidirectional GRU temporal modeling, attention-based context, and a linear classifier. On trigger, Whisper transcribes and Phi-3.5 (via Ollama) responds, with voice and manual input modes.",
    status: "active",
    categories: ["ai"],
    tags: ["AI", "Python", "Ollama", "Speech Recognition", "Automation", "Whisper", "LLM"],
    technologies: [
      { name: "Python", category: "language", verified: true },
      { name: "PyTorch", category: "framework", verified: false },
      { name: "librosa", category: "library", verified: false },
      { name: "Ollama", category: "platform", verified: false },
      { name: "Whisper", category: "tool", verified: false },
    ],
    features: [
      "CNN-GRU-Attention wakeword detection",
      "Log-mel spectrogram feature extraction",
      "WebRTC VAD microphone listening",
      "Local Ollama LLM (Phi-3.5) integration",
      "Whisper offline speech-to-text",
      "Voice and manual input modes",
    ],
    gallery: [
      { id: "g1", src: "/placeholder/kaizen-pipeline.svg", alt: "Kaizen detection pipeline", caption: "Audio → features → model → LLM", placeholder: true },
    ],
    github: "https://github.com/DARAKU17/kaizen",
    liveDemo: undefined,
    icon: "Mic2",
    color: "dt-lilac",
  },
  {
    slug: "verdant-chain",
    name: "Verdant Chain",
    short:
      "Blockchain-focused decentralized technology solutions.",
    overview:
      "Verdant Chain is a decentralized technology stack spanning a Rust backend, TypeScript frontend, and Soroban smart contracts, building blockchain-based solutions.",
    problem:
      "Decentralized application development needs cohesive full-stack tooling across contracts, backend, and frontend.",
    approach:
      "A monorepo-style separation into verdant-chain-backend (Rust), verdant-chain-frontend (TypeScript), and verdant-chain-contracts (Soroban/Rust), each independently versioned.",
    status: "planning",
    categories: ["software"],
    tags: ["Blockchain", "Web3", "Rust", "TypeScript", "Soroban", "Software"],
    technologies: [
      { name: "Rust", category: "language", verified: true },
      { name: "TypeScript", category: "language", verified: true },
      { name: "Soroban", category: "platform", verified: true },
    ],
    features: [
      "Rust backend services",
      "TypeScript frontend",
      "Soroban smart contracts",
    ],
    gallery: [
      { id: "g1", src: "/verdant-chain.png", alt: "VerdAnt-Chain logo", caption: "Together we cultivate. Together we build.", placeholder: false },
    ],
    github: "https://github.com/VerdAnt-Chain",
    liveDemo: undefined,
    icon: "Link",
    color: "dt-violet",
  },
  {
    slug: "astro-orbit",
    name: "Astro Orbit",
    short:
      "Developer platform for building and working with Soroban smart contracts.",
    overview:
      "Astro Orbit is a developer platform for building and working with Soroban smart contracts, comprising a TypeScript frontend, Rust backend, and Soroban contracts.",
    problem:
      "Developers need an integrated platform to build, test, and interact with Soroban smart contracts across frontend and backend.",
    approach:
      "Separated concerns into Astro-Orbit-frontend (TypeScript), Astro-Orbit-backend (Rust), and Astro-Orbit-contracts (Soroban/Rust) for a full contract development workflow.",
    status: "active",
    categories: ["software"],
    tags: ["Developer Tools", "Soroban", "Blockchain", "Web3", "Rust", "TypeScript"],
    technologies: [
      { name: "TypeScript", category: "language", verified: true },
      { name: "Rust", category: "language", verified: true },
      { name: "Soroban", category: "platform", verified: true },
    ],
    features: [
      "Soroban smart contract development tooling",
      "TypeScript frontend interface",
      "Rust backend services",
    ],
    gallery: [
      { id: "g1", src: "/placeholder/astro-orbit.svg", alt: "Astro Orbit platform", caption: "Contract development workflow", placeholder: true },
    ],
    github: "https://github.com/Astro-Orbit",
    liveDemo: undefined,
    icon: "Code2",
    color: "dt-violet",
  },
  {
    slug: "campushive",
    name: "Campus Hive",
    short:
      "University social platform connecting students through communities, feeds, messaging, and campus activities.",
    overview:
      "Campus Hive is a university social platform that connects students through communities, activity feeds, messaging, and campus event coordination.",
    problem:
      "Students lack a centralized, campus-native social hub for communities, feeds, and event coordination.",
    approach:
      "A full-stack social platform with a Go backend serving communities, feeds, messaging, and campus activity features.",
    status: "active",
    categories: ["software"],
    tags: ["Full Stack", "Django", "Go", "Social Platform", "Web Development"],
    technologies: [
      { name: "Go", category: "language", verified: true },
    ],
    features: [
      "Student communities",
      "Activity feeds",
      "Messaging",
      "Campus event coordination",
    ],
    gallery: [
      { id: "g1", src: "/placeholder/campushive.svg", alt: "Campus Hive feed", caption: "Campus social platform", placeholder: true },
    ],
    github: "https://github.com/CampushiveAFIT",
    liveDemo: undefined,
    icon: "Users",
    color: "dt-violet",
  },
  {
    slug: "aquasafe-backend",
    name: "AquaSafe Backend",
    short:
      "Aquaculture platform backend integrating IoT communication and monitoring services.",
    overview:
      "AquaSafe Backend is the server-side infrastructure for an aquaculture platform, handling IoT device communication and environmental monitoring services.",
    problem:
      "Aquaculture operations need reliable backend infrastructure to collect, process, and act on IoT sensor data from farming environments.",
    approach:
      "A Python backend service that integrates IoT communication protocols and provides monitoring endpoints for aquaculture telemetry.",
    status: "active",
    categories: ["software", "robotics"],
    tags: ["Backend Development", "Python", "IoT", "Mechatronics"],
    technologies: [
      { name: "Python", category: "language", verified: true },
      { name: "IoT", category: "platform", verified: false },
    ],
    features: [
      "IoT device communication",
      "Environmental monitoring",
      "Aquaculture telemetry ingestion",
    ],
    gallery: [
      { id: "g1", src: "/placeholder/aquasafe.svg", alt: "AquaSafe monitoring", caption: "IoT telemetry dashboard", placeholder: true },
    ],
    github: "https://github.com/TechSharksAquaSafe/backend",
    liveDemo: undefined,
    icon: "HardDrive",
    color: "dt-mist",
  },
  {
    slug: "studygee",
    name: "StudyGee",
    short:
      "Nigerian learning platform for exam practice, study materials, and AI-assisted learning.",
    overview:
      "StudyGee is a Nigerian learning platform for exam practice, study materials, and AI-assisted learning. I built the backend systems powering users, subjects, questions, authentication, and study flows, with the architecture designed to support multiple platforms. This was a collaborative project built with Ejeh Oboyilo.",
    problem:
      "Students in Nigeria need accessible, localized exam practice and study materials, with AI-assisted learning to support exam preparation.",
    approach:
      "Built the backend systems (Rust/Axum) powering users, subjects, questions, authentication, and study flows, architected to support multiple platforms.",
    status: "development",
    categories: ["software", "ai"],
    tags: ["Rust", "Axum", "AI", "Education", "Backend"],
    technologies: [
      { name: "Rust", category: "language", verified: true },
      { name: "Axum", category: "framework", verified: true },
      { name: "AI", category: "platform", verified: true },
    ],
    features: ["Backend API", "AI-powered learning", "Exam practice platform", "Authentication & study flows"],
    gallery: [
      { id: "g1", src: "/studygee-logo.webp", alt: "StudyGee logo", caption: "StudyGee learning platform", placeholder: false },
    ],
    github: undefined,
    liveDemo: "https://studygee.com.ng/",
    collaboration: "Ejeh Oboyilo",
    icon: "BookOpen",
    color: "dt-lilac",
  },
  {
    slug: "nexwad",
    name: "NexWAD",
    short:
      "Campus platform for AFIT students combining marketplace, social network, lost-and-found, and real-time messaging.",
    overview:
      "NexWAD is a campus platform for AFIT students combining a marketplace, social network, lost-and-found features, and real-time messaging. The platform brings multiple student services together through a shared backend and real-time communication layer. This was a collaborative project built with Ejeh Oboyilo.",
    problem:
      "Students need a unified campus platform that brings together marketplace, social, lost-and-found, and communication features in one place.",
    approach:
      "Built a full-stack campus platform with JavaScript, React.js, Node.js, Express, MongoDB, and Socket.io for real-time communication.",
    status: "completed",
    categories: ["software"],
    tags: ["JavaScript", "React", "Node.js", "Express", "MongoDB", "Socket.io", "Campus Platform"],
    technologies: [
      { name: "JavaScript", category: "language", verified: true },
      { name: "React", category: "framework", verified: true },
      { name: "Node.js", category: "platform", verified: true },
      { name: "Express", category: "framework", verified: true },
      { name: "MongoDB", category: "database", verified: true },
      { name: "Socket.io", category: "library", verified: true },
    ],
    features: ["Marketplace", "Social network", "Lost and found", "Real-time messaging"],
    gallery: [
      { id: "g1", src: "/nexwad-logo.webp", alt: "NexWAD preview", caption: "NexWAD campus platform", placeholder: false },
    ],
    github: undefined,
    liveDemo: "https://nexwad.vercel.app/",
    collaboration: "Ejeh Oboyilo",
    icon: "ShoppingCart",
    color: "dt-violet",
  },
]

export const projectBySlug = Object.fromEntries(
  projects.map((p) => [p.slug, p]),
)

/* ------------------------------------------------------------------ */
/* Helpers                                                            */
/* ------------------------------------------------------------------ */

export function projectsInCategory(categorySlug: string): Project[] {
  return projects.filter((p) => p.categories.includes(categorySlug))
}

export function getProject(slug: string): Project | undefined {
  return projectBySlug[slug]
}

/* Placeholder thumbnail generator (inline SVG, no external asset). */
export function placeholderSrc(slug: string): string {
  return `/placeholder/${slug}.svg`
}

/* Status label + color mapping for UI. */
export const STATUS_LABEL: Record<ProjectStatus, { label: string; color: string }> = {
  planning: { label: "Planning", color: "text-secondary" },
  development: { label: "Development", color: "text-primary" },
  active: { label: "Active", color: "text-primary" },
  maintenance: { label: "Maintenance", color: "text-accent-foreground" },
  archived: { label: "Archived", color: "text-muted-foreground" },
  completed: { label: "Completed", color: "text-success" },
}

/* cn re-export convenience for components. */
export { cn }
