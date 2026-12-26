// Facts that do not change with the language.
export const site = {
  url: "https://mikk1max.github.io",
  name: "Maksym Shepeta",
  email: "maksim.shepeta@gmail.com",
  linkedin: "https://www.linkedin.com/in/maksym-shepeta",
  github: "https://github.com/mikk1max",
  // The portrait (a file in /public). With null the page is purely typographic.
  photo: "/me.webp" as string | null,
};

export const langs = ["en", "pl", "uk"] as const;
export type Lang = (typeof langs)[number];
export const defaultLang: Lang = "en";

export const langNames: Record<Lang, string> = {
  en: "English",
  pl: "Polski",
  uk: "Українська",
};

// Every project is described by the same independent facts, so nothing is mixed on one label:
//   kind   where it came from      client | own | study
//   type   what it is              website | webapp | mobile | tool
//   role   what I did              sole | lead | member
//   status where it stands now     live (public) | building | delivered (finished, not public)
export type ProjectStatus = "live" | "building" | "delivered";
export type ProjectKind = "client" | "own" | "study";
export type ProjectType = "website" | "webapp" | "mobile" | "tool";
export type ProjectRole = "sole" | "lead" | "member";
export const typesOf = (p: Project): ProjectType[] =>
  p.also ? [p.type, p.also] : [p.type];
export const projectKinds: ProjectKind[] = ["client", "own", "study"];

export type Project = {
  id: string;
  year: string;
  status: ProjectStatus;
  kind: ProjectKind;
  type: ProjectType;
  // A second platform of the same product (web app and a mobile app, for example).
  also?: ProjectType;
  role: ProjectRole;
  url?: string;
  // Public source code, for a project that has no live site.
  stack: string[];
};

