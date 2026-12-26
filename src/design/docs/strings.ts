import type { Lang } from "@/content/site";

// Strings used only by the document viewer. Button labels (close, previous, next) come from dict.ui.viewer.
export const docStrings: Record<
  Lang,
  { hint: string; open: string; prev: string; next: string }
> = {
  en: {
    hint: "Click a document to open it.",
    open: "Open document",
    prev: "Previous documents",
    next: "Next documents",
  },
  pl: {
    hint: "Kliknij dokument, aby go otworzyć.",
    open: "Otwórz dokument",
    prev: "Poprzednie dokumenty",
    next: "Następne dokumenty",
  },
  uk: {
    hint: "Натисніть на документ, щоб відкрити його.",
    open: "Відкрити документ",
    prev: "Попередні документи",
    next: "Наступні документи",
  },
};
