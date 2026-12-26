"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from "react";
import { certStrings } from "./strings";
import { CertHeading, DocOrCover, Links, useCerts, type CertProps } from "./shared";

type Measure = { widths: number[]; room: number; gap: number };

// Where every document sits in the row. The chosen one and the last one are shown whole; the others
// share what is left, each keeping as much of its left edge as fits (one common cap, so small
// documents stay whole and wide ones are covered by the next just enough). Never under 40px: past
// that the row scrolls.
function slotsFor({ widths, room, gap }: Measure, active: number) {
  const n = widths.length;
  const want = widths.map((w, i) => (i === n - 1 ? w : w + gap));
  const whole = new Set([active, n - 1]);
  const rest = want.map((w, i) => ({ w, i })).filter((x) => !whole.has(x.i));
  let left = room - [...whole].reduce((a, i) => a + want[i], 0);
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
  return want.map((w, i) => (whole.has(i) ? w : Math.min(w, cap)));
}

// Spread: the documents lie in one row like a fanned stack, newest on the left, each later one on
// top of the one before. Choosing one (click, or arrow keys) opens it out to its full width and
// its details are set large underneath. The stack only tightens as it grows.
export function C5(props: CertProps) {
  const { dict, lang } = props;
  const t = certStrings[lang];
  const { list, files } = useCerts(props);
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const row = useRef<HTMLDivElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const [m, setM] = useState<Measure | null>(null);

  const measure = useCallback(() => {
    const el = row.current;
    if (!el) return;
    const widths = Array.from(el.querySelectorAll<HTMLElement>(".ce5-lift")).map((c) => c.offsetWidth);
    setM({ widths, room: el.clientWidth, gap: parseFloat(getComputedStyle(el).fontSize) * 0.75 });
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
  }, [measure, list.length]);

  const pick = (i: number, focus = false) => {
    const n = Math.max(0, Math.min(list.length - 1, i));
    setActive(n);
    const b = tabs.current[n];
    if (focus) b?.focus({ preventScroll: true });
    requestAnimationFrame(() => b?.scrollIntoView({ block: "nearest", inline: "nearest", behavior: reduce ? "auto" : "smooth" }));
  };

  const onKey = (ev: KeyboardEvent) => {
    const map: Record<string, number> = { ArrowRight: active + 1, ArrowDown: active + 1, ArrowLeft: active - 1, ArrowUp: active - 1, Home: 0, End: list.length - 1 };
    if (ev.key in map) {
      ev.preventDefault();
      pick(map[ev.key], true);
    }
  };

  const slots = m && m.widths.length === list.length ? slotsFor(m, active) : null;
  // A wide document under a narrow one would show past it on the right: trim what sticks out
  // beyond the furthest right edge of the documents lying on top of it.
  const trims: number[] = [];
  if (slots && m) {
    let x = 0;
    const right = slots.map((sl, i) => {
      const r = x + m.widths[i];
      x += sl;
      return r;
    });
    let furthest = -Infinity;
    for (let i = right.length - 1; i >= 0; i--) {
      trims[i] = Number.isFinite(furthest) ? Math.max(0, right[i] - furthest) : 0;
      furthest = Math.max(furthest, right[i]);
    }
  }
  const cur = list[active] ?? list[0];
  const c = cur ? files[cur.id] : undefined;

  return (
    <div className="db-edu-block">
      <CertHeading dict={dict} />
      <div className="ce5">
        <div ref={row} className={`ce5-row${slots ? " is-set" : ""}`} role="tablist" aria-label={t.pick} onKeyDown={onKey}>
          {list.map((e, i) => (
            <motion.button
              key={e.id}
              layout={reduce ? false : "position"}
              transition={{ duration: 0.5, ease: [0.2, 0.8, 0.2, 1] }}
              ref={(b: HTMLButtonElement | null) => {
                tabs.current[i] = b;
              }}
              type="button"
              role="tab"
              id={`ce5-tab-${i}`}
              aria-selected={i === active}
              aria-controls="ce5-panel"
              tabIndex={i === active ? 0 : -1}
              className={`ce5-card${i === active ? " is-on" : ""}`}
              style={{ zIndex: i + 1, width: slots?.[i] }}
              onClick={() => pick(i)}
            >
              <span className="ce5-lift" style={trims[i] ? { clipPath: `inset(-2rem ${trims[i]}px -1rem -2rem)` } : undefined}>
                <DocOrCover e={e} c={files[e.id]} />
              </span>
              <span className="db-sr">
                {e.name}, {e.when}
              </span>
            </motion.button>
          ))}
        </div>
        <div className="ce5-panel" id="ce5-panel" role="tabpanel" aria-labelledby={`ce5-tab-${active}`}>
          <AnimatePresence mode="popLayout" initial={false}>
            {cur ? (
              <motion.div
                key={cur.id}
                className="ce5-detail"
                initial={reduce ? { opacity: 0 } : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
                transition={{ duration: reduce ? 0.1 : 0.35, ease: [0.2, 0.8, 0.2, 1] }}
              >
                <p className="ce5-meta">
                  <span className="ce5-pos">
                    {active + 1}/{list.length}
                  </span>
                  {cur.when} · {cur.detail}
                </p>
                <p className="ce5-name">{cur.name}</p>
                <Links c={c} dict={dict} name={cur.name} className="ce5-links" />
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
