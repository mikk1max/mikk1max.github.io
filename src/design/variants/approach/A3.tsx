"use client";

import { useState } from "react";
import { Rise, SectionHead } from "../../primitives";
import type { VariantProps } from "../types";
import { allProof, ProofName, Shot, t, useProject } from "./shared";

// The evidence first: every project behind the four roles on one contact sheet. Pointing at a
// role lights up its projects, pointing at a project lights up its role.
export function A3({ dict, lang }: VariantProps) {
  const a = dict.approach;
  const s = t(lang);
  const { show, dialog } = useProject(dict);
  const [pin, setPin] = useState<number | null>(null);
  const [hov, setHov] = useState<number | null>(null);
  const on = hov ?? pin;
  const dim = (k: number) => on !== null && on !== k;
  const tiles = allProof(dict);

  return (
    <section id="approach" className="db-section ap3" aria-labelledby="approach-title">
      <SectionHead id="approach" title={a.title} intro={a.intro} />
      <div className="ap3-grid" onPointerLeave={() => setHov(null)}>
        <div className="ap3-side">
          <ul className="ap3-roles">
            {a.roles.map((r, k) => (
              <li key={r.name} className={`ap3-role${dim(k) ? " is-dim" : ""}${on === k ? " is-on" : ""}`} onPointerEnter={() => setHov(k)}>
                <button type="button" className="ap3-role-name" aria-pressed={pin === k} onClick={() => setPin(pin === k ? null : k)}>
                  {r.name}
                </button>
                <p className="ap3-text">{r.text}</p>
              </li>
            ))}
          </ul>
          <button type="button" className="ap3-all" onClick={() => setPin(null)} hidden={pin === null}>
            {s.all}
          </button>
        </div>
        <Rise className="ap3-sheet-wrap">
          <p className="ap3-label">{a.proofLabel}</p>
          <ul className="ap3-sheet">
            {tiles.map((p, k) => (
              <li
                key={p.label}
                className={`ap3-tile ap3-t${k}${p.id ? "" : " is-text"}${dim(p.role) ? " is-dim" : ""}`}
                onPointerEnter={() => setHov(p.role)}
                onFocus={() => setHov(p.role)}
                onBlur={() => setHov(null)}
              >
                <ProofName item={p} show={show} className="ap3-tile-in">
                  {p.id ? <Shot id={p.id} sizes="(max-width: 900px) 50vw, 26rem" className="ap3-shot" /> : null}
                  <span className="ap3-tile-name">{p.label}</span>
                  <span className="db-sr">, {a.roles[p.role].name}</span>
                </ProofName>
              </li>
            ))}
          </ul>
        </Rise>
      </div>
      {dialog}
    </section>
  );
}
