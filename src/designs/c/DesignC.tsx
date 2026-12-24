import type { Dict } from "@/content/en";
import type { Lang } from "@/content/site";

export function DesignC({ lang, dict }: { lang: Lang; dict: Dict }) {
  return (
    <main className="dc" id="main">
      <h1>{dict.hero.title}</h1>
      <p>Design C placeholder ({lang}).</p>
    </main>
  );
}
