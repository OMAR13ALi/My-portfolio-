import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { ProjectArchitecture } from "@/components/projects/ProjectArchitecture";
import { projects } from "@/content/projects";

describe("ProjectArchitecture", () => {
  it.each(projects)(
    "renders the verified $title topology with an adjacent summary",
    (project) => {
      const { container } = render(
        <ProjectArchitecture
          projectId={project.id}
          architecture={project.architecture}
        />,
      );

      expect(
        screen.getByRole("heading", { name: project.architecture.label }),
      ).toBeInTheDocument();
      expect(screen.getByText(project.architecture.summary)).toBeInTheDocument();
      expect(screen.getByText("Conceptual")).toBeInTheDocument();

      for (const node of project.architecture.nodes) {
        expect(screen.getAllByText(node.label).length).toBeGreaterThan(0);
      }

      const connectors = container.querySelectorAll(".system-connector");
      expect(connectors).toHaveLength(project.architecture.edges.length);
      for (const connector of connectors) {
        expect(connector).toHaveAttribute("aria-hidden", "true");
      }
    },
  );
});
