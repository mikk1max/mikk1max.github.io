import type { Lang } from "@/content/site";

// New strings used only by the services variants. Service names and texts stay in the dictionary.
type Strings = {
  tech: string;
  inPractice: string;
  get: string;
  // Short column names, in the same order as dict.services.items.
  short: [string, string, string, string];
  // Technologies that are words, not product names.
  words: { a11y: string; docs: string; review: string };
  wallHint: string;
  usedFor: string;
  open: string;
  close: string;
};

export const strings: Record<Lang, Strings> = {
  en: {
    tech: "Key technologies",
    inPractice: "In practice",
    get: "What you get",
    short: ["Mobile", "Websites", "Web apps", "Handover"],
    words: { a11y: "Accessibility", docs: "Documentation", review: "Code review" },
    wallHint: "Pick a service and the technologies it is built with light up.",
    usedFor: "Used for",
    open: "Show details",
    close: "Hide details",
  },
  pl: {
    tech: "Kluczowe technologie",
    inPractice: "W praktyce",
    get: "Co dostajesz",
    short: ["Mobilne", "Strony", "Aplikacje", "Przekazanie"],
    words: { a11y: "Dostępność", docs: "Dokumentacja", review: "Code review" },
    wallHint: "Wybierz usługę, a podświetlą się technologie, na których ją buduję.",
    usedFor: "Używam przy",
    open: "Pokaż szczegóły",
    close: "Ukryj szczegóły",
  },
  uk: {
    tech: "Ключові технології",
    inPractice: "На практиці",
    get: "Що ви отримуєте",
    short: ["Мобільні", "Сайти", "Вебзастосунки", "Передача"],
    words: { a11y: "Доступність", docs: "Документація", review: "Code review" },
    wallHint: "Оберіть послугу, і підсвітяться технології, на яких я її будую.",
    usedFor: "Використовую для",
    open: "Показати деталі",
    close: "Сховати деталі",
  },
};
