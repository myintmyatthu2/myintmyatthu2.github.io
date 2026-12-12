export type SkillLevel = "hands-on" | "familiar" | "learning";

export type SkillGroupIcon =
  | "os"
  | "devops"
  | "delivery"
  | "code"
  | "database"
  | "ai";

export interface Skill {
  name: string;
  level: SkillLevel;
}

export interface SkillGroup {
  icon: SkillGroupIcon;
  title: string;
  summary: string;
  skills: Skill[];
}

export const skillLevelMeta: Record<
  SkillLevel,
  { label: string; pips: number; description: string }
> = {
  "hands-on": {
    label: "Hands-on",
    pips: 3,
    description: "Used regularly in personal labs, projects, or daily work",
  },
  familiar: {
    label: "Familiar",
    pips: 2,
    description: "Used in coursework or projects, still deepening knowledge",
  },
  learning: {
    label: "Learning",
    pips: 1,
    description: "Actively studying foundations and practicing",
  },
};

export const skillGroups: SkillGroup[] = [
  {
    icon: "os",
    title: "Operating Systems",
    summary: "Daily driver and lab environments",
    skills: [
      { name: "Linux", level: "hands-on" },
      { name: "Ubuntu", level: "hands-on" },
      { name: "Windows", level: "hands-on" },
    ],
  },
  {
    icon: "devops",
    title: "DevOps & Infrastructure",
    summary: "Used across labs, coursework, and internship delivery",
    skills: [
      { name: "Docker", level: "hands-on" },
      { name: "Kubernetes", level: "hands-on" },
      { name: "Git", level: "hands-on" },
      { name: "GitHub", level: "hands-on" },
      { name: "Containerization", level: "hands-on" },
      { name: "Linux system administration", level: "familiar" },
    ],
  },
  {
    icon: "delivery",
    title: "CI/CD & GitOps",
    summary: "Foundational delivery and Kubernetes tooling",
    skills: [
      { name: "CI/CD pipelines", level: "familiar" },
      { name: "GitOps fundamentals", level: "familiar" },
      { name: "Helm", level: "familiar" },
      { name: "Kustomize", level: "familiar" },
    ],
  },
  {
    icon: "code",
    title: "Programming & Backend",
    summary: "Academic and personal projects; microservices foundations",
    skills: [
      { name: "Python", level: "hands-on" },
      { name: "FastAPI", level: "familiar" },
      { name: "REST APIs", level: "familiar" },
      { name: "Microservices design patterns", level: "familiar" },
    ],
  },
  {
    icon: "database",
    title: "Databases",
    summary: "Modelling and querying across project stacks",
    skills: [
      { name: "PostgreSQL", level: "familiar" },
      { name: "MySQL", level: "familiar" },
      { name: "MongoDB", level: "familiar" },
      { name: "SQLite", level: "hands-on" },
    ],
  },
  {
    icon: "ai",
    title: "AI & Machine Learning",
    summary: "Coursework and project experience across the ML stack",
    skills: [
      { name: "Python", level: "hands-on" },
      { name: "Scikit-learn", level: "familiar" },
      { name: "TensorFlow", level: "familiar" },
      { name: "Computer Vision", level: "familiar" },
      { name: "NLP", level: "familiar" },
      { name: "Generative AI", level: "learning" },
      { name: "RAG applications", level: "hands-on" },
    ],
  },
];

export type ProjectAccent = "cyan" | "violet" | "emerald" | "sky";

export interface Project {
  id: "homelab" | "securitas" | "safedrive" | "floodwatch";
  title: string;
  tagline: string;
  tag: string;
  problem: string;
  solution: string;
  contribution: string;
  tech: string[];
  topics?: string[];
  accent: ProjectAccent;
  /**
   * TODO: add real repository URLs when the repos are public.
   * Leave empty to render an honest "link pending" button.
   */
  repo: string;
  /** Only set this when a real, working demo exists. */
  demo: string;
}

