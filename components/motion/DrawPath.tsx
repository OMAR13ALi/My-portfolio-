"use client";

import { motion } from "motion/react";

import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { motionTokens } from "@/lib/motion";

interface DrawPathProps {
  readonly d: string;
  readonly active: boolean;
  readonly className?: string;
}

export function DrawPath({ d, active, className }: DrawPathProps) {
  const prefersReducedMotion = usePrefersReducedMotion();

  return (
    <>
      <path className="draw-path__base" d={d} pathLength="1" />
      <motion.path
        className={className ? `draw-path__active ${className}` : "draw-path__active"}
        d={d}
        pathLength="1"
        initial={false}
        animate={{
          opacity: active || prefersReducedMotion ? 1 : 0,
          pathLength: active || prefersReducedMotion ? 1 : 0,
        }}
        transition={{
          duration: prefersReducedMotion ? 0 : motionTokens.section / 1000,
          ease: motionTokens.ease,
        }}
      />
    </>
  );
}
