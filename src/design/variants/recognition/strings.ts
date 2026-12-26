import type { Lang } from "@/content/site";

// New strings used only by the "Achievements" variants.
export const strings: Record<Lang, { scan: (name: string) => string; newTab: string }> = {
  en: { scan: (name) => `Scan of ${name}`, newTab: "opens in a new tab" },
  pl: { scan: (name) => `Skan: ${name}`, newTab: "otwiera się w nowej karcie" },
  uk: { scan: (name) => `Скан: ${name}`, newTab: "відкриється в новій вкладці" },
};
