import { Badge } from "@/components/ui/Badge";
import type { Domain } from "@/types/content";

const domainPresentation = {
  software: { label: "Software", variant: "software" },
  network: { label: "Networks", variant: "network" },
  infrastructure: { label: "Infrastructure", variant: "network" },
  ai: { label: "AI", variant: "ai" },
} as const;

interface DomainTagProps {
  readonly domain: Domain;
}

export function DomainTag({ domain }: DomainTagProps) {
  const presentation = domainPresentation[domain];

  return (
    <Badge variant={presentation.variant}>{presentation.label}</Badge>
  );
}
