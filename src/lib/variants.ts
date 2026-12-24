import type { Lang } from "@/content/site";

// The same content is available in several complete designs. A is the default.
export const variants = [
  { id: "a", name: "Atelier", path: "" },
  { id: "b", name: "Index", path: "b/" },
  { id: "c", name: "Console", path: "c/" },
] as const;
export type VariantId = (typeof variants)[number]["id"];

export const variantHref = (variant: VariantId, lang: Lang) =>
  `/${lang}/${variants.find((v) => v.id === variant)!.path}`;
