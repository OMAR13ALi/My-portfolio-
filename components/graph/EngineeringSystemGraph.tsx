"use client";

import { useEffect, useRef, useState, type RefObject } from "react";

import { projects } from "@/content/projects";
import { systemGraph } from "@/content/systemGraph";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import {
  getGraphEdgeVisualState,
  type GraphActivationTarget,
  type GraphVisualState,
} from "@/lib/systemGraphMotion";
import type {
  GraphDomain,
  GraphDomainNode,
  GraphNode,
  GraphProjectNode,
  GraphRootNode,
} from "@/types/content";

const viewBox = {
  width: 1200,
  height: 560,
  rootY: 54,
  domainY: 210,
  projectY: 480,
} as const;

const nodeWidth = {
  root: 184,
  domain: 184,
  project: 210,
} as const;

const domainClassName: Record<GraphDomain, string> = {
  software: "graph-accent--software",
  network: "graph-accent--network",
  ai: "graph-accent--ai",
};

function getNodesByKind() {
  const nodes: readonly GraphNode[] = systemGraph.nodes;
  const root = nodes.find(
    (node): node is GraphRootNode => node.kind === "root",
  );

  if (!root) {
    throw new Error("The engineering graph requires a root node.");
  }

  return {
    root,
    domains: nodes.filter(
      (node): node is GraphDomainNode => node.kind === "domain",
    ),
    projects: nodes.filter(
      (node): node is GraphProjectNode => node.kind === "project",
    ),
  };
}

function distribute(index: number, count: number) {
  return (viewBox.width / (count + 1)) * (index + 1);
}

const graphTargets = [
  "home",
  "identity",
  ...projects.map((project) => `project-${project.id}` as const),
] as const satisfies readonly GraphActivationTarget[];

function useGraphActivation(reducedMotion: boolean) {
  const [activeTarget, setActiveTarget] =
    useState<GraphActivationTarget | null>(null);

  useEffect(() => {
    if (reducedMotion) {
      return;
    }

    const targets = graphTargets
      .map((id) => document.getElementById(id))
      .filter((target): target is HTMLElement => Boolean(target));

    if (typeof IntersectionObserver === "undefined") {
      const frame = window.requestAnimationFrame(() =>
        setActiveTarget("identity"),
      );
      return () => window.cancelAnimationFrame(frame);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const activeEntry = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => {
            const viewportCenter = window.innerHeight / 2;
            const aCenter = a.boundingClientRect.top + a.boundingClientRect.height / 2;
            const bCenter = b.boundingClientRect.top + b.boundingClientRect.height / 2;
            return (
              Math.abs(aCenter - viewportCenter) -
              Math.abs(bCenter - viewportCenter)
            );
          })[0];

        const targetId = activeEntry?.target.id as GraphActivationTarget | undefined;
        if (targetId && graphTargets.some((candidate) => candidate === targetId)) {
          setActiveTarget(targetId);
        }
      },
      { rootMargin: "-28% 0px -48% 0px", threshold: 0 },
    );

    for (const target of targets) {
      observer.observe(target);
    }

    return () => observer.disconnect();
  }, [reducedMotion]);

  return activeTarget;
}

function useResponsiveGraphGeometry(
  graphRef: RefObject<HTMLElement | null>,
) {
  const [geometry, setGeometry] = useState({ compact: false, revision: 0 });

  useEffect(() => {
    const graph = graphRef.current;

    if (!graph) {
      return;
    }

    const update = () => {
      const compact = graph.getBoundingClientRect().width < 900;
      setGeometry((current) => ({
        compact,
        revision: current.revision + 1,
      }));
    };

    let frame = window.requestAnimationFrame(update);
    const observer =
      "ResizeObserver" in window
        ? new ResizeObserver(() => {
            window.cancelAnimationFrame(frame);
            frame = window.requestAnimationFrame(update);
          })
        : null;
    observer?.observe(graph);

    void document.fonts?.ready.then(() => {
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(update);
    });

    return () => {
      window.cancelAnimationFrame(frame);
      observer?.disconnect();
    };
  }, [graphRef]);

  return geometry;
}

