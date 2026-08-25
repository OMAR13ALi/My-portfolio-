import type { ReactNode } from "react";

import { cn } from "@/lib/cn";

type BadgeVariant = "neutral" | "software" | "network" | "ai" | "status";

interface BadgeProps {
  readonly children: ReactNode;
  readonly variant?: BadgeVariant;
  readonly className?: string;
}

export function Badge({
  children,
  variant = "neutral",
  className,
}: BadgeProps) {
  return (
    <span className={cn("badge", `badge--${variant}`, className)}>
      {children}
    </span>
  );
}
