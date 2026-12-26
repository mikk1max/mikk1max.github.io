import type { Lang } from "@/content/site";

// Strings used only by the services section. Service names and texts stay in the dictionary.
type Strings = {
  tech: string;
  words: { a11y: string; docs: string; review: string };
};

export const strings: Record<Lang, Strings> = {
  en: {
    tech: "Key technologies",
    words: {
      a11y: "Accessibility",
      docs: "Documentation",
      review: "Code review",
    },
  },
  pl: {
    tech: "Kluczowe technologie",
    words: { a11y: "Dostępność", docs: "Dokumentacja", review: "Code review" },
  },
  uk: {
    tech: "Ключові технології",
    words: { a11y: "Доступність", docs: "Документація", review: "Code review" },
  },
};
