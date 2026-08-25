import { DomainTag } from "@/components/projects/DomainTag";
import type { ProjectArchitectureNode } from "@/types/content";

interface SystemNodeProps {
  readonly node: ProjectArchitectureNode;
}

export function SystemNode({ node }: SystemNodeProps) {
  return (
    <div className="system-node" data-domain={node.domain}>
      <span className="system-node__label">{node.label}</span>
      <DomainTag domain={node.domain} />
    </div>
  );
}
