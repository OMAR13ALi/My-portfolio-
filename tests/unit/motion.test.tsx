import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";

import { HeroBoot } from "@/components/motion/HeroBoot";
import { IdentityDomainExplorer } from "@/components/motion/IdentityDomainExplorer";
import { identityDomains } from "@/content/identity";
import { projects } from "@/content/projects";
import { systemGraph } from "@/content/systemGraph";
import {
  bootSequence,
  claimBootSession,
  resolveBootMode,
} from "@/lib/motion";
import { getGraphEdgeVisualState } from "@/lib/systemGraphMotion";

describe("boot sequence state", () => {
  beforeEach(() => window.sessionStorage.clear());

  it("claims only the first visit in a browser session", () => {
    expect(claimBootSession(window.sessionStorage)).toBe("first-visit");
    expect(claimBootSession(window.sessionStorage)).toBe("replay");
  });

  it("falls back to ready for reduced motion and unavailable storage", () => {
    const unavailableStorage = {
      getItem() {
        throw new Error("storage blocked");
      },
      setItem() {
        throw new Error("storage blocked");
      },
    };

    expect(claimBootSession(unavailableStorage)).toBe("unavailable");
    expect(
      resolveBootMode({
        prefersReducedMotion: true,
        sessionState: "first-visit",
      }),
    ).toBe("ready");
    expect(
      resolveBootMode({
        prefersReducedMotion: false,
        sessionState: "unavailable",
      }),
    ).toBe("ready");
  });

  it("keeps hero content mounted and supports pointer skip", async () => {
    render(
      <HeroBoot>
        <a href="#work">Explore work</a>
      </HeroBoot>,
    );

    expect(screen.getByRole("link", { name: "Explore work" })).toBeVisible();
    const skip = await screen.findByRole("button", { name: /Skip intro/i });
    fireEvent.click(skip);
    expect(screen.queryByRole("button", { name: /Skip intro/i })).toBeNull();
  });

  it("suppresses replay after the session has been claimed", async () => {
    window.sessionStorage.setItem(bootSequence.storageKey, "true");
    render(
      <HeroBoot>
        <span>Ready content</span>
      </HeroBoot>,
    );

    await waitFor(() =>
      expect(screen.queryByRole("button", { name: /Skip intro/i })).toBeNull(),
    );
    expect(screen.getByText("Ready content")).toBeVisible();
  });
});

describe("identity emphasis", () => {
  it("supports explicit selection while keeping every domain readable", () => {
    render(<IdentityDomainExplorer domains={identityDomains} />);

    const aiControl = screen.getByRole("button", {
      name: "Emphasize AI domain",
    });
    fireEvent.click(aiControl);

    expect(aiControl).toHaveAttribute("aria-pressed", "true");
    expect(
      screen.getByRole("button", { name: "Emphasize Software domain" }),
    ).toHaveAttribute("aria-pressed", "false");
    for (const domain of identityDomains) {
      expect(screen.getByText(domain.description)).toBeVisible();
    }
  });
});

describe("engineering graph activation", () => {
  const projectIds = projects.map((project) => project.id);

  it.each(projects)(
    "activates only verified project edges for $title",
    (project) => {
      const activeProjectEdges = systemGraph.edges.filter(
        (edge) =>
          edge.from !== "omar" &&
          getGraphEdgeVisualState({
            edge,
            graph: systemGraph,
            activeTarget: `project-${project.id}`,
            projectIds,
            reducedMotion: false,
          }) === "active",
      );

      expect(activeProjectEdges.map((edge) => edge.to)).toEqual(
        Array(activeProjectEdges.length).fill(`project-${project.id}`),
      );
      expect(activeProjectEdges).toHaveLength(
        new Set(
          project.domains.map((domain) =>
            domain === "infrastructure" ? "network" : domain,
          ),
        ).size,
      );
    },
  );

  it("restores earlier and reduced-motion states deterministically", () => {
    const minsatEdge = systemGraph.edges.find(
      (edge) => edge.id === "software-to-minsat",
    );
    expect(minsatEdge).toBeDefined();

    expect(
      getGraphEdgeVisualState({
        edge: minsatEdge!,
        graph: systemGraph,
        activeTarget: "project-cv-analyzer",
        projectIds,
        reducedMotion: false,
      }),
    ).toBe("visited");
    expect(
      getGraphEdgeVisualState({
        edge: minsatEdge!,
        graph: systemGraph,
        activeTarget: "identity",
        projectIds,
        reducedMotion: false,
      }),
    ).toBe("inactive");
    expect(
      getGraphEdgeVisualState({
        edge: minsatEdge!,
        graph: systemGraph,
        activeTarget: "identity",
        projectIds,
        reducedMotion: true,
      }),
    ).toBe("complete");
  });
});
