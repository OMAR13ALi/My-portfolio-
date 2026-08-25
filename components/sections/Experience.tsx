import { SectionHeading } from "@/components/ui/SectionHeading";
import { experience } from "@/content/experience";

export function Experience() {
  return (
    <>
      <SectionHeading
        id="experience-heading"
        number="06"
        title="Engineering log"
        description="Professional work recorded through the systems built, the layers connected, and the operational problems addressed."
      />

      <ol className="experience-log" aria-label="Professional experience">
        {experience.map((entry, index) => (
          <li key={entry.id} className="experience-entry">
            <article>
              <div className="experience-entry__rail" aria-hidden="true">
                <span>{String(index + 1).padStart(2, "0")}</span>
              </div>

              <div className="experience-entry__heading">
                <p className="eyebrow">{entry.organization}</p>
                <h3>{entry.role}</h3>
              </div>

              <dl className="experience-entry__meta">
                <div>
                  <dt>Period</dt>
                  <dd>
                    <time>{entry.period.display}</time>
                  </dd>
                </div>
                <div>
                  <dt>Location</dt>
                  <dd>{entry.location}</dd>
                </div>
              </dl>

              <ul className="experience-entry__highlights">
                {entry.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>

              {"relatedProjectIds" in entry
                ? entry.relatedProjectIds.map((projectId) => (
                    <a
                      key={projectId}
                      className="experience-entry__project"
                      href={`#project-${projectId}`}
                    >
                      View related case study
                    </a>
                  ))
                : null}
            </article>
          </li>
        ))}
      </ol>
    </>
  );
}
