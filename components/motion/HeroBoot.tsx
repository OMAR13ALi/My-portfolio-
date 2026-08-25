"use client";

import { useCallback, useEffect, useState, type ReactNode } from "react";

import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import {
  bootSequence,
  claimBootSession,
  resolveBootMode,
} from "@/lib/motion";

interface HeroBootProps {
  readonly children: ReactNode;
}

export function HeroBoot({ children }: HeroBootProps) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [isBooting, setIsBooting] = useState(false);
  const [hasHydrated, setHasHydrated] = useState(false);

  const finish = useCallback(() => setIsBooting(false), []);

  useEffect(() => {
    const sessionState = claimBootSession(window.sessionStorage);
    const frame = window.requestAnimationFrame(() => {
      setHasHydrated(true);
      setIsBooting(
        resolveBootMode({ prefersReducedMotion, sessionState }) === "play",
      );
    });
    return () => window.cancelAnimationFrame(frame);
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (!isBooting) {
      return;
    }

    const timeout = window.setTimeout(finish, bootSequence.duration);
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" || event.key === "Enter") {
        finish();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.clearTimeout(timeout);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [finish, isBooting]);

  return (
    <div
      className="hero-boot"
      data-boot-state={isBooting ? "running" : "ready"}
      data-enhanced={hasHydrated}
    >
      <div className="hero-boot__content">{children}</div>
      {isBooting ? (
        <div className="hero-boot__sequence">
          <div className="hero-boot__console" aria-hidden="true">
            {bootSequence.lines.map((line, index) => (
              <span key={line} style={{ "--boot-line": index } as React.CSSProperties}>
                {line}
              </span>
            ))}
          </div>
          <button className="hero-boot__skip" type="button" onClick={finish}>
            Skip intro
            <kbd>Esc</kbd>
          </button>
        </div>
      ) : null}
    </div>
  );
}
