import { profile } from "@/content/profile";
import { projects } from "@/content/projects";
import type {
  Domain,
  GraphDomain,
  GraphDomainNode,
  GraphEdge,
  GraphProjectNode,
  GraphRootNode,
  SystemGraph,
} from "@/types/content";

const rootNode = {
  id: "omar",
  kind: "root",
  label: profile.name,
} as const satisfies GraphRootNode;

const domainNodes = [
  {
    id: "domain-software",
    kind: "domain",
    label: "Software",
    domain: "software",
  },
  {
    id: "domain-network",
    kind: "domain",
    label: "Networks",
    domain: "network",
  },
  {
    id: "domain-ai",
    kind: "domain",
    label: "AI",
    domain: "ai",
  },
] as const satisfies readonly GraphDomainNode[];

const graphDomainByProjectDomain = {
  software: "software",
  network: "network",
  infrastructure: "network",
  ai: "ai",
} as const satisfies Record<Domain, GraphDomain>;

const domainNodeIdByDomain = {
  software: "domain-software",
  network: "domain-network",
  ai: "domain-ai",
} as const satisfies Record<GraphDomain, GraphDomainNode["id"]>;

const projectNodes = projects.map(
  (project) =>
    ({
      id: `project-${project.id}`,
      kind: "project",
      label: project.title,
      projectId: project.id,
    }) as const,
) satisfies readonly GraphProjectNode[];

const rootEdges = domainNodes.map(
  (node) =>
    ({
      id: `omar-to-${node.domain}`,
      from: rootNode.id,
      to: node.id,
      domain: node.domain,
    }) as const,
) satisfies readonly GraphEdge[];

const projectEdges = projects.flatMap((project) => {
  const graphDomains = new Set(
    project.domains.map((domain) => graphDomainByProjectDomain[domain]),
  );

  return [...graphDomains].map(
    (domain) =>
      ({
        id: `${domain}-to-${project.id}`,
        from: domainNodeIdByDomain[domain],
        to: `project-${project.id}`,
        domain,
      }) as const,
  );
}) satisfies readonly GraphEdge[];

export const systemGraph = {
  nodes: [rootNode, ...domainNodes, ...projectNodes],
  edges: [...rootEdges, ...projectEdges],
  summary:
    "Omar connects Software, Networks, and AI. MINSAT connects to all three domains; FoodSense and CV Analyzer connect to Software and AI; AD Bot connects to Software and Networks.",
} as const satisfies SystemGraph;
