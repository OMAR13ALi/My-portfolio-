import type {
  Certification,
  Involvement,
  Language,
  SkillGroup,
} from "@/types/content";

export const skillGroups = [
  {
    id: "software",
    label: "Software",
    relatedProjectIds: ["minsat", "foodsense", "ad-bot", "cv-analyzer"],
    skills: [
      "Java",
      "JavaScript",
      "Spring",
      "Angular",
      "React",
      "Next.js",
      "React Native",
      "Express.js",
      "FastAPI",
      "REST APIs",
      "Dashboard development",
    ],
  },
  {
    id: "networking-infrastructure",
    label: "Networking & Infrastructure",
    relatedProjectIds: ["minsat", "ad-bot"],
    skills: [
      "Cisco CLI",
      "Windows Server",
      "Active Directory",
      "WinRM",
      "Network infrastructure",
      "Cybersecurity fundamentals",
    ],
  },
  {
    id: "ai-systems",
    label: "AI Systems",
    relatedProjectIds: ["minsat", "foodsense", "cv-analyzer"],
    skills: ["AI full-stack development"],
  },
  {
    id: "data-tools",
    label: "Data & Tools",
    relatedProjectIds: ["foodsense"],
    skills: ["MySQL", "MongoDB", "Supabase", "Git", "GitHub", "Atoll"],
  },
] as const satisfies readonly SkillGroup[];

export const certifications = [
  {
    id: "ccna-1",
    name: "CCNA 1",
    internalTodos: [
      {
        status: "todo",
        field: "credential URL",
        publicFallback: "omit",
        reason: "No verified public credential URL was supplied.",
      },
    ],
  },
  {
    id: "ccna-2",
    name: "CCNA 2",
    internalTodos: [
      {
        status: "todo",
        field: "credential URL",
        publicFallback: "omit",
        reason: "No verified public credential URL was supplied.",
      },
    ],
  },
  {
    id: "ethical-hacker-cisco",
    name: "Ethical Hacker - Cisco",
    internalTodos: [
      {
        status: "todo",
        field: "credential URL",
        publicFallback: "omit",
        reason: "No verified public credential URL was supplied.",
      },
    ],
  },
] as const satisfies readonly Certification[];

export const involvement = [
  {
    id: "ieee-enig-student-branch",
    organization: "IEEE ENIG Student Branch",
    role: "Treasurer",
    location: "Gabes, Tunisia",
    period: {
      start: "2023",
      end: "2024",
      display: "2023 - 2024",
    },
    highlights: [
      "Managed student-branch treasury activities and participated in IEEE technical and community events.",
    ],
  },
  {
    id: "ieee-computer-society-events",
    organization: "IEEE Computer Society, IEEEXtreme, TSYP",
    role: "Active Member and Participant",
    location: "Tunisia",
    period: {
      start: "2023",
      end: "2024",
      display: "2023 - 2024",
    },
    highlights: ["Ranked 300th in IEEEXtreme 2024 and participated in TSYP."],
  },
] as const satisfies readonly Involvement[];

export const languages = [
  { id: "arabic", name: "Arabic", proficiency: "Native" },
  { id: "english", name: "English", proficiency: "B2" },
  {
    id: "french",
    name: "French",
    internalTodos: [
      {
        status: "todo",
        field: "French proficiency level",
        publicFallback: "omit",
        reason:
          "The supplied CV does not show a French proficiency level; display French without a level until confirmed.",
      },
    ],
  },
] as const satisfies readonly Language[];
