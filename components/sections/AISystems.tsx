import { RagPipeline } from "@/components/motion/RagPipeline";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { minsatRagStory } from "@/content/aiSystems";

export function AISystems() {
  return (
    <>
      <SectionHeading
        id="ai-heading"
        number="05"
        title="AI systems"
        description="Applied AI as a traceable system: source material enters, relevant context is retrieved, and a focused response leaves."
      />

      <div className="ai-system-grid">
        <div className="ai-system-copy">
          <p className="eyebrow">Applied context / MINSAT</p>
          <h3>Retrieval before response.</h3>
          <p>{minsatRagStory.context}</p>
          <p className="ai-system-note">
            This is a conceptual representation of the assistant workflow. It
            explains the engineering pattern without disclosing confidential
            production architecture or data.
          </p>
        </div>

        <RagPipeline story={minsatRagStory} />
      </div>
    </>
  );
}
