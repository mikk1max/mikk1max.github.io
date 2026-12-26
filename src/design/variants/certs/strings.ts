import type { Lang } from "@/content/site";

// New interface strings used only by the certificate layouts.
type S = {
  showAll: (n: number) => string;
  showFewer: string;
  back: string;
  forward: string;
  all: string;
  byYear: string;
  strip: string;
  pick: string;
};

export const certStrings: Record<Lang, S> = {
  en: {
    showAll: (n) => `Show all ${n}`,
    showFewer: "Show fewer",
    back: "Scroll back",
    forward: "Scroll forward",
    all: "All",
    byYear: "Filter by year",
    strip: "Certificates, scroll sideways",
    pick: "Choose a document",
  },
  pl: {
    showAll: (n) => `Pokaż wszystkie (${n})`,
    showFewer: "Pokaż mniej",
    back: "Przewiń wstecz",
    forward: "Przewiń dalej",
    all: "Wszystkie",
    byYear: "Filtruj według roku",
    strip: "Certyfikaty, przewiń w bok",
    pick: "Wybierz dokument",
  },
  uk: {
    showAll: (n) => `Показати всі (${n})`,
    showFewer: "Показати менше",
    back: "Прокрутити назад",
    forward: "Прокрутити далі",
    all: "Усі",
    byYear: "Фільтр за роком",
    strip: "Сертифікати, гортайте вбік",
    pick: "Оберіть документ",
  },
};
