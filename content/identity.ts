import type { GraphDomain } from "@/types/content";

export interface IdentityDomain {
  readonly id: GraphDomain;
  readonly number: string;
  readonly label: string;
  readonly description: string;
  readonly capabilities: readonly string[];
}

export const identityDomains = [
  {
    id: "software",
    number: "01",
    label: "Software",
    description:
      "Full-stack applications, backend APIs, and internal tools built around real operational workflows.",
    capabilities: ["React & Next.js", "Spring & FastAPI", "REST APIs"],
  },
  {
    id: "network",
    number: "02",
    label: "Networks",
    description:
      "Communication networks and infrastructure approached with an engineer's understanding of the systems behind the interface.",
    capabilities: ["Cisco CLI", "Windows Server", "Active Directory"],
  },
  {
    id: "ai",
    number: "03",
    label: "AI",
    description:
      "AI-assisted systems that connect retrieval and orchestration to focused product workflows.",
    capabilities: [
      "AI full-stack development",
      "Local RAG systems",
      "AI orchestration",
    ],
  },
] as const satisfies readonly IdentityDomain[];
