import type { Lang } from "@/content/site";

// Small UI strings that only design C needs. Everything else comes from the shared dictionary.
export type CStrings = {
  search: string;
  placeholder: string;
  paletteTitle: string;
  groups: { go: string; project: string; language: string; theme: string; actions: string };
  themeLight: string;
  themeDark: string;
  themeSystem: string;
  linkedin: string;
  github: string;
  empty: string;
  hintNav: string;
  hintSelect: string;
  hintClose: string;
  filterBy: string;
  all: string;
  live: string;
  sortYear: string;
  newest: string;
  oldest: string;
  cols: { project: string; year: string; role: string; stack: string; status: string };
  labRole: string;
  labYear: string;
  labStack: string;
  seenIn: string;
  built: string;
  projectsList: string;
};

export const strings: Record<Lang, CStrings> = {
  en: {
    search: "Search",
    placeholder: "Type a command or search…",
    paletteTitle: "Command palette",
    groups: { go: "Go to section", project: "Open project", language: "Language", theme: "Theme", actions: "Actions" },
    themeLight: "Light",
    themeDark: "Dark",
    themeSystem: "System",
    linkedin: "Open LinkedIn",
    github: "Open GitHub",
    empty: "No matches",
    hintNav: "navigate",
    hintSelect: "select",
    hintClose: "close",
    filterBy: "Filter by status",
    all: "All",
    live: "Live",
    sortYear: "Sort by year",
    newest: "Newest first",
    oldest: "Oldest first",
    cols: { project: "Project", year: "Year", role: "Role", stack: "Stack", status: "Status" },
    labRole: "Role",
    labYear: "Year",
    labStack: "Stack",
    seenIn: "Seen in",
    built: "Built with Next.js. Set in Geologica and JetBrains Mono.",
    projectsList: "Projects",
  },
  pl: {
    search: "Szukaj",
    placeholder: "Wpisz polecenie lub szukaj…",
    paletteTitle: "Paleta poleceń",
    groups: { go: "Przejdź do sekcji", project: "Otwórz projekt", language: "Język", theme: "Motyw", actions: "Akcje" },
    themeLight: "Jasny",
    themeDark: "Ciemny",
    themeSystem: "Systemowy",
    linkedin: "Otwórz LinkedIn",
    github: "Otwórz GitHub",
    empty: "Brak wyników",
    hintNav: "nawigacja",
    hintSelect: "wybierz",
    hintClose: "zamknij",
    filterBy: "Filtruj według statusu",
    all: "Wszystkie",
    live: "Działa",
    sortYear: "Sortuj według roku",
    newest: "Od najnowszych",
    oldest: "Od najstarszych",
    cols: { project: "Projekt", year: "Rok", role: "Rola", stack: "Technologie", status: "Status" },
    labRole: "Rola",
    labYear: "Rok",
    labStack: "Technologie",
    seenIn: "Widać w",
    built: "Zbudowane w Next.js. Kroje: Geologica i JetBrains Mono.",
    projectsList: "Projekty",
  },
  uk: {
    search: "Пошук",
    placeholder: "Введіть команду або пошук…",
    paletteTitle: "Палітра команд",
    groups: { go: "Перейти до розділу", project: "Відкрити проєкт", language: "Мова", theme: "Тема", actions: "Дії" },
    themeLight: "Світла",
    themeDark: "Темна",
    themeSystem: "Системна",
    linkedin: "Відкрити LinkedIn",
    github: "Відкрити GitHub",
    empty: "Нічого не знайдено",
    hintNav: "навігація",
    hintSelect: "вибрати",
    hintClose: "закрити",
    filterBy: "Фільтр за статусом",
    all: "Усі",
    live: "Працює",
    sortYear: "Сортувати за роком",
    newest: "Спочатку нові",
    oldest: "Спочатку старі",
    cols: { project: "Проєкт", year: "Рік", role: "Роль", stack: "Технології", status: "Статус" },
    labRole: "Роль",
    labYear: "Рік",
    labStack: "Технології",
    seenIn: "Видно в",
    built: "Створено на Next.js. Шрифти: Geologica та JetBrains Mono.",
    projectsList: "Проєкти",
  },
};
