import type { Lang } from "@/content/site";

type Extra = {
  built: string;
  nav: string;
  projects: string;
  start: string;
  // the end of a period that is still running, on the experience chart
  now: string;
  // "25 projects since 2023": the noun after the number and the time phrase after it
  projectWord: (n: number) => string;
  since: (year: string) => string;
  // added for screen readers to a legend entry that filters the project list
  showInList: string;
  // the hero carousel of flagship projects
  pause: string;
  play: string;
};

const plural = (lang: Lang, n: number, forms: Partial<Record<Intl.LDMLPluralRule, string>> & { other: string }) =>
  forms[new Intl.PluralRules(lang).select(n)] ?? forms.other;

// Tiny strings that only this design needs. Everything else comes from the shared dictionary.
export const extra: Record<Lang, Extra> = {
  en: {
    built: "Built with Next.js. Set in Sofia Sans Condensed and Golos Text.",
    nav: "Sections",
    projects: "Projects",
    start: "Start a project",
    now: "now",
    projectWord: (n) => plural("en", n, { one: "project", other: "projects" }),
    since: (y) => `since ${y}`,
    showInList: "show in the list",
    pause: "Pause the slideshow",
    play: "Play the slideshow",
  },
  pl: {
    built: "Zbudowane w Next.js. Skład: Sofia Sans Condensed i Golos Text.",
    nav: "Sekcje",
    projects: "Projekty",
    start: "Zacznijmy projekt",
    now: "teraz",
    projectWord: (n) => plural("pl", n, { one: "projekt", few: "projekty", many: "projektów", other: "projektu" }),
    since: (y) => `od ${y} roku`,
    showInList: "pokaż na liście",
    pause: "Zatrzymaj pokaz",
    play: "Wznów pokaz",
  },
  uk: {
    built: "Зроблено на Next.js. Шрифти: Sofia Sans Condensed і Golos Text.",
    nav: "Розділи",
    projects: "Проєкти",
    start: "Розпочнімо проєкт",
    now: "зараз",
    projectWord: (n) => plural("uk", n, { one: "проєкт", few: "проєкти", many: "проєктів", other: "проєкту" }),
    since: (y) => `з ${y} року`,
    showInList: "показати у списку",
    pause: "Зупинити показ",
    play: "Продовжити показ",
  },
};
