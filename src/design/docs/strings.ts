import type { Lang } from "@/content/site";

// Strings used only by the document viewer. Button labels (close, previous, next) come from dict.ui.viewer.
export const docStrings: Record<Lang, { hint: string; open: string; counter: (n: number, total: number) => string }> = {
  en: { hint: "Click a document to open it.", open: "Open document", counter: (n, t) => `${n} of ${t}` },
  pl: { hint: "Kliknij dokument, aby go otworzyć.", open: "Otwórz dokument", counter: (n, t) => `${n} z ${t}` },
  uk: { hint: "Натисніть на документ, щоб відкрити його.", open: "Відкрити документ", counter: (n, t) => `${n} з ${t}` },
};
