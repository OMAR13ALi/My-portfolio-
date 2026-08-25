"use client";

import { useState, type AnimationEvent, type CSSProperties } from "react";

import { Connector } from "@/components/projects/Connector";
import { SystemNode } from "@/components/projects/SystemNode";
import { useMotionVisibility } from "@/hooks/useMotionVisibility";
import type {
  ProjectArchitecture as ProjectArchitectureData,
  ProjectArchitectureNode,
} from "@/types/content";

interface ProjectArchitectureProps {
  readonly projectId: string;
  readonly architecture: ProjectArchitectureData;
}

function getNode(
  nodes: ReadonlyMap<string, ProjectArchitectureNode>,
  id: string,
) {
  const node = nodes.get(id);

  if (!node) {
    throw new Error(`Architecture node "${id}" is not defined.`);
  }

  return node;
}

export function ProjectArchitecture({
  projectId,
  architecture,
}: ProjectArchitectureProps) {
  const { ref, isInView, hasEntered, pageVisible, prefersReducedMotion } =
    useMotionVisibility<HTMLElement>({ once: false, rootMargin: "-18% 0px" });
  const [hasCompleted, setHasCompleted] = useState(false);
  const nodeById = new Map(architecture.nodes.map((node) => [node.id, node]));
  const titleId = `${projectId}-architecture-title`;
  const sequenceState = prefersReducedMotion
    ? "complete"
    : hasCompleted
      ? "complete"
      : hasEntered
        ? isInView && pageVisible
          ? "running"
          : "paused"
        : "waiting";
  const motionKind = projectId === "ad-bot" ? "packet" : "request";

  const handleAnimationEnd = (event: AnimationEvent<HTMLLIElement>) => {
    if (
      event.animationName === "architecture-relation-emphasis" &&
      event.currentTarget.dataset.lastRelation === "true"
    ) {
      setHasCompleted(true);
    }
  };

  return (
    <figure
      ref={ref}
      className="project-architecture"
      aria-labelledby={titleId}
      data-sequence={sequenceState}
      data-motion-kind={motionKind}
    >
      <div className="project-architecture__header">
        <h4 id={titleId}>{architecture.label}</h4>
        {architecture.conceptual ? (
          <span className="conceptual-label">Conceptual</span>
        ) : null}
      </div>

      <ol
        className="architecture-relations"
        aria-label="Architecture relationships"
      >
        {architecture.edges.map((edge, index) => {
          const fromNode = getNode(nodeById, edge.from);
          const toNode = getNode(nodeById, edge.to);

          return (
            <li
              key={`${edge.from}-${edge.to}`}
              data-last-relation={index === architecture.edges.length - 1}
              style={{ "--relation-index": index } as CSSProperties}
              onAnimationEnd={handleAnimationEnd}
            >
              <SystemNode node={fromNode} />
              <Connector
                from={fromNode.label}
                to={toNode.label}
                label={edge.label}
              />
              <SystemNode node={toNode} />
            </li>
          );
        })}
      </ol>

      <figcaption>{architecture.summary}</figcaption>
    </figure>
  );
}
