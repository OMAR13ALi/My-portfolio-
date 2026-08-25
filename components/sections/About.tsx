import { SectionHeading } from "@/components/ui/SectionHeading";
import { education } from "@/content/experience";
import { certifications, involvement, languages } from "@/content/skills";

export function About() {
  return (
    <>
      <SectionHeading
        id="about-heading"
        number="07"
        title="About"
        description="The academic foundation, community responsibility, and communication skills behind the engineering work."
      />

      <div className="about-grid">
        <article className="evidence-block evidence-block--education">
          <div className="evidence-block__heading">
            <span aria-hidden="true">A</span>
            <h3>Education</h3>
          </div>
          <ol>
            {education.map((entry) => (
              <li key={entry.id}>
                <time>{entry.period.display}</time>
                <strong>{entry.credential}</strong>
                <span>{entry.institution}</span>
                <span>{entry.location}</span>
              </li>
            ))}
          </ol>
        </article>

        <article className="evidence-block evidence-block--certifications">
          <div className="evidence-block__heading">
            <span aria-hidden="true">B</span>
            <h3>Certifications</h3>
          </div>
          <ul className="certification-list">
            {certifications.map((certification) => (
              <li key={certification.id}>{certification.name}</li>
            ))}
          </ul>
          <p className="evidence-block__note">
            Shown as CV records without external credential links or badge
            claims.
          </p>
        </article>

        <article className="evidence-block evidence-block--involvement">
          <div className="evidence-block__heading">
            <span aria-hidden="true">C</span>
            <h3>IEEE involvement</h3>
          </div>
          <ol>
            {involvement.map((entry) => (
              <li key={entry.id}>
                <time>{entry.period.display}</time>
                <strong>{entry.role}</strong>
                <span>{entry.organization}</span>
                <span>{entry.location}</span>
                {entry.highlights.map((highlight) => (
                  <p key={highlight}>{highlight}</p>
                ))}
              </li>
            ))}
          </ol>
        </article>

        <article className="evidence-block evidence-block--languages">
          <div className="evidence-block__heading">
            <span aria-hidden="true">D</span>
            <h3>Languages</h3>
          </div>
          <dl className="language-list">
            {languages.map((language) => (
              <div key={language.id}>
                <dt>{language.name}</dt>
                {"proficiency" in language ? (
                  <dd>{language.proficiency}</dd>
                ) : null}
              </div>
            ))}
          </dl>
        </article>
      </div>
    </>
  );
}
