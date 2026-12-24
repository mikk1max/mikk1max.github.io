import type { Dict } from "@/content/en";

export function Footer({ dict }: { dict: Dict }) {
  return (
    <footer className="footer">
      <p>{dict.footer.rights}</p>
      <p>{dict.footer.built}</p>
      <a href="#top">{dict.footer.top}</a>
    </footer>
  );
}