// Order matters: it is the order of the index (newest first).
export const projects: Project[] = [
  {
    id: "frekwencjomat",
    year: "2026",
    status: "live",
    kind: "own",
    type: "webapp",
    also: "mobile",
    role: "sole",
    url: "https://frekwencjomat.vercel.app/",
    stack: [
      "React",
      "React Native",
      "Expo",
      "TypeScript",
      "Tailwind CSS",
      "shadcn/ui",
      "Supabase",
      "Zustand",
      "PWA",
      "Vitest",
      "ESLint",
      "Git",
      "Vercel",
      "EAS",
      "Figma",
    ],
  },
  {
    id: "hourflow",
    year: "2026",
    status: "live",
    kind: "own",
    type: "webapp",
    also: "mobile",
    role: "sole",
    url: "https://hourflow-web.vercel.app/",
    stack: [
      "React",
      "React Native",
      "Expo",
      "TypeScript",
      "Tailwind CSS",
      "NativeWind",
      "Supabase",
      "Zustand",
      "Motion",
      "PWA",
      "ESLint",
      "Prettier",
      "Git",
      "Vercel",
      "Figma",
    ],
  },
  {
    id: "fitplan",
    year: "2026",
    status: "building",
    kind: "own",
    type: "webapp",
    role: "sole",
    url: "https://fitplan-eta.vercel.app/",
    stack: [
      "React",
      "TypeScript",
      "Vite",
      "Supabase",
      "IndexedDB",
      "PWA",
      "Vitest",
      "ESLint",
      "Prettier",
      "Git",
      "Vercel",
      "Figma",
    ],
  },
  {
    id: "warranty",
    year: "2026",
    status: "building",
    kind: "own",
    type: "mobile",
    role: "sole",
    stack: [
      "React Native",
      "Expo",
      "Expo Router",
      "TypeScript",
      "Supabase",
      "TanStack Query",
      "Jest",
      "Git",
    ],
  },
  {
    id: "cipher",
    year: "2026",
    status: "delivered",
    kind: "own",
    type: "tool",
    role: "sole",
    stack: ["Remotion", "React", "TypeScript", "Node.js", "Git"],
  },
  {
    id: "neoblocks",
    year: "2026",
    status: "building",
    kind: "own",
    type: "mobile",
    role: "sole",
    stack: [
      "React Native",
      "Expo",
      "TypeScript",
      "Zustand",
      "Jest",
      "ESLint",
      "Git",
      "EAS",
    ],
  },
  {
    id: "energy",
    year: "2026",
    status: "live",
    kind: "study",
    type: "webapp",
    role: "member",
    url: "https://swisslana.github.io/Your_Energy/",
    stack: ["JavaScript", "HTML", "CSS", "Vite", "REST", "Prettier", "Git"],
  },
  {
    id: "english",
    year: "2026",
    status: "live",
    kind: "study",
    type: "website",
    role: "member",
    url: "https://volodymyrkh.github.io/goit-markup-fp/",
    stack: ["HTML", "SCSS", "JavaScript", "Vite", "Git"],
  },
  {
    id: "foodies",
    year: "2026",
    status: "live",
    kind: "study",
    type: "webapp",
    role: "member",
    url: "https://project-nexus-sooty.vercel.app/",
    stack: ["React", "TypeScript", "Redux Toolkit", "REST", "Git", "Vercel"],
  },
  {
    id: "trucks",
    year: "2026",
    status: "delivered",
    kind: "study",
    type: "webapp",
    role: "sole",
    stack: ["React", "Redux Toolkit", "Vite", "Git", "Vercel"],
  },
  {
    id: "vitadent",
    year: "2025–26",
    status: "building",
    kind: "client",
    type: "website",
    role: "sole",
    url: "https://vitadent-web-dev.vercel.app/",
    stack: [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Redux Toolkit",
      "Motion",
      "react-admin",
      "ESLint",
      "Prettier",
      "Git",
      "Vercel",
    ],
  },
  {
    id: "genichesk",
    year: "2025",
    status: "live",
    kind: "client",
    type: "website",
    role: "sole",
    url: "https://genichesk-rda.gov.ua/",
    stack: [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Redux Toolkit",
      "Motion",
      "WordPress",
      "ESLint",
      "Prettier",
      "Git",
      "Vercel",
    ],
  },
  {
    id: "bilozerka",
    year: "2025",
    status: "live",
    kind: "client",
    type: "website",
    role: "sole",
    url: "https://bilozerka-otg.gov.ua/",
    stack: [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Redux Toolkit",
      "Motion",
      "WordPress",
      "ESLint",
      "Prettier",
      "Git",
      "Vercel",
    ],
  },
  {
    id: "repair",
    year: "2025",
    status: "live",
    kind: "client",
    type: "webapp",
    role: "lead",
    url: "https://sk.econews.org.ua/",
    stack: [
      "React",
      "Vite",
      "Redux Toolkit",
      "Material UI",
      "react-admin",
      "ESLint",
      "Prettier",
      "Git",
      "Vercel",
    ],
  },
  // Client names and links are confidential: no url, no screenshots, no names anywhere.
  {
    id: "b2bTrade",
    year: "2025",
    status: "delivered",
    kind: "client",
    type: "website",
    role: "sole",
    stack: [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Motion",
      "ESLint",
      "Prettier",
      "Git",
      "Vercel",
    ],
  },
  {
    id: "b2bFinance",
    year: "2025",
    status: "delivered",
    kind: "client",
    type: "website",
    role: "sole",
    stack: [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Motion",
      "ESLint",
      "Prettier",
      "Git",
      "Vercel",
    ],
  },
  {
    id: "spendy",
    year: "2025",
    status: "delivered",
    kind: "study",
    type: "webapp",
    role: "member",
    stack: [
      "React",
      "Redux Toolkit",
      "Vite",
      "Node.js",
      "Express",
      "MongoDB",
      "Swagger",
      "Git",
    ],
  },
  {
    id: "addressbook",
    year: "2025",
    status: "delivered",
    kind: "study",
    type: "tool",
    role: "member",
    stack: ["Python", "Git"],
  },
  {
    id: "rental",
    year: "2025",
    status: "delivered",
    kind: "study",
    type: "webapp",
    role: "sole",
    stack: ["React", "Redux Toolkit", "Material UI", "Vite", "Git"],
  },
  {
    id: "rent",
    year: "2024–25",
    status: "delivered",
    kind: "study",
    type: "mobile",
    role: "sole",
    stack: [
      "React Native",
      "Expo",
      "JavaScript",
      "Firebase",
      "ESLint",
      "Prettier",
      "Git",
      "Figma",
    ],
  },
  {
    id: "laravel",
    year: "2024",
    status: "delivered",
    kind: "study",
    type: "webapp",
    role: "member",
    stack: ["PHP", "Laravel", "MySQL", "Git"],
  },
  {
    id: "swift",
    year: "2024",
    status: "delivered",
    kind: "study",
    type: "mobile",
    role: "sole",
    stack: ["Swift", "Core Data", "Git"],
  },
  {
    id: "lloyd",
    year: "2024",
    status: "live",
    kind: "study",
    type: "website",
    role: "member",
    url: "https://duard4.github.io/goit-lloyd-portfolio/",
    stack: ["HTML", "CSS", "JavaScript", "Vite", "Prettier", "Git", "Figma"],
  },
  {
    id: "cv",
    year: "2023",
    status: "live",
    kind: "study",
    type: "webapp",
    role: "sole",
    url: "https://cv-generator-mern.vercel.app/",
    stack: ["React", "Node.js", "Express", "MongoDB", "JWT", "Git"],
  },
  {
    id: "yachtjet",
    year: "2024",
    status: "live",
    kind: "study",
    type: "website",
    role: "lead",
    url: "https://mikk1max.github.io/goit-yachtjet/",
    stack: ["HTML", "CSS", "JavaScript", "Vite", "Git"],
  },
];

