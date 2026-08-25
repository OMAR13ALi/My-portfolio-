"use client";

import { useEffect, useRef, useState } from "react";

import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

export function useMotionVisibility<T extends Element>({
  once = true,
  rootMargin = "-12% 0px -12% 0px",
}: {
  readonly once?: boolean;
  readonly rootMargin?: string;
} = {}) {
  const ref = useRef<T | null>(null);
  const prefersReducedMotion = usePrefersReducedMotion();
  const [isInView, setIsInView] = useState(false);
  const [hasEntered, setHasEntered] = useState(false);
  const [pageVisible, setPageVisible] = useState(true);

  useEffect(() => {
    const handleVisibility = () =>
      setPageVisible(document.visibilityState !== "hidden");
    document.addEventListener("visibilitychange", handleVisibility);
    return () =>
      document.removeEventListener("visibilitychange", handleVisibility);
  }, []);

  useEffect(() => {
    const element = ref.current;

    if (!element || prefersReducedMotion) {
      return;
    }

    if (typeof IntersectionObserver === "undefined") {
      const frame = window.requestAnimationFrame(() => {
        setIsInView(true);
        setHasEntered(true);
      });
      return () => window.cancelAnimationFrame(frame);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        const nextInView = entry.isIntersecting;
        setIsInView(nextInView);
        if (nextInView) {
          setHasEntered(true);
          if (once) {
            observer.disconnect();
          }
        }
      },
      { rootMargin, threshold: 0.18 },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [once, prefersReducedMotion, rootMargin]);

  return {
    ref,
    isInView: prefersReducedMotion || isInView,
    hasEntered: prefersReducedMotion || hasEntered,
    pageVisible,
    prefersReducedMotion,
  } as const;
}
