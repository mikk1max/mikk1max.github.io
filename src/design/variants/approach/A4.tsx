"use client";

import { useState } from "react";
import { Rule, SectionHead } from "../../primitives";
import type { VariantProps } from "../types";
import { ProofName, proofOf, useProject } from "./shared";

// Four bands, one role each, set as large as the headline. The band under the pointer (or the
// one tapped or tabbed to) turns to ink and shows what the role means and where it was done.
// On narrow screens every band is open; the ink only marks the chosen one.
export function A4({ dict }: VariantProps) {
  const a = dict.approach;
  const { show, dialog } = useProject(dict);
  const [open, setOpen] = useState(0);

  return (
    <section id="approach" className="db-section ap4" aria-labelledby="approach-title">
      <SectionHead id="approach" title={a.title} intro={a.intro} />
      <ul className="ap4-bands">
        {a.roles.map((r, k) => {
          const on = open === k;
          const proof = proofOf(dict, k);
          return (
            <li key={r.name} className={`ap4-band${on ? " is-open" : ""}`} onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(k)} onFocus={() => setOpen(k)}>
              <Rule delay={k * 0.08} />
              <div className="ap4-cell">
                <h3 className="ap4-rest">
                  <button type="button" className="ap4-name" aria-expanded={on} aria-controls={`ap4-d${k}`} onClick={() => setOpen(k)}>
                    {r.name}
                  </button>
                </h3>
                <div className="ap4-ink" id={`ap4-d${k}`}>
                  <span className="ap4-bg" aria-hidden="true" />
                  <p className="ap4-ink-name" aria-hidden="true">
                    {r.name}
                  </p>
                  <p className="ap4-text">{r.text}</p>
                  <div className="ap4-proof">
                    <p className="ap4-proof-label">{a.proofLabel}</p>
                    <ul>
                      {proof.map((p) => (
                        <li key={p.label}>
                          <ProofName item={p} show={show} className="ap4-proof-name" />
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
      <Rule />
      {dialog}
    </section>
  );
}
