"use client";

import Image from "next/image";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import { useState } from "react";
import { credentials } from "@/content/credentials";
import { DocDialog } from "./Dialog";
import { Icon, SectionHead, Sr, Tile, useD2, useMedia } from "./ui";

type Open = { id: string; name: string; detail: string } | null;

// A scanned document lying on the tile. It tilts toward the pointer and opens full size.
function DocThumb({ id, name, detail, onOpen, size = "m" }: { id: string; name: string; detail: string; onOpen: (o: Open) => void; size?: "s" | "m" | "l" }) {
  const { s } = useD2();
  const c = credentials[id];
  const reduce = useReducedMotion();
  const fine = useMedia("(hover: hover) and (pointer: fine)");
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 200, damping: 18 });
  const y = useSpring(my, { stiffness: 200, damping: 18 });
  const rotateY = useTransform(x, [-0.5, 0.5], [-12, 12]);
  const rotateX = useTransform(y, [-0.5, 0.5], [10, -10]);
  const shine = useTransform(x, [-0.5, 0.5], ["0%", "100%"]);
  if (!c?.image) return null;
  const on = fine && !reduce;
  return (
    <button
      type="button"
      className={`d2-doc is-${size}${c.wide ? " is-wide" : ""}`}
      onClick={() => onOpen({ id, name, detail })}
      onPointerMove={(e) => {
        if (!on) return;
        const r = e.currentTarget.getBoundingClientRect();
        mx.set((e.clientX - r.left) / r.width - 0.5);
        my.set((e.clientY - r.top) / r.height - 0.5);
      }}
      onPointerLeave={() => {
        mx.set(0);
        my.set(0);
      }}
    >
      <motion.span className="d2-doc-paper" style={on ? { rotateX, rotateY, ["--shine" as string]: shine } : undefined}>
        <Image src={c.image} alt="" width={c.wide ? 420 : 300} height={c.wide ? 300 : 420} sizes="(max-width: 720px) 60vw, 18rem" />
      </motion.span>
      <Sr>
        {s.openDoc}: {name}
      </Sr>
    </button>
  );
}

function DocLinks({ id, name }: { id: string; name: string }) {
  const { dict } = useD2();
  const c = credentials[id];
  if (!c || (!c.pdf && !c.online)) return null;
  return (
    <p className="d2-doc-links-inline">
      {c.pdf ? (
        <a href={c.pdf} target="_blank" rel="noopener noreferrer">
          {dict.ui.viewer.pdf}
          <Icon name="out" size={14} />
          <Sr> ({name})</Sr>
        </a>
      ) : null}
      {c.online ? (
        <a href={c.online} target="_blank" rel="noopener noreferrer">
          {dict.ui.viewer.online}
          <Icon name="out" size={14} />
          <Sr> ({name})</Sr>
        </a>
      ) : null}
    </p>
  );
}

export function Education() {
  const { dict } = useD2();
  const e = dict.education;
  const [open, setOpen] = useState<Open>(null);
  return (
    <section id="education" className="d2-section" aria-labelledby="education-title">
      <SectionHead id="education" title={e.title} />
      <div className="d2-board">
        <Tile c={7} t={6} className="d2-unis" labelledBy="edu-uni">
          <h3 id="edu-uni" className="d2-tile-label">
            {e.universities.title}
          </h3>
          <ul className="d2-uni-list">
            {e.universities.items.map((u) => (
              <li key={u.id} className={`d2-uni${credentials[u.id]?.image ? " has-doc" : ""}${u.moved ? " is-moved" : ""}`}>
                <div className="d2-uni-text">
                  <p className="d2-uni-when">{u.when}</p>
                  <h4 className="d2-uni-name">{u.name}</h4>
                  <p className="d2-uni-detail">{u.detail}</p>
                  {u.moved ? (
                    <p className="d2-uni-moved">
                      <Icon name="arrow" size={15} />
                      {u.moved}
                    </p>
                  ) : null}
                  <DocLinks id={u.id} name={u.name} />
                </div>
                <DocThumb id={u.id} name={u.name} detail={u.detail} onOpen={setOpen} size="s" />
              </li>
            ))}
          </ul>
        </Tile>

        <Tile c={5} t={6} className="d2-langs" i={1} tone="sunk" labelledBy="edu-lang">
          <h3 id="edu-lang" className="d2-tile-label">
            {dict.languages.title}
          </h3>
          <ul>
            {dict.languages.items.map((l) => (
              <li key={l.name}>
                <span className="d2-lang-name">{l.name}</span>
                <span className="d2-lang-level">{l.level}</span>
              </li>
            ))}
          </ul>
        </Tile>

        <Tile c={12} className="d2-certs" labelledBy="edu-cert">
          <h3 id="edu-cert" className="d2-tile-label">
            {e.certificates.title}
          </h3>
          <ul className="d2-cert-strip">
            {e.certificates.items.map((c) => (
              <li key={c.id} className="d2-cert">
                <div className="d2-cert-doc">
                  <DocThumb id={c.id} name={c.name} detail={c.detail} onOpen={setOpen} />
                </div>
                <p className="d2-cert-when">{c.when}</p>
                <h4 className="d2-cert-name">{c.name}</h4>
                <p className="d2-cert-detail">{c.detail}</p>
                <DocLinks id={c.id} name={c.name} />
              </li>
            ))}
          </ul>
        </Tile>
      </div>
      {open ? <DocDialog {...open} onClose={() => setOpen(null)} /> : null}
    </section>
  );
}

export function Awards() {
  const { dict } = useD2();
  const r = dict.awards;
  const [open, setOpen] = useState<Open>(null);
  return (
    <section id="awards" className="d2-section" aria-labelledby="awards-title">
      <SectionHead id="awards" title={r.title} />
      <div className="d2-board">
        {r.items.map((a, k) => (
          <Tile key={a.id} as="article" c={6} t={6} i={k} className={`d2-award${k % 2 ? " is-alt" : ""}`} tone={k % 2 ? "sunk" : undefined} labelledBy={`aw-${a.id}`}>
            <div className="d2-award-text">
              <p className="d2-award-kind">
                {a.kind} · {a.when}
              </p>
              <h3 id={`aw-${a.id}`} className="d2-h3">
                {a.name}
              </h3>
              <p className="d2-award-detail">{a.detail}</p>
              <DocLinks id={a.id} name={a.name} />
            </div>
            <div className="d2-award-doc">
              <DocThumb id={a.id} name={a.name} detail={a.detail} onOpen={setOpen} size="l" />
            </div>
          </Tile>
        ))}
      </div>
      {open ? <DocDialog {...open} onClose={() => setOpen(null)} /> : null}
    </section>
  );
}
