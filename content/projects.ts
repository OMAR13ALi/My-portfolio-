import type { Project } from "@/types/content";

export const minsatProject = {
  id: "minsat",
  number: "01",
  title: "MINSAT",
  organization: "Orange Tunisia",
  context: "Final-year engineering project at Orange Tunisia.",
  period: {
    start: "February 2025",
    end: "June 2025",
    display: "February 2025 - June 2025",
  },
  summary:
    "A centralized full-stack platform supporting subscriber-management and charging-team workflows.",
  outcome: "Reduced charging-team operations from minutes to seconds.",
  domains: ["software", "network", "ai"],
  technologies: [
    "Full-stack platform",
    "Local RAG system",
    "Internal chatbot",
  ],
  highlights: [
    "Supports subscriber-management and charging-team workflows.",
    "Reduced charging-team operations from minutes to seconds.",
    "Uses an internal local RAG system and chatbot to identify claims and workflows for the charging team.",
  ],
  architecture: {
    label: "Conceptual MINSAT workflow",
    summary:
      "Operations requests flow through application services to charging workflows, with a local RAG assistant supporting the charging team.",
    conceptual: true,
    nodes: [
      { id: "operations-ui", label: "Operations UI", domain: "software" },
      {
        id: "application-services",
        label: "Application Services",
        domain: "software",
      },
      {
        id: "charging-workflows",
        label: "Charging Workflows",
        domain: "network",
      },
      {
        id: "local-rag-assistant",
        label: "Local RAG Assistant",
        domain: "ai",
      },
    ],
    edges: [
      { from: "operations-ui", to: "application-services" },
      { from: "application-services", to: "charging-workflows" },
      { from: "application-services", to: "local-rag-assistant" },
    ],
  },
  links: [],
  internalTodos: [
    {
      status: "todo",
      field: "project links",
      publicFallback: "omit",
      reason: "No repository or live URL was supplied for MINSAT.",
    },
    {
      status: "todo",
      field: "named technology stack",
      publicFallback: "omit",
      reason:
        "The approved source describes the platform and AI capabilities but does not name a detailed implementation stack.",
    },
  ],
  featured: true,
} as const satisfies Project;

export const foodSenseProject = {
  id: "foodsense",
  number: "02",
  title: "FoodSense",
  summary: "AI-powered nutrition tracker.",
  domains: ["software", "ai"],
  technologies: [
    "React Native",
    "Expo",
    "Supabase",
    "Perplexity Sonar API",
    "AI orchestration",
  ],
  highlights: [
    "Uses a four-layer orchestration pipeline for request routing, web-search decisions, model fallbacks, and response optimization.",
    "Uses selective Sonar search, fallback models, and cached AI responses to improve response quality while reducing cost and latency.",
  ],
  architecture: {
    label: "Conceptual FoodSense AI orchestration flow",
    summary:
      "The React Native app connects to Supabase and an AI orchestration flow that decides when to search, selects Sonar or a fallback model, and returns a cached response when available.",
    conceptual: true,
    nodes: [
      { id: "react-native", label: "React Native", domain: "software" },
      { id: "supabase", label: "Supabase", domain: "software" },
      {
        id: "ai-orchestration",
        label: "AI Orchestration",
        domain: "ai",
      },
      { id: "search-decision", label: "Search Decision", domain: "ai" },
      {
        id: "sonar-fallback-model",
        label: "Sonar / Fallback Model",
        domain: "ai",
      },
      { id: "cached-response", label: "Cached Response", domain: "software" },
    ],
    edges: [
      { from: "react-native", to: "supabase" },
      { from: "react-native", to: "ai-orchestration" },
      { from: "ai-orchestration", to: "search-decision" },
      { from: "search-decision", to: "sonar-fallback-model" },
      { from: "sonar-fallback-model", to: "cached-response" },
    ],
  },
  links: [],
  internalTodos: [
    {
      status: "todo",
      field: "repository URL",
      publicFallback: "omit",
      reason: "The approved source does not provide a verified repository URL.",
    },
  ],
  featured: true,
} as const satisfies Project;

export const adBotProject = {
  id: "ad-bot",
  number: "03",
  title: "AD Bot",
  summary: "Full-stack Active Directory administration tool.",
  domains: ["software", "network", "infrastructure"],
  technologies: [
    "Angular",
    "FastAPI",
    "Windows Server",
    "WinRM",
    "Active Directory",
  ],
  highlights: [
    "Manages users, groups, computers, and organizational units.",
    "Connects an Angular UI to FastAPI and secure PowerShell/WinRM automation.",
  ],
  architecture: {
    label: "Conceptual AD Bot administration flow",
    summary:
      "An Angular interface sends HTTP requests to FastAPI, which uses WinRM and PowerShell to administer Windows Server and Active Directory.",
    conceptual: true,
    nodes: [
      { id: "angular", label: "Angular", domain: "software" },
      { id: "http", label: "HTTP", domain: "network" },
      { id: "fastapi", label: "FastAPI", domain: "software" },
      {
        id: "winrm-powershell",
        label: "WinRM / PowerShell",
        domain: "infrastructure",
      },
      {
        id: "windows-server-active-directory",
        label: "Windows Server / Active Directory",
        domain: "infrastructure",
      },
    ],
    edges: [
      { from: "angular", to: "http" },
      { from: "http", to: "fastapi" },
      { from: "fastapi", to: "winrm-powershell" },
      { from: "winrm-powershell", to: "windows-server-active-directory" },
    ],
  },
  links: [],
  internalTodos: [
    {
      status: "todo",
      field: "repository URL",
      publicFallback: "omit",
      reason: "The approved source does not provide a verified repository URL.",
    },
  ],
  featured: true,
} as const satisfies Project;

export const cvAnalyzerProject = {
  id: "cv-analyzer",
  number: "04",
  title: "CV Analyzer",
  summary: "MENA-focused resume analyzer.",
  domains: ["software", "ai"],
  technologies: ["FastAPI", "OCR", "ReportLab", "Gemma 3 API"],
  highlights: [
    "Extracts resume content with OCR and produces ATS-oriented scoring and recommendations.",
    "Generates optimized PDF reports.",
    "Uses LLM-based analysis.",
  ],
  architecture: {
    label: "Conceptual CV Analyzer processing flow",
    summary:
      "A CV upload moves through OCR and structured analysis to the Gemma 3 API, then produces ATS recommendations and a PDF report.",
    conceptual: true,
    nodes: [
      { id: "cv-upload", label: "CV Upload", domain: "software" },
      { id: "ocr", label: "OCR", domain: "ai" },
      {
        id: "structured-analysis",
        label: "Structured Analysis",
        domain: "ai",
      },
      { id: "gemma-3-api", label: "Gemma 3 API", domain: "ai" },
      {
        id: "ats-recommendations",
        label: "ATS Recommendations",
        domain: "ai",
      },
      { id: "pdf-report", label: "PDF Report", domain: "software" },
    ],
    edges: [
      { from: "cv-upload", to: "ocr" },
      { from: "ocr", to: "structured-analysis" },
      { from: "structured-analysis", to: "gemma-3-api" },
      { from: "gemma-3-api", to: "ats-recommendations" },
      { from: "ats-recommendations", to: "pdf-report" },
    ],
  },
  links: [],
  internalTodos: [
    {
      status: "todo",
      field: "repository URL",
      publicFallback: "omit",
      reason: "The approved source does not provide a verified repository URL.",
    },
  ],
  featured: true,
} as const satisfies Project;

export const projects = [
  minsatProject,
  foodSenseProject,
  adBotProject,
  cvAnalyzerProject,
] as const satisfies readonly Project[];
