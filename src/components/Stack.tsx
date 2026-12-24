import type { Dict } from "@/content/en";
import { stack } from "@/content/site";
import { Reveal } from "./Reveal";

export function Stack({ dict }: { dict: Dict }) {
  const keys = Object.keys(stack) as (keyof typeof stack)[];
  return (
    <section id="stack" className="section tone-paper2 stack-sec" aria-labelledby="stack-title">
      <div className="wrap">
        <Reveal as="h2" className="section-title">
          <span id="stack-title">{dict.stack.title}</span>
        </Reveal>
        <dl className="groups">
          {keys.map((k, i) => (
            <Reveal key={k} className="group" delay={i * 0.05}>
              <dt>{dict.stack.groups[k]}</dt>
              <dd>
                <ul>
                  {stack[k].map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}
