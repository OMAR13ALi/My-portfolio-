import { DomainTag } from "@/components/projects/DomainTag";
import { ProjectArchitecture } from "@/components/projects/ProjectArchitecture";
import type { Project } from "@/types/content";

interface ProjectCaseStudyProps {
  readonly project: Project;
}

export function ProjectCaseStudy({ project }: ProjectCaseStudyProps) {
  const titleId = `${project.id}-title`;

  return (
    <article
      id={`project-${project.id}`}
      className="project-case-study"
      aria-labelledby={titleId}
    >
      <div className="project-case-study__copy">
        <div className="project-case-study__header">
          <div className="project-case-study__index">
            <span aria-hidden="true">{project.number}</span>
            {project.organization ? <span>{project.organization}</span> : null}
          </div>
          <h3 id={titleId}>{project.title}</h3>
          {project.period ? (
            <p className="project-period">{project.period.display}</p>
          ) : null}
        </div>

        <p className="project-summary">{project.summary}</p>

        <div className="project-domains" aria-label={`${project.title} domains`}>
          {project.domains.map((domain) => (
            <DomainTag key={domain} domain={domain} />
          ))}
        </div>

        {project.context ? (
          <div className="project-fact">
            <h4>Context</h4>
            <p>{project.context}</p>
          </div>
        ) : null}

        <div className="project-fact">
          <h4>Engineering contribution</h4>
          <ul>
            {project.highlights.map((highlight) => (
              <li key={highlight}>{highlight}</li>
            ))}
          </ul>
        </div>

        {project.outcome ? (
          <div className="project-outcome">
            <span>Verified outcome</span>
            <p>{project.outcome}</p>
          </div>
        ) : null}

        <div className="project-technologies">
          <h4>Technologies &amp; systems</h4>
          <ul>
            {project.technologies.map((technology) => (
              <li key={technology}>{technology}</li>
            ))}
          </ul>
        </div>
      </div>

      <ProjectArchitecture
        projectId={project.id}
        architecture={project.architecture}
      />
    </article>
  );
}
