import type { ComponentType } from "react";
import type { Dict } from "@/content/en";
import type { Lang } from "@/content/site";
import D1 from "./d1";
import D2 from "./d2";
import D3 from "./d3";
import D4 from "./d4";

export type DesignProps = { lang: Lang; dict: Dict };

// One entry per alternative design. Each design lives in its own folder and styles itself under its own root class.
export const variants: { id: string; name: string; Component: ComponentType<DesignProps> }[] = [
  { id: "1", name: "Workspace", Component: D1 },
  { id: "2", name: "Bento", Component: D2 },
  { id: "3", name: "Chapters", Component: D3 },
  { id: "4", name: "Canvas", Component: D4 },
];
