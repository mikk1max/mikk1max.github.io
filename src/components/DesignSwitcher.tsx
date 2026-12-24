import type { Lang } from "@/content/site";
import { variantHref, variants, type VariantId } from "@/lib/variants";
import styles from "./DesignSwitcher.module.css";

// A small fixed control to compare the complete designs on the same page, language and content.
export function DesignSwitcher({ lang, current }: { lang: Lang; current: VariantId }) {
  return (
    <nav className={styles.root} aria-label="Design">
      <span className={styles.label}>Design</span>
      {variants.map((v) => (
        <a key={v.id} href={variantHref(v.id, lang)} aria-current={v.id === current ? "page" : undefined}>
          <span className={styles.key}>{v.id.toUpperCase()}</span>
          <span className={styles.name}>{v.name}</span>
        </a>
      ))}
    </nav>
  );
}
