import type { ComponentType } from "react";
import type { Dict } from "@/content/en";
import type { Lang } from "@/content/site";

export type VariantProps = { dict: Dict; lang: Lang };
export type VariantDef = { id: string; name: string; Component: ComponentType<VariantProps> };
export type SectionKey = "approach" | "services" | "certs" | "recognition";