export const projects: Project[] = [
  {
    id: "homelab",
    title: "Kubernetes & DevOps Home Lab",
    tagline:
      "A hands-on environment for learning how Kubernetes schedules, stores, and heals real workloads.",
    tag: "Personal lab",
    problem:
      "Kubernetes is difficult to understand from documentation alone. I needed a safe place to break clusters, inspect failures, and learn orchestration by doing.",
    solution:
      "Built a personal home lab to explore cluster architecture and practice the core workload, configuration, storage, and debugging primitives.",
    contribution:
      "Set up and operated the lab environment, practiced kubectl workflows and workload management, and documented troubleshooting steps as I learned.",
    tech: ["Kubernetes", "Docker", "Linux", "kubectl"],
    topics: [
      "Control plane & workers",
      "Pods & Deployments",
      "StatefulSets",
      "DaemonSets",
      "ConfigMaps",
      "Jobs & CronJobs",
      "Volumes & PVCs",
      "Troubleshooting",
    ],
    accent: "cyan",
    repo: "",
    demo: "",
  },
  {
    id: "securitas",
    title: "SecuritasBotMM",
    tagline:
      "A Myanmar and English cybersecurity knowledge assistant powered by retrieval-augmented generation.",
    tag: "RAG · AI",
    problem:
      "Practical cybersecurity guidance is scattered across sources and often unavailable in Myanmar language, making it harder for local learners to find reliable answers.",
    solution:
      "Built a bilingual RAG assistant that answers questions from a curated knowledge base using multilingual embeddings and a locally hosted language model.",
    contribution:
      "Developed the Flask backend and retrieval pipeline, implemented document ingestion and semantic search, and connected the app to Ollama and ChromaDB.",
    tech: [
      "Python",
      "Flask",
      "LangChain",
      "Ollama",
      "ChromaDB",
      "Multilingual embeddings",
    ],
    accent: "violet",
    repo: "",
    demo: "",
  },
  {
    id: "safedrive",
    title: "SafeDriveVision",
    tagline:
      "Computer vision for driver monitoring — detecting eye states as an early drowsiness signal.",
    tag: "Computer vision",
    problem:
      "Driver drowsiness is a major road-safety risk, and visual warning signs such as prolonged eye closure are difficult to monitor manually.",
    solution:
      "Combined face detection with a lightweight image classifier to identify eye states, using eye-closure patterns as a drowsiness signal.",
    contribution:
      "Prepared the image dataset, trained the MobileNetV2 eye-state classifier, and connected YOLOv5 detection with the inference pipeline.",
    tech: ["Python", "YOLOv5", "MobileNetV2", "OpenCV", "Computer Vision"],
    accent: "emerald",
    repo: "",
    demo: "",
  },
  {
    id: "floodwatch",
    title: "AquaGuard / FloodWatch Geo",
    tagline:
      "Flood intelligence that combines geospatial data and machine learning for risk monitoring.",
    tag: "Geospatial · ML",
    problem:
      "Flood-risk insight requires combining satellite imagery, population data, and local geography — data that is hard to bring together in a lightweight tool.",
    solution:
      "Built a FastAPI service that pulls satellite and population context from Earth Engine and WorldPop, persists it through SQLAlchemy, and supports an ML risk layer.",
    contribution:
      "Designed the API and data model, integrated Google Earth Engine and Sentinel data, and implemented backend services with FastAPI and SQLite.",
    tech: [
      "Python",
      "FastAPI",
      "SQLite",
      "SQLAlchemy",
      "Google Earth Engine",
      "Sentinel",
      "WorldPop",
    ],
    accent: "sky",
    repo: "",
    demo: "",
  },
];

export interface Certification {
  name: string;
  issuer: string;
  /** Only render a verify link when a verified credential URL exists. */
  url: string;
}

export const certifications: Certification[] = [
  {
    name: "Machine Learning Specialization",
    issuer: "Andrew Ng",
    url: "",
  },
  {
    name: "Deep Learning Specialization",
    issuer: "Andrew Ng",
    url: "",
  },
  {
    name: "AWS Academy Cloud Foundations",
    issuer: "AWS Academy",
    url: "",
  },
  {
    name: "AWS Educate",
    issuer: "AWS Educate",
    url: "",
  },
  {
    name: "AI Batch 13",
    issuer: "Simbolo",
    url: "",
  },
  {
    name: "Machine Learning in Production",
    issuer: "Thar Htet San",
    url: "",
  },
];

export interface Achievement {
  stat: string;
  title: string;
  context: string;
  note: string;
}

export const achievements: Achievement[] = [
  {
    stat: "Top 20",
    title: "APTYPS Competition",
    context: "Competition ranking",
    note: "Year & certificate to be verified",
  },
  {
    stat: "Top 40",
    title: "ASEAN GeoAI Fusion 2026",
    context: "Top 40 · ASEAN-level GeoAI competition",
    note: "MCMC · 2026 · certificates in Education",
  },
  {
    stat: "2×",
    title: "University project prizes",
    context: "Two prizes for university projects",
    note: "Won for university project work",
  },
];

export type JourneyStatus = "hands-on" | "learning" | "next";

export interface JourneyStep {
  title: string;
  description: string;
  status: JourneyStatus;
}

export const journey: JourneyStep[] = [
  {
    title: "Linux",
    description:
      "Permissions, processes, package management, and troubleshooting on real lab systems.",
    status: "hands-on",
  },
  {
    title: "Networking",
    description:
      "Core protocols, addressing, DNS, and the connectivity issues behind most incidents.",
    status: "learning",
  },
  {
    title: "Docker",
    description:
      "Images, containers, volumes, networking, and Compose workflows in personal labs.",
    status: "hands-on",
  },
  {
    title: "Kubernetes",
    description:
      "Home lab practice plus an end-to-end project deployed to production with Kubernetes.",
    status: "hands-on",
  },
  {
    title: "System administration",
    description:
      "Users, services, permissions, and day-to-day troubleshooting on Linux systems.",
    status: "learning",
  },
  {
    title: "CI/CD & GitOps",
    description:
      "Pipeline concepts practiced in this portfolio's GitHub Actions workflows, plus GitOps fundamentals.",
    status: "learning",
  },
  {
    title: "Infrastructure as Code",
    description:
      "Terraform fundamentals and repeatable, version-controlled infrastructure — next on the roadmap.",
    status: "next",
  },
  {
    title: "Systems engineering",
    description:
      "Reliability, monitoring, networking, and operational ownership — next on the roadmap.",
    status: "next",
  },
];