export function EngineeringSystemGraph() {
  const { root, domains, projects } = getNodesByKind();
  const graphRef = useRef<HTMLElement | null>(null);
  const reducedMotion = usePrefersReducedMotion();
  const activeTarget = useGraphActivation(reducedMotion);
  const geometry = useResponsiveGraphGeometry(graphRef);
  const projectIds = projects.map((project) => project.projectId);
  const nodePositions = new Map<string, { x: number; y: number }>([
    [root.id, { x: viewBox.width / 2, y: viewBox.rootY }],
    ...domains.map((node, index) => [
      node.id,
      { x: distribute(index, domains.length), y: viewBox.domainY },
    ] as const),
    ...projects.map((node, index) => [
      node.id,
      { x: distribute(index, projects.length), y: viewBox.projectY },
    ] as const),
  ]);

  const relationships = domains.map((domain) => ({
    domain,
    projects: projects.filter((project) =>
      systemGraph.edges.some(
        (edge) => edge.from === domain.id && edge.to === project.id,
      ),
    ),
  }));

  const nodeState = (node: GraphNode): GraphVisualState => {
    if (reducedMotion) {
      return "complete";
    }
    if (!activeTarget) {
      return "static";
    }
    if (node.kind === "root") {
      return activeTarget === "home" ? "active" : "visited";
    }
    if (activeTarget === "home") {
      return "inactive";
    }
    if (node.kind === "domain") {
      if (activeTarget === "identity") {
        return "active";
      }
      const activeNodeId = activeTarget;
      const isRelated = systemGraph.edges.some(
        (edge) =>
          edge.from === node.id && edge.to === activeNodeId,
      );
      return isRelated ? "active" : "visited";
    }
    if (activeTarget === "identity") {
      return "inactive";
    }
    const activeIndex = projectIds.indexOf(activeTarget.replace(/^project-/, ""));
    const nodeIndex = projectIds.indexOf(node.projectId);
    return node.id === activeTarget
      ? "active"
      : nodeIndex < activeIndex
        ? "visited"
        : "inactive";
  };

  return (
    <figure
      ref={graphRef}
      className="engineering-graph"
      aria-labelledby="engineering-graph-title"
      data-active-target={activeTarget ?? "static"}
      data-motion={reducedMotion ? "reduced" : activeTarget ? "enhanced" : "static"}
      data-geometry-revision={geometry.revision}
    >
      <div className="engineering-graph__heading">
        <div>
          <p className="eyebrow">System topology / verified relationships</p>
          <h3 id="engineering-graph-title">One engineer. Three connected domains.</h3>
        </div>
        <span className="engineering-graph__status">
          {activeTarget?.startsWith("project-")
            ? `Tracking / ${activeTarget.replace("project-", "")}`
            : activeTarget === "identity"
              ? "Domains active / 03"
              : "System map / 04 projects"}
        </span>
      </div>

      <div className="engineering-graph__desktop" aria-hidden="true">
        <svg
          className="engineering-graph__svg"
          viewBox={`0 0 ${viewBox.width} ${viewBox.height}`}
          focusable="false"
        >
          <g className="engineering-graph__edges">
            {systemGraph.edges.map((edge, edgeIndex) => {
              const from = nodePositions.get(edge.from);
              const to = nodePositions.get(edge.to);

              if (!from || !to) {
                throw new Error(`Graph edge "${edge.id}" has an invalid endpoint.`);
              }

              const isRootEdge = edge.from === root.id;
              const routeY = isRootEdge
                ? 128
                : (geometry.compact ? 306 : 294) + (edgeIndex % 3) * 36;
              const domain = edge.domain;
              const visualState = getGraphEdgeVisualState({
                edge,
                graph: systemGraph,
                activeTarget,
                projectIds,
                reducedMotion,
              });

              return (
                <path
                  key={edge.id}
                  data-edge-id={edge.id}
                  data-from={edge.from}
                  data-to={edge.to}
                  data-state={visualState}
                  className={domain ? domainClassName[domain] : undefined}
                  d={`M ${from.x} ${from.y + 31} V ${routeY} H ${to.x} V ${to.y - 31}`}
                  pathLength="1"
                  vectorEffect="non-scaling-stroke"
                />
              );
            })}
          </g>

          <g className="engineering-graph__nodes">
            <g
              data-node-id={root.id}
              data-state={nodeState(root)}
              transform={`translate(${viewBox.width / 2}, ${viewBox.rootY})`}
            >
              <rect
                x={nodeWidth.root / -2}
                y="-31"
                width={nodeWidth.root}
                height="62"
                rx="5"
              />
              <text textAnchor="middle" dominantBaseline="middle">
                {root.label.toUpperCase()}
              </text>
            </g>

            {domains.map((node, index) => {
              const x = distribute(index, domains.length);
              return (
                <g
                  key={node.id}
                  className={domainClassName[node.domain]}
                  data-node-id={node.id}
                  data-state={nodeState(node)}
                  transform={`translate(${x}, ${viewBox.domainY})`}
                >
                  <rect
                    x={nodeWidth.domain / -2}
                    y="-31"
                    width={nodeWidth.domain}
                    height="62"
                    rx="5"
                  />
                  <text textAnchor="middle" dominantBaseline="middle">
                    {node.label.toUpperCase()}
                  </text>
                </g>
              );
            })}

            {projects.map((node, index) => {
              const x = distribute(index, projects.length);
              return (
                <g
                  key={node.id}
                  data-node-id={node.id}
                  data-state={nodeState(node)}
                  transform={`translate(${x}, ${viewBox.projectY})`}
                >
                  <rect
                    x={nodeWidth.project / -2}
                    y="-31"
                    width={nodeWidth.project}
                    height="62"
                    rx="5"
                  />
                  <text textAnchor="middle" dominantBaseline="middle">
                    {node.label}
                  </text>
                </g>
              );
            })}
          </g>
        </svg>
      </div>

      <div className="engineering-graph__mobile" aria-hidden="true">
        <div className="graph-mobile-root" data-state={nodeState(root)}>
          {root.label}
        </div>
        <div className="graph-mobile-branches">
          {relationships.map(({ domain, projects: relatedProjects }) => (
            <div
              key={domain.id}
              className={`graph-mobile-branch ${domainClassName[domain.domain]}`}
              data-state={nodeState(domain)}
            >
              <div className="graph-mobile-domain">{domain.label}</div>
              <ul>
                {relatedProjects.map((project) => (
                  <li key={project.id} data-state={nodeState(project)}>
                    {project.label}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <figcaption className="engineering-graph__summary">
        <p>{systemGraph.summary}</p>
        <ul aria-label="Domain to project relationships">
          {relationships.map(({ domain, projects: relatedProjects }) => (
            <li key={domain.id}>
              <strong>{domain.label}:</strong>{" "}
              {relatedProjects.map((project) => project.label).join(", ")}.
            </li>
          ))}
        </ul>
      </figcaption>
    </figure>
  );
}
