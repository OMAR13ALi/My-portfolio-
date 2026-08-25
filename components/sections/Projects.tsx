import { EngineeringSystemGraph } from "@/components/graph/EngineeringSystemGraph";
import { ProjectCaseStudy } from "@/components/projects/ProjectCaseStudy";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { projects } from "@/content/projects";

export function Projects() {
  return (
    <>
      <SectionHeading
        id="work-heading"
        number="02"
        title="Selected work"
        description="Systems where product interfaces, infrastructure, and applied AI meet operational needs."
      />

      <EngineeringSystemGraph />

      <div className="project-list">
        {projects.map((project) => (
          <ProjectCaseStudy key={project.id} project={project} />
        ))}
      </div>
    </>
  );
}
