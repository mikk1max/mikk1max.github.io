import type { Lang } from "@/content/site";

// Tiny strings that only this design needs. Everything else comes from the shared dictionary.
export const extra: Record<
  Lang,
  {
    built: string;
    top: string;
    nav: string;
    projects: string;
    start: string;
    tools: string;
    statusTip: { live: string; building: string; delivered: string };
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
    top: "Back to top",
    statusTip: {
      live: "A public site you can open now.",
      building: "Still being built. A preview may already be online.",
      delivered:
        "Finished and handed over. Not public, so there is nothing to open.",
    },
    built: "Built with Next.js. Set in Sofia Sans Condensed and Golos Text.",
    nav: "Sections",
    projects: "Projects",
    start: "Pricing",
    tools: "Tools",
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
    top: "Do góry",
    statusTip: {
      live: "Publiczna strona, którą można otworzyć.",
      building: "Wciąż w budowie. Podgląd może już być online.",
      delivered:
        "Skończony i przekazany. Nie jest publiczny, więc nie ma czego otworzyć.",
    },
    built: "Zbudowane w Next.js. Kroje pisma: Sofia Sans Condensed i Golos Text.",
    nav: "Sekcje",
    projects: "Projekty",
    start: "Cennik",
    tools: "Narzędzia",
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
    top: "Нагору",
    statusTip: {
      live: "Публічний сайт, який можна відкрити.",
      building: "Ще в розробці. Попередній перегляд може бути вже онлайн.",
      delivered: "Завершено й передано. Не публічний, тож відкривати нічого.",
    },
    built: "Зроблено на Next.js. Шрифти: Sofia Sans Condensed і Golos Text.",
    nav: "Розділи",
    projects: "Проєкти",
    start: "Ціни",
    tools: "Інструменти",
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
