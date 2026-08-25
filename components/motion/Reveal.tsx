"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

import { useMotionVisibility } from "@/hooks/useMotionVisibility";
import { motionTokens } from "@/lib/motion";

interface RevealProps {
  readonly children: ReactNode;
  readonly className?: string;
  readonly delay?: number;
}

export function Reveal({ children, className, delay = 0 }: RevealProps) {
  const { ref, hasEntered, prefersReducedMotion } =
    useMotionVisibility<HTMLDivElement>();

  return (
    <motion.div
      ref={ref}
      className={className ? `motion-reveal ${className}` : "motion-reveal"}
      data-revealed={hasEntered || prefersReducedMotion}
      initial={false}
      animate={
        hasEntered && !prefersReducedMotion
          ? { opacity: [0.82, 1], y: [8, 0] }
          : { opacity: 1, y: 0 }
      }
      transition={{
        delay: delay / 1000,
        duration: motionTokens.section / 1000,
        ease: motionTokens.ease,
      }}
    >
      {children}
    </motion.div>
  );
}
