import { ExternalLink } from "@/components/ui/ExternalLink";
import type { TerminalHistoryEntry } from "@/lib/terminal/history";
import type { TerminalRenderResult } from "@/lib/terminal/parser";

function DomainList({ domains }: { readonly domains: readonly string[] }) {
  return <span className="terminal-domains">[{domains.join(" / ")}]</span>;
}

function TerminalRenderOutput({ result }: { readonly result: TerminalRenderResult }) {
  switch (result.command) {
    case "help":
      return (
        <ul className="terminal-output-list terminal-help-list">
          {result.content.map((command) => (
            <li key={command.name}>
              <code>{command.usage}</code>
              <span>{command.description}</span>
            </li>
          ))}
        </ul>
      );
    case "whoami":
      return (
        <div className="terminal-output-stack">
          <strong>{result.content.name}</strong>
          <span className="terminal-line--accent">{result.content.positioning}</span>
        </div>
      );
    case "skills":
      return (
        <ul className="terminal-output-list">
          {result.content.map((group) => (
            <li key={group.id}>
              <strong>{group.label}</strong>
              <span>{group.skills.join(" · ")}</span>
            </li>
          ))}
        </ul>
      );
    case "projects":
      return (
        <ul className="terminal-output-list">
          {result.content.map((project) => (
            <li key={project.id}>
              <strong>{project.title}</strong>
              <DomainList domains={project.domains} />
              <span>{project.summary}</span>
            </li>
          ))}
        </ul>
      );
    case "experience":
      return (
        <ul className="terminal-output-list">
          {result.content.map((entry) => (
            <li key={entry.id}>
              <strong>{entry.role}</strong>
              <span>{entry.organization} · {entry.period.display}</span>
            </li>
          ))}
        </ul>
      );
    case "certifications":
      return (
        <ul className="terminal-output-list">
          {result.content.map((certification) => (
            <li key={certification.id}>{certification.name}</li>
          ))}
        </ul>
      );
    case "network":
    case "ai":
      return (
        <div className="terminal-output-stack">
          <span>{result.content.skills.join(" · ")}</span>
          <span>
            Projects: {result.content.projects.map((project) => project.title).join(", ")}
          </span>
        </div>
      );
    case "contact":
      return (
        <ul className="terminal-output-list terminal-contact-list">
          <li>
            <a href={result.content.email.href}>{result.content.email.label}</a>
          </li>
          <li>
            <ExternalLink href={result.content.github.href}>
              {result.content.github.label}
            </ExternalLink>
          </li>
          <li>
            <ExternalLink href={result.content.linkedin.href}>
              {result.content.linkedin.label}
            </ExternalLink>
          </li>
        </ul>
      );
  }
}

export function TerminalHistory({
  entries,
}: {
  readonly entries: readonly TerminalHistoryEntry[];
}) {
  return (
    <div className="terminal-history" role="region" aria-label="Terminal history">
      {entries.map((entry) => (
        <article className="terminal-entry" key={entry.id}>
          <p className="terminal-line terminal-command-line">
            {`omar@portfolio:~$ ${entry.input}`}
          </p>
          <div className="terminal-entry__output">
            {entry.result.kind === "unknown" ? (
              <p className="terminal-error">{entry.result.message}</p>
            ) : (
              <TerminalRenderOutput result={entry.result} />
            )}
          </div>
        </article>
      ))}
    </div>
  );
}
