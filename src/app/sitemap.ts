import type { MetadataRoute } from "next";
import { langs, site } from "@/content/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return langs.map((l) => ({
    url: `${site.url}/${l}/`,
    lastModified: new Date("2026-12-23"),
    alternates: { languages: Object.fromEntries(langs.map((x) => [x, `${site.url}/${x}/`])) },
  }));
}
