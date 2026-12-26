"use client";

import type { Dict } from "@/content/en";
import type { Lang } from "@/content/site";
import { Start } from "../Sections";

// Replaced by the pricing section (packages with starting prices). Until then it shows the old section.
export function Pricing({ dict }: { dict: Dict; lang: Lang }) {
  return <Start dict={dict} />;
}