export const projectById = (id: string) => projects.find((p) => p.id === id)!;

// The projects shown as large cards, in this order.
export const flagship = [
  "frekwencjomat",
  "hourflow",
  "repair",
  "vitadent",
  "bilozerka",
] as const;
export type FlagshipId = (typeof flagship)[number];

// The hero composition: one wide screen and three phones.
export const heroShots = {
  main: "genichesk",
  phones: ["bilozerka", "frekwencjomat", "hourflow"],
} as const;

// Apps that need an account show demo data, so their screenshots get a different caption.
export const demoData = ["frekwencjomat", "hourflow", "fitplan", "cv"] as const;

// One vocabulary: the names here are also the names used in each project's stack, so a tool can be
// traced to the projects that use it.
export const stack = {
  mobile: [
    "React Native",
    "Expo",
    "Expo Router",
    "NativeWind",
    "EAS",
    "Swift",
    "Core Data",
  ],
  web: [
    "TypeScript",
    "JavaScript",
    "React",
    "Next.js",
    "Tailwind CSS",
    "shadcn/ui",
    "Material UI",
    "react-admin",
    "Motion",
    "Remotion",
    "HTML",
    "CSS",
    "SCSS",
    "PWA",
    "Vite",
  ],
  state: ["Redux Toolkit", "Zustand", "TanStack Query", "MobX"],
  data: [
    "Supabase",
    "Firebase",
    "IndexedDB",
    "Node.js",
    "Express",
    "MongoDB",
    "MySQL",
    "JWT",
    "REST",
    "Swagger",
    "WordPress",
    "PHP",
    "Laravel",
    "Python",
  ],
  tools: [
    "Git",
    "Vitest",
    "Jest",
    "ESLint",
    "Prettier",
    "Webpack",
    "Figma",
    "Vercel",
    "Netlify",
    "VS Code",
    "WebStorm",
  ],
} as const;

// Projects that list a tool, matched by name (a version number or a plain "CSS 4" suffix is ignored).
const norm = (x: string) => x.toLowerCase().replace(/\s*\d+(\.\d+)*$/, "");
export const projectsUsing = (tool: string) =>
  projects.filter((p) => p.stack.some((x) => norm(x) === norm(tool)));
