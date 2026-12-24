import type { Dict } from "@/content/en";
import type { Lang } from "@/content/site";

export function DesignB({ lang, dict }: { lang: Lang; dict: Dict }) {
  return (
    <main className="db" id="main">
      <h1>{dict.hero.title}</h1>
      <p>Design B placeholder ({lang}).</p>
    </main>
  );
}
