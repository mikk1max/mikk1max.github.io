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

// Order matters: it is the order of the index.
export const projects: Project[] = [
  {
    id: "frekwencjomat",
    year: "2026",
    status: "live",
    url: "https://frekwencjomat.vercel.app/",
    stack: ["React 19", "TypeScript", "Supabase", "Expo"],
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
    stack: ["React 19", "TypeScript", "Supabase", "Offline PWA"],
  },
  {
    id: "vitadent",
    year: "2026",
    status: "building",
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
    id: "rent",
    year: "2024–25",
    status: "live",
    url: "https://github.com/mikk1max/rent-and-wear-app/releases",
    stack: ["React Native", "Expo", "Firebase"],
  },
  {
    id: "cv",
    year: "2024",
    status: "live",
    url: "https://cv-generator-mern.vercel.app/",
    stack: ["React", "Node.js", "MongoDB"],
  },
  {
    id: "spendy",
    year: "2025",
    status: "live",
    url: "https://final-byte-frontend.vercel.app/",
    stack: ["React", "Redux", "Formik"],
  },
  {
    id: "yachtjet",
    year: "2024",
    status: "live",
    url: "https://mikk1max.github.io/goit-yachtjet/",
    stack: ["HTML", "CSS", "JavaScript", "Vite"],
  },
];

// Screenshots taken from the live sites.
export const featured = [
  { id: "genichesk", image: "/work/genichesk-d.webp", phone: null },
  { id: "bilozerka", image: "/work/bilozerka-d.webp", phone: "/work/bilozerka-m.webp" },
  { id: "frekwencjomat", image: "/work/frekwencjomat-d.webp", phone: "/work/frekwencjomat-m.webp" },
  { id: "hourflow", image: "/work/hourflow-d.webp", phone: "/work/hourflow-m.webp" },
] as const;

export const stack = {
  mobile: ["React Native", "Expo", "EAS Build"],
  web: ["TypeScript", "JavaScript", "React", "Next.js", "Tailwind CSS", "HTML5", "CSS", "PWA"],
  state: ["Redux", "MobX", "Zustand"],
  data: ["Node.js", "REST", "JWT", "Supabase", "Firebase", "MongoDB", "MySQL", "WordPress", "PHP", "Python"],
  tools: ["Git", "Vite", "Webpack", "ESLint", "Prettier", "Vercel", "Netlify", "VS Code", "WebStorm"],
} as const;
