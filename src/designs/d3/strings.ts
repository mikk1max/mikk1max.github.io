import type { Lang } from "@/content/site";

// The few interface strings only this design needs. All other copy comes from the shared dictionaries.
export const s3: Record<Lang, { built: string; open: string; close: string; short: string }> = {
  en: { built: "Built with Next.js. Set in Unbounded and IBM Plex Sans.", open: "\u201C", close: "\u201D", short: "EN" },
  pl: { built: "Zbudowane w Next.js. Skład: Unbounded i IBM Plex Sans.", open: "\u201E", close: "\u201D", short: "PL" },
  uk: { built: "Зроблено на Next.js. Шрифти: Unbounded і IBM Plex Sans.", open: "\u00AB", close: "\u00BB", short: "UA" },
};
