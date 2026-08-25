import type { ReactNode } from "react";

import { cn } from "@/lib/cn";

interface SectionShellProps {
  readonly id: string;
  readonly labelledBy: string;
  readonly children: ReactNode;
  readonly className?: string;
  readonly contentClassName?: string;
  readonly topology?: boolean;
}

export function SectionShell({
  id,
  labelledBy,
  children,
  className,
  contentClassName,
  topology = false,
}: SectionShellProps) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cn("section-shell", topology && "topology-field", className)}
    >
      <div className={cn("section-shell__inner", contentClassName)}>
        {children}
      </div>
    </section>
  );
}
