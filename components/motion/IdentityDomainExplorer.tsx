"use client";

import { useState } from "react";

import { DrawPath } from "@/components/motion/DrawPath";
import type { IdentityDomain } from "@/content/identity";
import type { GraphDomain } from "@/types/content";

interface IdentityDomainExplorerProps {
  readonly domains: readonly IdentityDomain[];
}

export function IdentityDomainExplorer({
  domains,
}: IdentityDomainExplorerProps) {
  const [selectedDomain, setSelectedDomain] = useState<GraphDomain>(
    domains[0]?.id ?? "software",
  );

  return (
    <div className="identity-domain-system" data-selected-domain={selectedDomain}>
      <div className="identity-system-map" aria-hidden="true">
        <span className="identity-system-map__root">Omar</span>
        <svg viewBox="0 0 600 150" focusable="false">
          {domains.map((domain, index) => {
            const x = ((index + 1) * 600) / (domains.length + 1);
            const d = `M 300 8 V 54 H ${x} V 126`;
            return (
              <DrawPath
                key={domain.id}
                d={d}
                active={selectedDomain === domain.id}
                className={`identity-path--${domain.id}`}
              />
            );
          })}
        </svg>
        <div className="identity-system-map__domains">
          {domains.map((domain) => (
            <span key={domain.id} data-domain={domain.id}>
              {domain.label}
            </span>
          ))}
        </div>
      </div>

      <div className="identity-grid">
      {domains.map((domain) => {
        const isSelected = selectedDomain === domain.id;

        return (
          <article
            key={domain.id}
            className="identity-domain"
            data-domain={domain.id}
            data-selected={isSelected}
          >
            <div className="identity-domain__header">
              <span className="identity-domain__number" aria-hidden="true">
                {domain.number}
              </span>
              <h3>{domain.label}</h3>
              <button
                type="button"
                className="identity-domain__select"
                aria-label={`Emphasize ${domain.label} domain`}
                aria-pressed={isSelected}
                onClick={() => setSelectedDomain(domain.id)}
                onFocus={() => setSelectedDomain(domain.id)}
              >
                <span aria-hidden="true">{isSelected ? "Selected" : "Select"}</span>
              </button>
            </div>
            <p>{domain.description}</p>
            <ul aria-label={`${domain.label} capabilities`}>
              {domain.capabilities.map((capability) => (
                <li key={capability}>{capability}</li>
              ))}
            </ul>
          </article>
        );
      })}
      </div>
    </div>
  );
}
