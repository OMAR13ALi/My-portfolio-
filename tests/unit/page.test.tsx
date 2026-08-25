import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import HomePage from "@/app/page";
import { minsatRagStory } from "@/content/aiSystems";
import { education, experience } from "@/content/experience";
import { identityDomains } from "@/content/identity";
import { projects } from "@/content/projects";
import { profile } from "@/content/profile";
import {
  certifications,
  involvement,
  languages,
  skillGroups,
} from "@/content/skills";
import { terminalCommands } from "@/content/terminal";
import { systemGraph } from "@/content/systemGraph";

const sectionIds = [
  "home",
  "identity",
  "work",
  "stack",
  "network",
  "ai",
  "experience",
  "about",
  "contact",
];

describe("HomePage", () => {
  it("renders the synchronous semantic page structure", () => {
    const { container } = render(<HomePage />);

    expect(screen.getByRole("banner")).toBeInTheDocument();
    expect(screen.getByRole("main")).toHaveAttribute("id", "main-content");
    expect(screen.getByRole("contentinfo")).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 1, name: "OMAR ALI" }),
    ).toBeInTheDocument();
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);

    const renderedSectionIds = Array.from(
      container.querySelectorAll("main > section"),
      (section) => section.id,
    );

    expect(renderedSectionIds).toEqual(sectionIds);
    expect(screen.getAllByRole("heading", { level: 2 })).toHaveLength(8);
  });

  it("renders the shell navigation and verified footer links", () => {
    render(<HomePage />);

    expect(
      screen.getByRole("link", { name: "Skip to content" }),
    ).toHaveAttribute("href", "#main-content");
    expect(
      screen.getByRole("navigation", { name: "Primary navigation" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("navigation", { name: "Footer navigation" }),
    ).toBeInTheDocument();

    for (const anchor of ["work", "stack", "experience", "about", "contact"]) {
      expect(
        screen.getAllByRole("link", {
          name: anchor === "work" ? "Work" : new RegExp(anchor, "i"),
        })[0],
      ).toHaveAttribute("href", `#${anchor}`);
    }

    expect(screen.getAllByText("Tunis, Tunisia")).not.toHaveLength(0);
    expect(screen.getByRole("link", { name: "Email" })).toHaveAttribute(
      "href",
      "mailto:omaralienig@gmail.com",
    );
  });

  it("renders the complete static hero and identity content", () => {
    const { container } = render(<HomePage />);
    const identitySection = container.querySelector("#identity");

    expect(identitySection).not.toBeNull();
    const identity = within(identitySection as HTMLElement);

    expect(screen.getAllByText(profile.hero.positioning)).not.toHaveLength(0);
    expect(screen.getByText(profile.hero.valueStatement)).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /Explore selected work/i }),
    ).toHaveAttribute("href", "#work");
    expect(
      screen.getAllByRole("link", { name: /Open terminal/i })[0],
    ).toHaveAttribute("href", "#network");

    for (const domain of identityDomains) {
      expect(
        identity.getByRole("heading", { level: 3, name: domain.label }),
      ).toBeInTheDocument();
      expect(identity.getByText(domain.description)).toBeInTheDocument();
      for (const capability of domain.capabilities) {
        expect(screen.getAllByText(capability)).not.toHaveLength(0);
      }
    }
  });

  it("renders all project case studies from verified project records", () => {
    const { container } = render(<HomePage />);

    for (const project of projects) {
      expect(
        screen.getByRole("heading", { level: 3, name: project.title }),
      ).toBeInTheDocument();
      expect(screen.getByText(project.summary)).toBeInTheDocument();
      expect(screen.getByText(project.architecture.summary)).toBeInTheDocument();
      for (const highlight of project.highlights) {
        expect(screen.getAllByText(highlight)).not.toHaveLength(0);
      }
    }

    expect(screen.getAllByText(projects[0].outcome)).not.toHaveLength(0);
    expect(container.querySelectorAll("#work .project-case-study a")).toHaveLength(
      0,
    );
  });

  it("renders the static engineering graph and stack relationships", () => {
    const { container } = render(<HomePage />);
    const stackSection = container.querySelector("#stack");

    expect(stackSection).not.toBeNull();
    const stack = within(stackSection as HTMLElement);

    expect(screen.getByText(systemGraph.summary)).toBeInTheDocument();
    expect(
      container.querySelectorAll("[data-edge-id]"),
    ).toHaveLength(systemGraph.edges.length);

    for (const group of skillGroups) {
      expect(
        stack.getByRole("heading", { level: 3, name: group.label }),
      ).toBeInTheDocument();

      for (const skill of group.skills) {
        expect(screen.getAllByText(skill)).not.toHaveLength(0);
      }

      for (const projectId of group.relatedProjectIds) {
        expect(
          container.querySelector(
            `[data-stack-group="${group.id}"] a[href="#project-${projectId}"]`,
          ),
        ).toBeInTheDocument();
      }
    }
  });

  it("renders the static network and conceptual AI system stories", () => {
    const { container } = render(<HomePage />);
    const network = within(container.querySelector("#network") as HTMLElement);
    const ai = within(container.querySelector("#ai") as HTMLElement);

    const terminal = within(network.getByLabelText("Static terminal preview"));
    expect(terminal.getByText(profile.name)).toBeInTheDocument();
    expect(terminal.getByText(profile.hero.positioning)).toBeInTheDocument();

    for (const commandName of [
      "help",
      "whoami",
      "projects",
      "network",
      "ai",
      "contact",
    ]) {
      const command = terminalCommands.find(({ name }) => name === commandName);
      expect(command).toBeDefined();
      expect(network.getAllByText(commandName)).not.toHaveLength(0);
    }

    expect(ai.getByText(minsatRagStory.context)).toBeInTheDocument();
    expect(ai.getByText(minsatRagStory.summary)).toBeInTheDocument();
    for (const stage of minsatRagStory.stages) {
      expect(ai.getByText(stage.label)).toBeInTheDocument();
    }
  });

  it("renders all experience, education, involvement, language, and contact records", () => {
    const { container } = render(<HomePage />);
    const experienceSection = within(
      container.querySelector("#experience") as HTMLElement,
    );
    const about = within(container.querySelector("#about") as HTMLElement);
    const contact = within(container.querySelector("#contact") as HTMLElement);

    for (const entry of experience) {
      expect(experienceSection.getByText(entry.organization)).toBeInTheDocument();
      expect(experienceSection.getByText(entry.role)).toBeInTheDocument();
      expect(experienceSection.getByText(entry.period.display)).toBeInTheDocument();
      for (const highlight of entry.highlights) {
        expect(experienceSection.getByText(highlight)).toBeInTheDocument();
      }
    }

    for (const entry of education) {
      expect(about.getByText(entry.credential)).toBeInTheDocument();
    }
    for (const certification of certifications) {
      expect(about.getByText(certification.name)).toBeInTheDocument();
    }
    for (const entry of involvement) {
      expect(about.getByText(entry.organization)).toBeInTheDocument();
    }
    for (const language of languages) {
      expect(about.getByText(language.name)).toBeInTheDocument();
    }

    expect(contact.getByRole("link", { name: /Email/i })).toHaveAttribute(
      "href",
      profile.contact.email.href,
    );
    expect(contact.getByRole("link", { name: /GitHub/i })).toHaveAttribute(
      "href",
      profile.contact.github.href,
    );
    expect(contact.getByRole("link", { name: /LinkedIn/i })).toHaveAttribute(
      "href",
      profile.contact.linkedin.href,
    );
    expect(container.querySelector("#contact form")).not.toBeInTheDocument();
    expect(container.querySelector('#contact a[href^="tel:"]')).not.toBeInTheDocument();
  });
});
