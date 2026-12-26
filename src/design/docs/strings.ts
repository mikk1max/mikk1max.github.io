import type { Lang } from "@/content/site";

// Strings used only by the document viewer. Button labels (close, previous, next) come from dict.ui.viewer.
export const docStrings: Record<Lang, { hint: string; open: string }> = {
  en: { hint: "Click a document to open it.", open: "Open document" },
  pl: {
    hint: "Kliknij dokument, aby go otworzyć.",
    open: "Otwórz dokument",
  },
  uk: {
    hint: "Натисніть на документ, щоб відкрити його.",
    open: "Відкрити документ",
  },
};
