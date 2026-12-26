import type { Lang } from "@/content/site";

// Tiny strings that only this design needs. Everything else comes from the shared dictionary.
export const extra: Record<Lang, { built: string; nav: string; projects: string; start: string }> = {
  en: { built: "Built with Next.js. Set in Sofia Sans Condensed and Golos Text.", nav: "Sections", projects: "Projects", start: "Start a project" },
  pl: { built: "Zbudowane w Next.js. Skład: Sofia Sans Condensed i Golos Text.", nav: "Sekcje", projects: "Projekty", start: "Zacznijmy projekt" },
  uk: { built: "Зроблено на Next.js. Шрифти: Sofia Sans Condensed і Golos Text.", nav: "Розділи", projects: "Проєкти", start: "Розпочнімо проєкт" },
};
