import type { GraphEdge, SystemGraph } from "@/types/content";

export type GraphActivationTarget = "home" | "identity" | `project-${string}`;
export type GraphVisualState =
  | "static"
  | "inactive"
  | "active"
  | "visited"
  | "complete";

function projectIndex(projectNodeId: string, projectIds: readonly string[]) {
  return projectIds.indexOf(projectNodeId.replace(/^project-/, ""));
}

export function getGraphEdgeVisualState({
  edge,
  graph,
  activeTarget,
  projectIds,
  reducedMotion,
}: {
  readonly edge: GraphEdge;
  readonly graph: SystemGraph;
  readonly activeTarget: GraphActivationTarget | null;
  readonly projectIds: readonly string[];
  readonly reducedMotion: boolean;
}): GraphVisualState {
  if (reducedMotion) {
    return "complete";
  }

  if (!activeTarget) {
    return "static";
  }

  const isRootEdge = edge.from === "omar";

  if (activeTarget === "home") {
    return isRootEdge ? "inactive" : "inactive";
  }

  if (activeTarget === "identity") {
    return isRootEdge ? "active" : "inactive";
  }

  const activeProjectId = activeTarget.replace(/^project-/, "");
  const activeProjectNode = graph.nodes.find(
    (node) => node.kind === "project" && node.projectId === activeProjectId,
  );

  if (!activeProjectNode) {
    return "static";
  }

  const activeDomains = new Set(
    graph.edges
      .filter((candidate) => candidate.to === activeProjectNode.id)
      .map((candidate) => candidate.domain),
  );

  if (isRootEdge) {
    return activeDomains.has(edge.domain) ? "active" : "visited";
  }

  const edgeProjectIndex = projectIndex(edge.to, projectIds);
  const activeProjectIndex = projectIds.indexOf(activeProjectId);

  if (edge.to === activeProjectNode.id) {
    return "active";
  }

  return edgeProjectIndex < activeProjectIndex ? "visited" : "inactive";
}
