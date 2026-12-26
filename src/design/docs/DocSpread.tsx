"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { Dict } from "@/content/en";
import { credentials, type Credential } from "@/content/credentials";
import type { Lang } from "@/content/site";
import { useMedia } from "../hooks";
import "./docs.css";
import { docStrings } from "./strings";

export type Doc = {
  id: string;
  name: string;
  detail: string;
  when: string;
  kind?: string;
};
type Measure = { widths: number[]; room: number; gap: number };

// Where every document sits in the row. The last one is shown whole; the others share what is left,
// each keeping as much of its left edge as fits (one common cap, so small documents stay whole and
// wide ones are covered by the next just enough). Never under 40px: past that the row scrolls.
function slotsFor({ widths, room, gap }: Measure) {
  const n = widths.length;
  const want = widths.map((w, i) => (i === n - 1 ? w : w + gap));
  const rest = want.slice(0, n - 1).map((w, i) => ({ w, i }));
  let left = room - want[n - 1];
  if (rest.reduce((a, x) => a + x.w, 0) <= left) return want;
  const sorted = [...rest].sort((a, b) => a.w - b.w);
  let cap = 40;
  for (let k = 0; k < sorted.length; k++) {
    const count = sorted.length - k;
    if (sorted[k].w * count >= left) {
      cap = left / count;
      break;
    }
    left -= sorted[k].w;
  }
  cap = Math.max(40, cap);
  return want.map((w, i) => (i === n - 1 ? w : Math.min(w, cap)));
}

const year = (when: string) => when.match(/\d{4}/)?.[0] ?? when;

function Face({ e, c }: { e: Doc; c?: Credential }) {
  if (c?.image) {
    return (
      <span className={`ds-th${c.wide ? " is-wide" : ""}`}>
        <Image
          src={c.image}
          alt=""
          width={c.wide ? 1400 : 990}
          height={c.wide ? 1000 : 1400}
          sizes="16rem"
          draggable={false}
        />
      </span>
    );
  }
  // An entry without a scan: the issuer set as the spine of a document.
  return (
    <span className="ds-cover" aria-hidden="true">
      <span className="ds-cover-who">{e.detail}</span>
      <span className="ds-cover-year">{year(e.when)}</span>
    </span>
  );
}

// A group of documents lying in one row like a fanned stack, newest on top. Hover lifts one and
// names it; a click opens the file itself (the PDF, or the page it came from) in a new tab. The stack
// only tightens as it grows, so a few documents or twenty sit in the same space.
export function DocSpread({
  id,
  title,
  items,
  lang,
}: {
  id: string;
  title: string;
  items: readonly Doc[];
  dict?: Dict;
  lang: Lang;
}) {
  const t = docStrings[lang];
  const reduce = useReducedMotion();
  const row = useRef<HTMLDivElement>(null);
  const [m, setM] = useState<Measure | null>(null);
  const [peek, setPeek] = useState<number | null>(null);
  // Newest first, as listed: the newest lies whole on top at the left and each older one tucks under the one before it.
  // Where the pointer cannot hover (phones, tablets) the documents are a grid instead, every one fully visible and tappable.
  const order = useMemo(() => items.map((_, i) => i), [items]);
  const grid = useMedia("(max-width: 899px), (hover: none)");

  const measure = useCallback(() => {
    const el = row.current;
    if (!el) return;
    const widths = Array.from(el.querySelectorAll<HTMLElement>(".ds-lift")).map(
      (c) => c.offsetWidth,
    );
    setM({
      widths,
      room: el.clientWidth,
      gap: parseFloat(getComputedStyle(el).fontSize) * 0.75,
    });
  }, []);

  useEffect(() => {
    const el = row.current;
    if (!el) return;
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    // a scan that arrives late can change its width
    el.addEventListener("load", measure, true);
    return () => {
      ro.disconnect();
      el.removeEventListener("load", measure, true);
    };
  }, [measure, items.length]);

  // slotsFor() wants the document that lies whole last, so it is given the row back to front.
  const slots =
    m && m.widths.length === items.length
      ? slotsFor({ ...m, widths: [...m.widths].reverse() }).reverse()
      : null;
  // An older, wider document under a narrower one would show past it on the left: trim what sticks out
  // beyond the furthest left edge of the documents lying on top of it.
  const trims: number[] = [];
  if (slots && m) {
    const left: number[] = [];
    let x = 0;
    for (let i = 0; i < slots.length; i++) {
      left.push(x + slots[i] - m.widths[i]);
      x += slots[i];
    }
    let furthest = Infinity;
    for (let i = 0; i < left.length; i++) {
      trims[i] = Number.isFinite(furthest)
        ? Math.max(0, furthest - left[i])
        : 0;
      furthest = Math.min(furthest, left[i]);
    }
  }
  const named = peek !== null ? items[order[peek]] : null;

  if (grid) {
    return (
      <div className="db-edu-block">
        <h3 className="db-h3 db-edu-sub" id={id}>
          {title}
        </h3>
        <ul className="ds-grid" aria-labelledby={id}>
          {order.map((at) => {
            const e = items[at];
            const c = credentials[e.id];
            const href = c?.pdf ?? c?.online;
            const Tag = href ? "a" : "div";
            return (
              <li key={e.id}>
                <Tag
                  className="ds-tile"
                  {...(href
                    ? { href, target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                >
                  <Face e={e} c={c} />
                  <span className="ds-tile-name">{e.name}</span>
                  <span className="ds-tile-when">
                    {[e.kind, e.when].filter(Boolean).join(" · ")}
                  </span>
                  {href ? <span className="db-sr">{t.open}</span> : null}
                </Tag>
              </li>
            );
          })}
        </ul>
      </div>
    );
  }

  return (
    <div className="db-edu-block">
      <h3 className="db-h3 db-edu-sub" id={id}>
        {title}
      </h3>
      <div className="ds">
        <div ref={row} className={`ds-row${slots ? " is-set" : ""}`}>
          {order.map((at, vi) => {
            const e = items[at];
            const c = credentials[e.id];
            const href = c?.pdf ?? c?.online;
            const Tag = href ? motion.a : motion.div;
            return (
              <Tag
                key={e.id}
                layout={reduce ? false : "position"}
                transition={{ duration: 0.5, ease: [0.2, 0.8, 0.2, 1] }}
                {...(href
                  ? { href, target: "_blank", rel: "noopener noreferrer" }
                  : { tabIndex: 0 })}
                className="ds-card"
                style={{ zIndex: order.length - vi, width: slots?.[vi] }}
                onPointerEnter={() => setPeek(vi)}
                onPointerLeave={() => setPeek(null)}
                onFocus={() => setPeek(vi)}
                onBlur={() => setPeek(null)}
              >
                <span
                  className="ds-lift"
                  style={
                    trims[vi]
                      ? {
                          clipPath: `inset(-2rem -0.5rem -1rem ${trims[vi]}px)`,
                        }
                      : undefined
                  }
                >
                  <Face e={e} c={c} />
                </span>
                <span className="db-sr">
                  {e.name}, {e.when}. {href ? t.open : ""}
                </span>
              </Tag>
            );
          })}
        </div>
        <p className="ds-caption" aria-hidden="true">
          {named ? (
            <>
              <strong>{named.name}</strong>
              <span>
                {[named.kind, named.when, named.detail]
                  .filter(Boolean)
                  .join(" · ")}
              </span>
            </>
          ) : (
            <span>{t.hint}</span>
          )}
        </p>
      </div>
    </div>
  );
}
