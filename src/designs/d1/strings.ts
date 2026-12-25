import type { Lang } from "@/content/site";

// Small interface strings that only the Workspace design needs. All real copy comes from the shared dictionary.
export type Strings = {
  intro: string;
  explorer: string;
  openFiles: string;
  search: string;
  placeholder: string;
  groups: { sections: string; projects: string; language: string; commands: string };
  noResults: string;
  keys: { move: string; run: string };
  themeTo: { light: string; dark: string };
  openToWork: string;
  preview: string;
  openTab: string;
  closeTab: string;
  pageMap: string;
  files: string;
  unlisted: string;
  filter: string;
  shown: string;
  docPreview: string;
  consoleName: string;
  consoleNameHint: string;
  consoleMessage: string;
  consoleMessageHint: string;
  consoleOther: string;
  consoleNote: string;
  consoleTo: string;
  consoleOut: string;
  copyLink: string;
  built: string;
  projectsCount: string;
  viewer: string;
  mailCommand: string;
};

export const strings: Record<Lang, Strings> = {
  en: {
    intro: "Intro",
    explorer: "Explorer",
    openFiles: "Open files",
    search: "Search or jump to",
    placeholder: "Type a section, a project, a language or a command",
    groups: { sections: "Sections", projects: "Projects", language: "Language", commands: "Commands" },
    noResults: "Nothing matches",
    keys: { move: "move", run: "open" },
    themeTo: { light: "Switch to the light theme", dark: "Switch to the dark theme" },
    openToWork: "Open to work",
    preview: "Preview",
    openTab: "Open in a tab",
    closeTab: "Close tab",
    pageMap: "Page map",
    files: "Files",
    unlisted: "Part of my toolkit, not listed in a specific project.",
    filter: "Filter by name or tool",
    shown: "{n} of {total}",
    docPreview: "Preview document",
    consoleName: "Your name",
    consoleNameHint: "How should I address you?",
    consoleMessage: "Message",
    consoleMessageHint: "A few words about the project and the timeline",
    consoleOther: "Something else",
    consoleNote: "The button opens your mail app with this message filled in. Nothing is sent from this page.",
    consoleTo: "To",
    consoleOut: "Generated link",
    copyLink: "Copy link",
    built: "Built with Next.js. Set in Geologica and Martian Mono.",
    projectsCount: "{n} projects",
    viewer: "Screens",
    mailCommand: "Write an email",
  },
  pl: {
    intro: "Wstęp",
    explorer: "Eksplorator",
    openFiles: "Otwarte pliki",
    search: "Szukaj lub przejdź",
    placeholder: "Wpisz sekcję, projekt, język lub polecenie",
    groups: { sections: "Sekcje", projects: "Projekty", language: "Język", commands: "Polecenia" },
    noResults: "Brak wyników",
    keys: { move: "wybór", run: "otwórz" },
    themeTo: { light: "Przełącz na jasny motyw", dark: "Przełącz na ciemny motyw" },
    openToWork: "Otwarty na współpracę",
    preview: "Podgląd",
    openTab: "Otwórz w karcie",
    closeTab: "Zamknij kartę",
    pageMap: "Mapa strony",
    files: "Pliki",
    unlisted: "Część mojego warsztatu, bez przypisania do konkretnego projektu.",
    filter: "Filtruj po nazwie lub narzędziu",
    shown: "{n} z {total}",
    docPreview: "Podgląd dokumentu",
    consoleName: "Imię",
    consoleNameHint: "Jak mam się do Ciebie zwracać?",
    consoleMessage: "Wiadomość",
    consoleMessageHint: "Kilka słów o projekcie i terminie",
    consoleOther: "Coś innego",
    consoleNote: "Przycisk otwiera Twój program pocztowy z gotową wiadomością. Ta strona niczego nie wysyła.",
    consoleTo: "Do",
    consoleOut: "Wygenerowany link",
    copyLink: "Kopiuj link",
    built: "Zbudowane w Next.js. Skład: Geologica i Martian Mono.",
    projectsCount: "projekty: {n}",
    viewer: "Ekrany",
    mailCommand: "Napisz e-mail",
  },
  uk: {
    intro: "Вступ",
    explorer: "Провідник",
    openFiles: "Відкриті файли",
    search: "Пошук або перехід",
    placeholder: "Введіть розділ, проєкт, мову або команду",
    groups: { sections: "Розділи", projects: "Проєкти", language: "Мова", commands: "Команди" },
    noResults: "Нічого не знайдено",
    keys: { move: "вибір", run: "відкрити" },
    themeTo: { light: "Увімкнути світлу тему", dark: "Увімкнути темну тему" },
    openToWork: "Відкритий до співпраці",
    preview: "Перегляд",
    openTab: "Відкрити у вкладці",
    closeTab: "Закрити вкладку",
    pageMap: "Мапа сторінки",
    files: "Файли",
    unlisted: "Частина мого інструментарію, не прив’язана до окремого проєкту.",
    filter: "Фільтр за назвою або інструментом",
    shown: "{n} з {total}",
    docPreview: "Переглянути документ",
    consoleName: "Ім’я",
    consoleNameHint: "Як до вас звертатися?",
    consoleMessage: "Повідомлення",
    consoleMessageHint: "Кілька слів про проєкт і терміни",
    consoleOther: "Інше",
    consoleNote: "Кнопка відкриє вашу поштову програму з готовим листом. Ця сторінка нічого не надсилає.",
    consoleTo: "Кому",
    consoleOut: "Згенероване посилання",
    copyLink: "Копіювати посилання",
    built: "Зроблено на Next.js. Шрифти: Geologica і Martian Mono.",
    projectsCount: "проєктів: {n}",
    viewer: "Екрани",
    mailCommand: "Написати лист",
  },
};
