import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { projects } from "@/content/projects";
import { skillGroups } from "@/content/skills";

export function Stack() {
  const projectById = new Map(projects.map((project) => [project.id, project]));

  return (
    <>
      <SectionHeading
        id="stack-heading"
        number="03"
        title="Engineering stack"
        description="A capability map grounded in shipped systems and CV-backed tools—not percentages or abstract proficiency scores."
      />

      <div className="stack-map" aria-label="Engineering stack by domain">
        {skillGroups.map((group, index) => {
          const relatedProjects = group.relatedProjectIds.map((projectId) => {
            const project = projectById.get(projectId);

            if (!project) {
              throw new Error(
                `Skill group "${group.id}" references unknown project "${projectId}".`,
              );
            }

            return project;
          });

          return (
            <Reveal key={group.id} delay={index * 70}>
              <article className="stack-group" data-stack-group={group.id}>
                <div className="stack-group__header">
                  <span aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3>{group.label}</h3>
                </div>

                <ul
                  className="stack-group__skills"
                  aria-label={`${group.label} capabilities`}
                >
                  {group.skills.map((skill) => (
                    <li key={skill}>{skill}</li>
                  ))}
                </ul>

                <div className="stack-group__projects">
                  <span>Applied in</span>
                  <ul>
                    {relatedProjects.map((project) => (
                      <li key={project.id}>
                        <a href={`#project-${project.id}`}>{project.title}</a>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>
    </>
  );
}
