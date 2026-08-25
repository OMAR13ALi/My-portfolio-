import { ArrowUpRight } from "lucide-react";
import type { AnchorHTMLAttributes, ReactNode } from "react";

import { cn } from "@/lib/cn";
import type { HttpsUrl } from "@/types/content";

interface ExternalLinkProps
  extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "target" | "rel"> {
  readonly href: HttpsUrl;
  readonly children: ReactNode;
}

export function ExternalLink({
  href,
  children,
  className,
  ...props
}: ExternalLinkProps) {
  return (
    <a
      {...props}
      href={href}
      className={cn("external-link", className)}
      target="_blank"
      rel="noopener noreferrer"
    >
      <span>{children}</span>
      <ArrowUpRight aria-hidden="true" size={16} strokeWidth={1.75} />
      <span className="visually-hidden"> (opens in a new tab)</span>
    </a>
  );
}
