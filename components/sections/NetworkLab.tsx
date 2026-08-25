import { SectionHeading } from "@/components/ui/SectionHeading";
import { profile } from "@/content/profile";
import { terminalCommands } from "@/content/terminal";

const suggestedCommandNames = [
  "help",
  "whoami",
  "projects",
  "network",
  "ai",
  "contact",
] as const;

export function NetworkLab() {
  const suggestions = suggestedCommandNames.map((name) => {
    const command = terminalCommands.find((candidate) => candidate.name === name);

    if (!command) {
      throw new Error(`Missing terminal command: ${name}`);
    }

    return command;
  });

  return (
    <>
      <SectionHeading
        id="network-heading"
        number="04"
        title="Network lab"
        description="A quiet command-line view into the networking and infrastructure layer behind the work."
      />

      <div className="network-lab-grid">
        <div className="network-lab-copy">
          <p className="eyebrow">Local interface / read-only preview</p>
          <h3>Inspect the system in plain text.</h3>
          <p>
            The terminal is a deterministic portfolio interface, designed to
            surface verified projects, experience, skills, and contact details.
            It never connects visitor input to a shell or remote command.
          </p>

          <div className="command-suggestions">
            <span>Suggested commands</span>
            <ul>
              {suggestions.map((command) => (
                <li key={command.name}>
                  <code>{command.name}</code>
                  <span>{command.description}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="terminal-window" aria-label="Static terminal preview">
          <div className="terminal-window__bar" aria-hidden="true">
            <span>OA / NET-01</span>
            <span>local · read only</span>
          </div>
          <div className="terminal-window__output">
            <p className="terminal-line terminal-line--muted">
              Portfolio network interface initialized.
            </p>
            <p className="terminal-line">
              <span className="terminal-prompt">omar@portfolio:~$</span>{" "}
              whoami
            </p>
            <p className="terminal-line">{profile.name}</p>
            <p className="terminal-line terminal-line--accent">
              {profile.hero.positioning}
            </p>
            <p className="terminal-line">
              <span className="terminal-prompt">omar@portfolio:~$</span>{" "}
              <span className="terminal-caret" aria-hidden="true" />
              <span className="visually-hidden">Ready for a command</span>
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
