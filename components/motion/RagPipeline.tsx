"use client";

import { useState, type AnimationEvent, type CSSProperties } from "react";

import { useMotionVisibility } from "@/hooks/useMotionVisibility";
import type { AiSystemStory } from "@/types/content";

interface RagPipelineProps {
  readonly story: AiSystemStory;
}

export function RagPipeline({ story }: RagPipelineProps) {
  const { ref, isInView, hasEntered, pageVisible, prefersReducedMotion } =
    useMotionVisibility<HTMLElement>({ once: false, rootMargin: "-15% 0px" });
  const [hasCompleted, setHasCompleted] = useState(false);
  const sequenceState = prefersReducedMotion
    ? "complete"
    : hasCompleted
      ? "complete"
      : hasEntered
        ? isInView && pageVisible
          ? "running"
          : "paused"
        : "waiting";

  const handleAnimationEnd = (event: AnimationEvent<HTMLLIElement>) => {
    if (
      event.animationName === "rag-stage-emphasis" &&
      event.currentTarget.dataset.lastStage === "true"
    ) {
      setHasCompleted(true);
    }
  };

  return (
    <figure
      ref={ref}
      className="rag-pipeline"
      aria-labelledby="rag-pipeline-title"
      data-sequence={sequenceState}
    >
      <div className="rag-pipeline__header">
        <h3 id="rag-pipeline-title">{story.label}</h3>
        <span className="conceptual-label">Conceptual</span>
      </div>

      <ol className="rag-pipeline__stages">
        {story.stages.map((stage, index) => (
          <li
            key={stage.id}
            data-stage={stage.id}
            data-last-stage={index === story.stages.length - 1}
            style={{ "--stage-index": index } as CSSProperties}
            onAnimationEnd={handleAnimationEnd}
          >
            <span className="rag-pipeline__index" aria-hidden="true">
              {String(index + 1).padStart(2, "0")}
            </span>
            <strong>{stage.label}</strong>
            <span>{stage.description}</span>
          </li>
        ))}
      </ol>

      <figcaption>{story.summary}</figcaption>
    </figure>
  );
}
