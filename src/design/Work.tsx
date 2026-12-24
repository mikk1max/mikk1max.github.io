"use client";

import { cubicBezier, motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useEffect, useMemo, useRef, useState } from "react";
import type { Dict } from "@/content/en";
import { flagship, projectById, type FlagshipId } from "@/content/site";
import { DeviceShowcase } from "@/components/DeviceShowcase";
import { shots } from "@/content/shots";
import { ProjectDialog } from "./ProjectDialog";
import { useMedia } from "./hooks";
import { SectionHead } from "./primitives";

const HOLD = 0.34; // share of each step during which a panel rests
const END = 0.93; // the last panel is reached at this share of the pinned scroll

export function Work({ dict }: { dict: Dict }) {
  const n = flagship.length;
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const wide = useMedia("(min-width: 900px)");
  const pinned = wide && !reduce;

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  const [inputs, outputs] = useMemo(() => {
    const step = END / (n - 1);
    const i: number[] = [];
    const o: string[] = [];
    for (let k = 0; k < n; k++) {
      const arrive = k * step;
      i.push(arrive);
      o.push(`${(-k / n) * 100}%`);
      if (k < n - 1) {
        i.push(arrive + step * HOLD);
        o.push(`${(-k / n) * 100}%`);
      }
    }
    i.push(1);
    o.push(`${(-(n - 1) / n) * 100}%`);
    return [i, o];
  }, [n]);

  const x = useTransform(scrollYProgress, inputs, outputs, { ease: cubicBezier(0.7, 0, 0.25, 1) });
  const line = useTransform(scrollYProgress, [0, END], [0, 1], { clamp: true });

  const [open, setOpen] = useState<string | null>(null);
  const opener = useRef<HTMLElement | null>(null);

  // Scroll assist: when the page comes to rest between two projects it glides on to the next one
  // in the direction of travel (or back, after a very small nudge), so it never stops half way.
  useEffect(() => {
    if (!pinned) return;
    const snaps = () => {
      const el = ref.current;
      if (!el) return [];
      const top = el.getBoundingClientRect().top + window.scrollY;
      const range = el.offsetHeight - window.innerHeight;
      return Array.from({ length: n }, (_, k) => top + (k / (n - 1)) * END * range + 2);
    };
    let timer = 0;
    let touching = false;
    let auto = false;
    let startY = window.scrollY;
    let lastY = window.scrollY;
    let dir = 0;
    let fresh = true;

    const settle = () => {
      const pts = snaps();
      const y = window.scrollY;
      if (!pts.length || y < pts[0] - 1 || y > pts[n - 1] + 1) {
        auto = false;
        fresh = true;
        return;
      }
      const nearest = pts.reduce((a, b) => (Math.abs(b - y) < Math.abs(a - y) ? b : a));
      if (Math.abs(nearest - y) <= 3) {
        auto = false;
        fresh = true;
        return;
      }
      let target = nearest;
      if (Math.abs(y - startY) > 24 && dir !== 0) {
        const ahead = dir > 0 ? pts.filter((p) => p > y - 3) : pts.filter((p) => p < y + 3);
        if (ahead.length) target = dir > 0 ? Math.min(...ahead) : Math.max(...ahead);
      }
      auto = true;
      fresh = true;
      window.scrollTo({ top: target, behavior: "smooth" });
    };
    const onScroll = () => {
      const y = window.scrollY;
      if (!auto) {
        if (fresh) {
          startY = lastY;
          fresh = false;
        }
        if (y !== lastY) dir = y > lastY ? 1 : -1;
      }
      lastY = y;
      window.clearTimeout(timer);
      timer = window.setTimeout(() => !touching && settle(), 140);
    };
    const interrupt = () => {
      auto = false;
    };
    const down = () => {
      touching = true;
      auto = false;
    };
    const up = () => {
      touching = false;
      window.clearTimeout(timer);
      timer = window.setTimeout(settle, 140);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("wheel", interrupt, { passive: true });
    window.addEventListener("keydown", interrupt);
    window.addEventListener("touchstart", down, { passive: true });
    window.addEventListener("touchend", up, { passive: true });
    window.addEventListener("touchcancel", up, { passive: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("wheel", interrupt);
      window.removeEventListener("keydown", interrupt);
      window.removeEventListener("touchstart", down);
      window.removeEventListener("touchend", up);
      window.removeEventListener("touchcancel", up);
    };
  }, [pinned, n]);

  // Keyboard users tabbing into an off-screen panel pull the page to it.
  const focusPanel = (index: number) => {
    if (!pinned || !ref.current) return;
    const top = ref.current.getBoundingClientRect().top + window.scrollY;
    const range = ref.current.offsetHeight - window.innerHeight;
    const target = top + (index / (n - 1)) * END * range + 2;
    if (Math.abs(window.scrollY - target) > 4) window.scrollTo({ top: target, behavior: "auto" });
  };

  return (
    <section id="work" className="db-section" aria-labelledby="work-title">
      <SectionHead id="work" title={dict.work.title} intro={dict.work.intro} />
      <div ref={ref} className={`db-pin${pinned ? " is-pinned" : ""}`} style={{ ["--n" as string]: n }}>
        <div className="db-pin-frame">
          <div className="db-pin-bar" aria-hidden="true">
            <span className="db-pin-line">
              <motion.i style={{ scaleX: pinned ? line : 1 }} />
            </span>
          </div>
          <motion.ul className="db-track" style={pinned ? { x } : undefined}>
            {flagship.map((id, idx) => (
              <Panel
                key={id}
                id={id}
                dict={dict}
                priority={idx === 0}
                onFocus={() => focusPanel(idx)}
                onMore={(el) => {
                  opener.current = el;
                  setOpen(id);
                }}
              />
            ))}
          </motion.ul>
        </div>
      </div>
      {open ? (
        <ProjectDialog
          id={open}
          dict={dict}
          onClose={() => {
            setOpen(null);
            opener.current?.focus();
          }}
        />
      ) : null}
    </section>
  );
}

function Panel({ id, dict, priority, onFocus, onMore }: { id: FlagshipId; dict: Dict; priority: boolean; onFocus: () => void; onMore: (el: HTMLElement) => void }) {
  const t = dict.work.items[id];
  const p = projectById(id);
  const more = shots[id].screens > 1;
  return (
    <li className="db-panel" onFocusCapture={onFocus}>
      <div className="db-panel-text">
        <h3 className="db-panel-name">{t.name}</h3>
        <p className="db-panel-kick">{t.kicker}</p>
        <p className="db-panel-body">{t.body}</p>
        <p className="db-panel-meta">
          <span>{t.role}</span>
          <span>{p.stack.join(", ")}</span>
          {p.status === "building" ? <span className="db-tag">{dict.ui.soon}</span> : null}
        </p>
        <div className="db-panel-actions">
          {p.url ? (
            <a className="db-link" href={p.url} target="_blank" rel="noopener noreferrer">
              {dict.ui.visit}
              <span className="db-sr"> ({t.name})</span>
            </a>
          ) : null}
          {more ? (
            <button type="button" className="db-panel-more" onClick={(e) => onMore(e.currentTarget)}>
              {dict.ui.viewer.open}
              <span className="db-sr"> ({t.name})</span>
            </button>
          ) : null}
        </div>
      </div>
      <div className="db-panel-view">
        <DeviceShowcase id={id} alt={t.name} labels={dict.ui.viewer} priority={priority} />
      </div>
    </li>
  );
}
