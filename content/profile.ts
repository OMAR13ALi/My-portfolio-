import type { Profile } from "@/types/content";

export const profile = {
  name: "Omar Ali",
  location: "Tunis, Tunisia",
  headline: "Software Engineer - Network Engineering",
  summary:
    "Software and communication networks engineer focused on full-stack applications, backend APIs, internal tools, and AI-assisted systems.",
  hero: {
    name: "OMAR ALI",
    positioning: "Software x Networks x AI",
    valueStatement:
      "I build software systems where applications, infrastructure, and intelligence come together.",
  },
  contact: {
    email: {
      kind: "email",
      label: "omaralienig@gmail.com",
      href: "mailto:omaralienig@gmail.com",
    },
    github: {
      kind: "github",
      label: "GitHub",
      href: "https://github.com/OMAR13ALi",
    },
    linkedin: {
      kind: "linkedin",
      label: "LinkedIn",
      href: "https://linkedin.com/in/omar13ali",
    },
  },
} as const satisfies Profile;
