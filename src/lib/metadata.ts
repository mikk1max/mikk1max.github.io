import type { Metadata } from "next";
import { site, type Lang } from "@/content/site";
import { getDict } from "@/lib/i18n";
import { variantHref, type VariantId } from "@/lib/variants";

// Metadata for the alternative designs. They are previews of the same site, so search
// engines are told to index the default design only.
export function variantMetadata(lang: string, variant: VariantId): Metadata {
  const d = getDict(lang);
  return {
    metadataBase: new URL(site.url),
    title: d.meta.title,
    description: d.meta.description,
    robots: { index: false, follow: true },
    alternates: { canonical: variantHref("a", lang as Lang) },
  };
}
