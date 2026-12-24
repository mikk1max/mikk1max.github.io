// Facts that do not change with the language.
export const site = {
  url: "https://mikk1max.github.io",
  name: "Maksym Shepeta",
  email: "maksim.shepeta@gmail.com",
  linkedin: "https://www.linkedin.com/in/maksym-shepeta",
  github: "https://github.com/mikk1max",
  // Put a file in /public (for example "/me.jpg") and set it here to show a portrait.
  // With null the site is purely typographic.
  photo: null as string | null,
};

export const langs = ["en", "pl", "uk"] as const;
export type Lang = (typeof langs)[number];
export const defaultLang: Lang = "en";

export const langNames: Record<Lang, string> = {
  en: "English",
  pl: "Polski",
  uk: "Українська",
};

export type ProjectStatus = "live" | "building" | "private";

export type Project = {
  id: string;
  year: string;
  status: ProjectStatus;
  url?: string;
  stack: string[];
};

// Order matters: it is the order of the index (newest first).
export const projects: Project[] = [
  {
    id: "frekwencjomat",
    year: "2026",
    status: "live",
    url: "https://frekwencjomat.vercel.app/",
    stack: ["React 19", "TypeScript", "Tailwind CSS 4", "Supabase"],
  },
  {
    id: "hourflow",
    year: "2026",
    status: "live",
    url: "https://hourflow-web.vercel.app/",
    stack: ["PWA", "TypeScript", "Supabase"],
  },
  {
    id: "fitplan",
    year: "2026",
    status: "building",
    url: "https://fitplan-eta.vercel.app/",
    stack: ["React 19", "TypeScript", "Supabase", "Offline PWA"],
  },
  {
    id: "warranty",
    year: "2026",
    status: "building",
    stack: ["React Native", "Expo Router", "Supabase", "TanStack Query"],
  },
  {
    id: "cipher",
    year: "2026",
    status: "private",
    stack: ["TypeScript", "Node.js", "Video pipeline"],
  },
  {
    id: "foodies",
    year: "2026",
    status: "live",
    url: "https://project-nexus-sooty.vercel.app/",
    stack: ["React 19", "TypeScript", "Redux Toolkit", "Vite"],
  },
  {
    id: "trucks",
    year: "2026",
    status: "live",
    url: "https://goit-travel-trucks-xi.vercel.app/",
    stack: ["React", "Redux", "Vite"],
  },
  {
    id: "vitadent",
    year: "2025–26",
    status: "building",
    url: "https://vitadent-web-dev.vercel.app/",
    stack: ["React 19", "Tailwind CSS 4", "Admin panel"],
  },
  {
    id: "genichesk",
    year: "2025",
    status: "live",
    url: "https://genichesk-rda.gov.ua/",
    stack: ["React", "WordPress (headless)"],
  },
  {
    id: "bilozerka",
    year: "2025",
    status: "live",
    url: "https://bilozerka-otg.gov.ua/",
    stack: ["React", "WordPress (headless)"],
  },
  {
    id: "repair",
    year: "2025",
    status: "live",
    url: "https://sk.econews.org.ua/",
    stack: ["React", "Admin dashboard"],
  },
  // Client names and links are confidential: no url, no screenshots, no names anywhere.
  {
    id: "b2bTrade",
    year: "2025",
    status: "private",
    stack: ["React", "Responsive website"],
  },
  {
    id: "b2bFinance",
    year: "2025",
    status: "private",
    stack: ["React", "Responsive website"],
  },
  {
    id: "spendy",
    year: "2025",
    status: "live",
    url: "https://final-byte-frontend.vercel.app/",
    stack: ["React", "Redux", "Formik"],
  },
  {
    id: "rental",
    year: "2025",
    status: "live",
    url: "https://rental-car-nine-phi.vercel.app/",
    stack: ["React", "Redux"],
  },
  {
    id: "rent",
    year: "2024–25",
    status: "live",
    url: "https://github.com/mikk1max/rent-and-wear-app/releases",
    stack: ["React Native", "Expo", "Firebase"],
  },
  {
    id: "cv",
    year: "2023",
    status: "live",
    url: "https://cv-generator-mern.vercel.app/",
    stack: ["React", "Node.js", "MongoDB"],
  },
  {
    id: "yachtjet",
    year: "2024",
    status: "live",
    url: "https://mikk1max.github.io/goit-yachtjet/",
    stack: ["HTML", "CSS", "JavaScript", "Vite"],
  },
];

export const projectById = (id: string) => projects.find((p) => p.id === id)!;

// The projects shown as large cards, in this order.
export const flagship = ["frekwencjomat", "hourflow", "fitplan", "vitadent", "genichesk"] as const;
export type FlagshipId = (typeof flagship)[number];

// The hero composition: one wide screen and three phones.
export const heroShots = { main: "genichesk", phones: ["bilozerka", "frekwencjomat", "hourflow"] } as const;

// Apps that need an account show demo data, so their screenshots get a different caption.
export const demoData = ["frekwencjomat", "hourflow", "fitplan", "cv"] as const;

export const stack = {
  mobile: ["React Native", "Expo", "Expo Router", "EAS Build"],
  web: ["TypeScript", "JavaScript", "React", "Next.js", "Tailwind CSS", "HTML5", "CSS", "PWA", "Headless WordPress", "Responsive design"],
  state: ["Redux Toolkit", "MobX", "Zustand", "TanStack Query", "Formik"],
  data: ["Node.js", "REST", "Swagger / OpenAPI", "JWT", "Supabase", "Firebase", "MongoDB", "MySQL", "SQL", "WordPress", "PHP", "Python"],
  tools: ["Git", "Vite", "Webpack", "ESLint", "Prettier", "Figma handoff", "Vercel", "Netlify", "VS Code", "WebStorm"],
} as const;
