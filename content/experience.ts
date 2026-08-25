import { minsatProject } from "@/content/projects";
import type { Education, Experience } from "@/types/content";

export const experience = [
  {
    id: "orange-tunisia",
    organization: "Orange Tunisia",
    role: "Final-Year Project Intern - MINSAT",
    location: "Tunis, Tunisia",
    period: {
      start: "February 2025",
      end: "June 2025",
      display: "February 2025 - June 2025",
    },
    highlights: minsatProject.highlights,
    relatedProjectIds: [minsatProject.id],
  },
  {
    id: "koolny",
    organization: "Koolny",
    role: "Part-time Software Engineer",
    location: "Remote",
    period: {
      start: "2025",
      display: "2025",
    },
    highlights: [
      "Developing an AI system that predicts product CO2 footprints.",
      "Built and maintained Express.js and MongoDB REST APIs integrated with React Native screens and a Next.js dashboard.",
      "Contributed to debugging, feature iteration, and integration across frontend, backend, and database layers.",
    ],
    internalTodos: [
      {
        status: "todo",
        field: "Koolny end date and current status",
        publicFallback: "omit",
        reason:
          "The supplied CV says Present; retain the safe 2025 display until Omar confirms the current status.",
      },
    ],
  },
] as const satisfies readonly Experience[];

export const education = [
  {
    id: "enig",
    institution: "National Engineering School of Gabes (ENIG)",
    credential: "Engineering Degree in Communication and Network Engineering",
    location: "Gabes, Tunisia",
    period: {
      start: "2023",
      end: "2026",
      display: "2023 - 2026",
    },
  },
  {
    id: "ipei-gabes",
    institution: "Preparatory Institute for Engineering Studies of Gabes (IPEI Gabes)",
    credential: "Preparatory Cycle in Mathematics and Physics",
    location: "Gabes, Tunisia",
    period: {
      start: "2021",
      end: "2023",
      display: "2021 - 2023",
    },
  },
] as const satisfies readonly Education[];
