"use client";

import { useEffect, useRef, useState } from "react";
import type { Dict } from "@/content/en";
import { projects, stack } from "@/content/site";
import type { CStrings } from "./strings";
import { Pop, Roll } from "./ui";

function useSpotlight(ref: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const m = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    if (!m.matches) return;
    const move = (e: PointerEvent) => {
      for (const t of el.querySelectorAll<HTMLElement>(".tile")) {
        const r = t.getBoundingClientRect();
        t.style.setProperty("--sx", `${e.clientX - r.left}px`);
        t.style.setProperty("--sy", `${e.clientY - r.top}px`);
      }
    };
    el.addEventListener("pointermove", move);
    return () => el.removeEventListener("pointermove", move);
  }, [ref]);
}

function Approach({ dict, s }: { dict: Dict; s: CStrings }) {
  const [i, setI] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const roles = dict.approach.roles;
  const onKey = (e: React.KeyboardEvent) => {
    const d = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const n = (i + d + roles.length) % roles.length;
    setI(n);
    tabs.current[n]?.focus();
  };
  const r = roles[i];
  return (
    <>
      <h2>{dict.approach.title}</h2>
      <p className="tile-intro">{dict.approach.intro}</p>
      <div className="seg-tabs" role="tablist" aria-label={dict.approach.title} onKeyDown={onKey}>
        {roles.map((x, n) => (
          <button
            key={x.name}
            ref={(el) => {
              tabs.current[n] = el;
            }}
            type="button"
            role="tab"
            id={`ap-t-${n}`}
            aria-selected={n === i}
            aria-controls="ap-panel"
            tabIndex={n === i ? 0 : -1}
            onClick={() => setI(n)}
          >
            {x.name}
          </button>
        ))}
      </div>
      <div className="role-panel" role="tabpanel" id="ap-panel" aria-labelledby={`ap-t-${i}`}>
        <p className="role-text" key={i}>
          {r.text}
        </p>
        <p className="role-proof">
          <span>{s.seenIn}</span> {r.proof}
        </p>
      </div>
    </>
  );
}

export function Bento({ dict, s }: { dict: Dict; s: CStrings }) {
  const grid = useRef<HTMLDivElement>(null);
  useSpotlight(grid);
  const building = projects.filter((p) => p.status === "building").length;
  const priv = projects.filter((p) => p.status === "private").length;
  const groups = Object.keys(dict.stack.groups) as (keyof typeof dict.stack.groups)[];

  return (
    <section className="sec sec-bento" aria-label={dict.nav.approach}>
      <div className="wrap">
        <div className="bento" ref={grid}>
          <Pop index={0} className="tile t-approach" id="approach">
            <Approach dict={dict} s={s} />
          </Pop>

          <Pop index={1} className="tile t-exp" id="experience">
            <h2>{dict.experience.title}</h2>
            <ol className="tl">
              {dict.experience.items.map((x) => (
                <li key={x.role + x.when}>
                  <p className="tl-when mono">{x.when}</p>
                  <h3>{x.role}</h3>
                  <p className="tl-org">
                    {x.org} · {x.where}
                  </p>
                  <p className="tl-text">{x.text}</p>
                </li>
              ))}
            </ol>
          </Pop>

          <Pop index={2} className="tile t-serv" id="services">
            <h2>{dict.services.title}</h2>
            <ul className="serv">
              {dict.services.items.map((x) => (
                <li key={x.name}>
                  <h3>{x.name}</h3>
                  <p>{x.text}</p>
                  <ul className="chips">
                    {x.tags.map((t) => (
                      <li key={t} className="mono">
                        {t}
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </Pop>

          <Pop index={3} className="tile t-stack" id="stack">
            <h2>{dict.stack.title}</h2>
            <dl className="tools">
              {groups.map((g) => (
                <div key={g}>
                  <dt>{dict.stack.groups[g]}</dt>
                  <dd>
                    <ul className="chips">
                      {stack[g].map((t) => (
                        <li key={t} className="mono">
                          {t}
                        </li>
                      ))}
                    </ul>
                  </dd>
                </div>
              ))}
            </dl>
          </Pop>

          <Pop index={4} className="tile t-proof" id="proof">
            <h2>{dict.proof.title}</h2>
            <ul className="proof">
              {dict.proof.items.map((x) => (
                <li key={x.name}>
                  <p className="proof-rel">{x.relation}</p>
                  <p className="proof-text">{x.text}</p>
                  <p className="proof-who">
                    <strong>{x.name}</strong>
                    <span>{x.role}</span>
                  </p>
                </li>
              ))}
            </ul>
            <p className="tile-note">{dict.proof.note}</p>
          </Pop>

          <Pop index={5} className="tile t-edu" id="education">
            <h2>{dict.education.title}</h2>
            <ul className="edu">
              {dict.education.items.map((x) => (
                <li key={x.name}>
                  <span className="mono edu-when">{x.when}</span>
                  <span className="edu-what">
                    <strong>{x.name}</strong>
                    <span>{x.detail}</span>
                  </span>
                </li>
              ))}
            </ul>
            <p className="tile-note">{dict.education.languages}</p>
            <p className="tile-note">{dict.education.publication}</p>
          </Pop>

          <Pop index={6} className="tile t-stat">
            <p className="stat-n">
              <Roll value={projects.length} />
            </p>
            <p className="stat-l">{dict.projects.title}</p>
            <p className="stat-sub">
              <span className="mono">{building}</span> {dict.ui.soon}
              <br />
              <span className="mono">{priv}</span> {dict.ui.privateWork}
            </p>
          </Pop>
        </div>
      </div>
    </section>
  );
}
