import type { Lang } from "@/content/site";

// Tiny strings that only this design needs. Everything else comes from the shared dictionary.
export const extra: Record<
  Lang,
  {
    built: string;
    nav: string;
    projects: string;
    start: string;
    stages: {
      brief: string;
      design: string;
      build: string;
      launch: string;
      feedback: string;
      review: string;
    };
  }
> = {
  en: {
    built: "Built with Next.js. Set in Sofia Sans Condensed and Golos Text.",
    nav: "Sections",
    projects: "Projects",
    start: "Pricing",
    stages: {
      brief: "Brief",
      design: "Design",
      build: "Build",
      launch: "Launch",
      feedback: "Feedback",
      review: "Review",
    },
  },
  pl: {
    built: "Zbudowane w Next.js. Skład: Sofia Sans Condensed i Golos Text.",
    nav: "Sekcje",
    projects: "Projekty",
    start: "Cennik",
    stages: {
      brief: "Brief",
      design: "Projekt",
      build: "Budowa",
      launch: "Start",
      feedback: "Opinie",
      review: "Review",
    },
  },
  uk: {
    built: "Зроблено на Next.js. Шрифти: Sofia Sans Condensed і Golos Text.",
    nav: "Розділи",
    projects: "Проєкти",
    start: "Ціни",
    stages: {
      brief: "Бриф",
      design: "Дизайн",
      build: "Розробка",
      launch: "Запуск",
      feedback: "Відгуки",
      review: "Рев’ю",
    },
  },
};
