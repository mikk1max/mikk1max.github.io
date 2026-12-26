import Image from "next/image";
import type { Dict } from "@/content/en";
import type { Lang } from "@/content/site";
import { credentials } from "@/content/credentials";
import { strings } from "./strings";

// Shared bits of the five "Achievements" variants: the entry type, its scan and its one link.
export type Item = Dict["awards"]["items"][number];

// The scan (never clickable) and the single document link of an entry: the PDF when there is one,
// otherwise the online page. Entries without a file get neither.
export function filesOf(id: string) {
  const c = credentials[id];
  return { image: c?.image, href: c?.pdf ?? c?.online, isPdf: Boolean(c?.pdf) };
}

// "Sep 2025" -> { year: "2025", month: "Sep" }.
export function splitWhen(when: string) {
  const year = when.match(/\d{4}/)?.[0] ?? "";
  return { year, month: when.replace(year, "").replace(/\s+/g, " ").trim() };
}

export function DocLink({ item, dict, lang, className = "db-link" }: { item: Item; dict: Dict; lang: Lang; className?: string }) {
  const f = filesOf(item.id);
  if (!f.href) return null;
  return (
    <a className={className} href={f.href} target="_blank" rel="noopener noreferrer">
      {f.isPdf ? dict.ui.viewer.pdf : dict.ui.viewer.online}
      <span className="db-sr">
        {" "}
        ({item.name}, {strings[lang].newTab})
      </span>
    </a>
  );
}

// Scans are portrait pages; the real size comes from CSS, these numbers only keep the ratio.
// `decorative` drops the alt text where the scan sits inside a heading that already names it.
export function Scan({ src, name, lang, sizes, className, decorative = false }: { src: string; name: string; lang: Lang; sizes: string; className?: string; decorative?: boolean }) {
  return <Image className={className} src={src} alt={decorative ? "" : strings[lang].scan(name)} width={990} height={1400} sizes={sizes} draggable={false} />;
}
