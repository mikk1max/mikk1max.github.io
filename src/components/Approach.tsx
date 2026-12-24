import Image from "next/image";
import type { Dict } from "@/content/en";
import { site } from "@/content/site";
import { Reveal } from "./Reveal";

export function Approach({ dict }: { dict: Dict }) {
  return (
    <section id="approach" className="section approach" aria-labelledby="approach-title">
      <div className="wrap split">
        <div className="split-side">
          {site.photo && (
            <Reveal className="portrait">
              <Image src={site.photo} alt={site.name} width={640} height={800} sizes="(max-width: 900px) 70vw, 22vw" />
            </Reveal>
          )}
          <Reveal as="h2" className="section-title">
            <span id="approach-title">{dict.approach.title}</span>
          </Reveal>
          <Reveal as="p" className="section-intro" delay={0.1}>
            {dict.approach.intro}
          </Reveal>
        </div>
        <ul className="roles">
          {dict.approach.roles.map((r, i) => (
            <Reveal as="li" key={r.name} className="role" delay={i * 0.06}>
              <h3>{r.name}</h3>
              <p>{r.text}</p>
              <p className="role-proof">{r.proof}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
