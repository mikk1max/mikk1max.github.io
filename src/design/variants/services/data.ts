import type { Lang } from "@/content/site";
import { strings } from "./strings";

// Key technologies per service, in the order of dict.services.items. Every name comes from the
// tool vocabulary in src/content/site.ts (`stack`) and, except EAS Build and Next.js (named in the
// service text and in `stack`), from the stack of at least one project. "@" marks a word that is
// translated, not a product name.
export const serviceTech: string[][] = [
  ["React Native", "Expo", "Expo Router", "TypeScript", "NativeWind", "Zustand", "Supabase", "Firebase", "EAS Build", "Jest"],
  ["React", "Next.js", "TypeScript", "Vite", "Tailwind CSS", "Motion", "Redux Toolkit", "Headless WordPress", "@a11y"],
  ["React", "TypeScript", "Supabase", "Node.js", "Express", "MongoDB", "PWA", "IndexedDB", "react-admin", "Vitest"],
  ["Git", "TypeScript", "ESLint", "Prettier", "@docs", "@review"],
];

// Projects that show each service in practice. Only projects with screenshots (they open in the
// project dialog), never the confidential B2B ones.
export const serviceProof: string[][] = [
  ["frekwencjomat", "hourflow"],
  ["genichesk", "bilozerka", "vitadent"],
  ["fitplan", "repair", "hourflow"],
  ["bilozerka", "vitadent", "genichesk"],
];

export const techName = (t: string, lang: Lang) => {
  if (!t.startsWith("@")) return t;
  const w = strings[lang].words;
  return t === "@a11y" ? w.a11y : t === "@docs" ? w.docs : w.review;
};

// Every technology once, interleaving the services so neighbours in a list belong to different ones.
export const allTech = (() => {
  const out: string[] = [];
  const longest = Math.max(...serviceTech.map((l) => l.length));
  for (let i = 0; i < longest; i++) {
    for (const list of serviceTech) {
      const t = list[i];
      if (t && !out.includes(t)) out.push(t);
    }
  }
  return out;
})();
