import { Terminal } from "@/components/terminal/Terminal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function NetworkLab() {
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
          <p className="eyebrow">Local interface / read-only simulation</p>
          <h3>Inspect the system in plain text.</h3>
          <p>
            The terminal is a deterministic portfolio interface, designed to
            surface verified projects, experience, skills, and contact details.
            It never connects visitor input to a shell or remote command.
          </p>

          <p className="network-lab-note">
            Use the visible command chips or type <code>help</code>. Command
            history is available with the Up and Down arrow keys.
          </p>
        </div>

        <Terminal label="Portfolio terminal" />
      </div>
    </>
  );
}
