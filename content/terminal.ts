import { experience } from "@/content/experience";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";
import { certifications, skillGroups } from "@/content/skills";
import type {
  TerminalCommand,
  TerminalContentRegistry,
  TerminalExperienceSummary,
  TerminalProjectSummary,
} from "@/types/content";

export const terminalCommands = [
  {
    name: "help",
    description: "List available commands and examples.",
    usage: "help",
    aliases: [],
    action: "render",
    contentKey: "help",
  },
  {
    name: "whoami",
    description: "Show Omar's engineering profile.",
    usage: "whoami",
    aliases: [],
    action: "render",
    contentKey: "whoami",
  },
  {
    name: "skills",
    description: "Show grouped engineering capabilities.",
    usage: "skills",
    aliases: ["show skills"],
    action: "render",
    contentKey: "skills",
  },
  {
    name: "projects",
    description: "List selected projects and their domains.",
    usage: "projects",
    aliases: ["show projects"],
    action: "render",
    contentKey: "projects",
  },
  {
    name: "experience",
    description: "Show professional experience.",
    usage: "experience",
    aliases: [],
    action: "render",
    contentKey: "experience",
  },
  {
    name: "certifications",
    description: "List verified certification labels.",
    usage: "certifications",
    aliases: [],
    action: "render",
    contentKey: "certifications",
  },
  {
    name: "network",
    description: "Show networking and infrastructure capabilities.",
    usage: "network",
    aliases: [],
    action: "render",
    contentKey: "network",
  },
  {
    name: "ai",
    description: "Show applied AI capabilities and projects.",
    usage: "ai",
    aliases: [],
    action: "render",
    contentKey: "ai",
  },
  {
    name: "contact",
    description: "Show email, GitHub, and LinkedIn.",
    usage: "contact",
    aliases: [],
    action: "render",
    contentKey: "contact",
  },
  {
    name: "clear",
    description: "Clear terminal history.",
    usage: "clear",
    aliases: [],
    action: "clear",
  },
] as const satisfies readonly TerminalCommand[];

const projectSummaries = projects.map(
  (project) =>
    ({
      id: project.id,
      title: project.title,
      summary: project.summary,
      domains: project.domains,
    }) as const,
) satisfies readonly TerminalProjectSummary[];

const experienceSummaries = experience.map(
  (entry) =>
    ({
      id: entry.id,
      organization: entry.organization,
      role: entry.role,
      period: entry.period,
    }) as const,
) satisfies readonly TerminalExperienceSummary[];

const networkSkills = skillGroups
  .filter((group) => group.id === "networking-infrastructure")
  .flatMap((group) => group.skills);

const aiSkills = skillGroups
  .filter((group) => group.id === "ai-systems")
  .flatMap((group) => group.skills);

export const terminalContent = {
  help: terminalCommands,
  whoami: {
    name: profile.name,
    positioning: profile.hero.positioning,
  },
  skills: skillGroups,
  projects: projectSummaries,
  experience: experienceSummaries,
  certifications: certifications.map(({ id, name }) => ({ id, name })),
  network: {
    skills: networkSkills,
    projects: projectSummaries.filter((project) =>
      project.domains.some(
        (domain) => domain === "network" || domain === "infrastructure",
      ),
    ),
  },
  ai: {
    skills: aiSkills,
    projects: projectSummaries.filter((project) =>
      project.domains.some((domain) => domain === "ai"),
    ),
  },
  contact: profile.contact,
} as const satisfies TerminalContentRegistry;
