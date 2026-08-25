import assert from "node:assert/strict";

import { minsatRagStory } from "@/content/aiSystems";
import { education, experience } from "@/content/experience";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";
import {
  certifications,
  involvement,
  languages,
  skillGroups,
} from "@/content/skills";
import { systemGraph } from "@/content/systemGraph";
import { terminalCommands, terminalContent } from "@/content/terminal";
import type { GraphDomain, Project } from "@/types/content";

function assertUnique(values: readonly string[], label: string) {
  assert.equal(
    new Set(values).size,
    values.length,
    `${label} must contain unique IDs`,
  );
}

assertUnique(
  projects.map((project) => project.id),
  "Projects",
);
assertUnique(
  experience.map((entry) => entry.id),
  "Experience",
);
assertUnique(
  education.map((entry) => entry.id),
  "Education",
);
assertUnique(
  skillGroups.map((group) => group.id),
  "Skill groups",
);
assertUnique(
  certifications.map((certification) => certification.id),
  "Certifications",
);
assertUnique(
  involvement.map((entry) => entry.id),
  "Involvement",
);
assertUnique(
  languages.map((language) => language.id),
  "Languages",
);
assertUnique(
  systemGraph.nodes.map((node) => node.id),
  "Graph nodes",
);
assertUnique(
  systemGraph.edges.map((edge) => edge.id),
  "Graph edges",
);
assertUnique(
  minsatRagStory.stages.map((stage) => stage.id),
  "RAG pipeline stages",
);

assert.deepEqual(
  minsatRagStory.stages.map((stage) => stage.label),
  [
    "Documents",
    "Chunks",
    "Embeddings",
    "Vector Store",
    "Retrieval",
    "Local LLM",
    "Response",
  ],
  "RAG pipeline must retain the specified conceptual sequence",
);

for (const project of projects as readonly Project[]) {
  const nodeIds = project.architecture.nodes.map((node) => node.id);
  const nodeIdSet = new Set(nodeIds);

  assertUnique(nodeIds, `${project.title} architecture nodes`);

  for (const edge of project.architecture.edges) {
    assert.ok(
      nodeIdSet.has(edge.from),
      `${project.title} architecture edge starts at an existing node`,
    );
    assert.ok(
      nodeIdSet.has(edge.to),
      `${project.title} architecture edge ends at an existing node`,
    );
  }
}

const graphNodeIds = new Set(systemGraph.nodes.map((node) => node.id));
const projectIds = new Set(projects.map((project) => project.id));

for (const edge of systemGraph.edges) {
  assert.ok(graphNodeIds.has(edge.from), `Graph edge ${edge.id} has a valid source`);
  assert.ok(graphNodeIds.has(edge.to), `Graph edge ${edge.id} has a valid target`);
}

for (const group of skillGroups) {
  assertUnique(group.relatedProjectIds, `${group.label} related projects`);

  for (const projectId of group.relatedProjectIds) {
    assert.ok(
      projectIds.has(projectId),
      `${group.label} references an existing project`,
    );
  }
}

assert.deepEqual(
  projects.map((project) => project.id),
  ["minsat", "foodsense", "ad-bot", "cv-analyzer"],
  "Projects must remain in the specified order",
);

const expectedProjectDomains = {
  minsat: ["ai", "network", "software"],
  foodsense: ["ai", "software"],
  "ad-bot": ["network", "software"],
  "cv-analyzer": ["ai", "software"],
} as const satisfies Record<string, readonly GraphDomain[]>;

for (const [projectId, expectedDomains] of Object.entries(
  expectedProjectDomains,
)) {
  const actualDomains = systemGraph.edges
    .filter((edge) => edge.to === `project-${projectId}`)
    .map((edge) => edge.domain)
    .filter((domain): domain is GraphDomain => domain !== undefined)
    .sort();

  assert.deepEqual(
    actualDomains,
    [...expectedDomains].sort(),
    `${projectId} must connect only to its verified graph domains`,
  );
}

for (const project of projects as readonly Project[]) {
  for (const link of project.links) {
    const parsedUrl = new URL(link.href);
    assert.equal(parsedUrl.protocol, "https:", `${project.title} links use HTTPS`);
    assert.ok(parsedUrl.hostname, `${project.title} links have a hostname`);
  }
}

assert.equal(new URL(profile.contact.github.href).protocol, "https:");
assert.equal(new URL(profile.contact.linkedin.href).protocol, "https:");
assert.equal(new URL(profile.contact.email.href).protocol, "mailto:");

const requiredCommands = [
  "help",
  "whoami",
  "skills",
  "projects",
  "experience",
  "certifications",
  "network",
  "ai",
  "contact",
  "clear",
];

assert.deepEqual(
  terminalCommands.map((command) => command.name),
  requiredCommands,
  "Terminal registry must contain every required command exactly once",
);
assertUnique(
  terminalCommands.map((command) => command.name),
  "Terminal commands",
);

assert.deepEqual(
  terminalContent.projects.map((project) => project.id),
  projects.map((project) => project.id),
  "Terminal project output must follow shared project content",
);
assert.deepEqual(
  terminalContent.experience.map((entry) => entry.id),
  experience.map((entry) => entry.id),
  "Terminal experience output must follow shared experience content",
);
assert.equal(terminalContent.whoami.name, profile.name);
assert.equal(terminalContent.whoami.positioning, profile.hero.positioning);
assert.equal(terminalContent.contact, profile.contact);

console.log("Content invariant checks passed.");
