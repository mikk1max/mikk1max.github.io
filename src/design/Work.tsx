"use client";

import { animate, motion, useMotionValue, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { Dict } from "@/content/en";
import { flagship, projectById, type FlagshipId } from "@/content/site";
import { DeviceShowcase } from "@/components/DeviceShowcase";
import { shots } from "@/content/shots";
import { ProjectDialog } from "./ProjectDialog";
import { useMedia } from "./hooks";
import { SectionHead } from "./primitives";

// The gallery is pinned while the page scrolls. The scroll position only decides WHICH project is
// shown; the slide between projects is a timed animation. So the page can never rest between two
// projects, and a trackpad, a wheel and a touch screen all behave the same.
const SLIDE = { type: "spring", stiffness: 110, damping: 22, mass: 0.9 } as const;
const HYSTERESIS = 0.035; // share of the pinned scroll a visitor must pass before the next project takes over

function WorkPinned({ dict, onOpen }: { dict: Dict; onOpen: (id: string, el: HTMLElement) => void }) {
  const n = flagship.length;
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const wide = useMedia("(min-width: 900px)");
  const pinned = wide && !reduce;
  const [index, setIndex] = useState(0);
  const indexRef = useRef(0);
  const x = useMotionValue(0);
  const line = useMotionValue((1 / n) * 1);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  useMotionValueEvent(scrollYProgress, "change", (p) => {
    if (!pinned) return;
    const cur = indexRef.current;
    // each project owns a band of the scroll; moving into a neighbour's band needs a little extra
    let next = cur;
    if (p > (cur + 1) / n + HYSTERESIS) next = Math.min(n - 1, Math.floor(p * n - HYSTERESIS));
    else if (p < cur / n - HYSTERESIS) next = Math.max(0, Math.floor(p * n + HYSTERESIS));
    if (next !== cur) {
      indexRef.current = next;
      setIndex(next);
    }
  });

  useEffect(() => {
    if (!pinned) {
      x.set(0);
      return;
    }
    const a = animate(x, -index * (100 / n), SLIDE);
    const b = animate(line, (index + 1) / n, { duration: 0.6, ease: [0.2, 0.8, 0.2, 1] });
    return () => {
      a.stop();
      b.stop();
    };
  }, [index, n, pinned, x, line]);

  // Keyboard users tabbing into an off-screen panel pull the page to that project.
  const focusPanel = (i: number) => {
    if (!pinned || !ref.current || i === indexRef.current) return;
    const top = ref.current.getBoundingClientRect().top + window.scrollY;
    const range = ref.current.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + ((i + 0.5) / n) * range, behavior: "auto" });
  };

  const xPct = useTransform(x, (v) => `${v}%`);

  return (
    <>
      <div ref={ref} className={`db-pin${pinned ? " is-pinned" : ""}`} style={{ ["--n" as string]: n }}>
        <div className="db-pin-frame">
          <div className="db-pin-bar" aria-hidden="true">
            <span className="db-pin-line">
              <motion.i style={{ scaleX: pinned ? line : 1 }} />
            </span>
          </div>
          <motion.ul className="db-track" style={pinned ? { x: xPct } : undefined}>
            {flagship.map((id, idx) => (
              <Panel
                key={id}
                id={id}
                dict={dict}
                priority={idx === 0}
                onFocus={() => focusPanel(idx)}
                onMore={(el) => onOpen(id, el)}
              />
            ))}
          </motion.ul>
        </div>
      </div>
    </>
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

function WorkStage({ dict, onOpen }: { dict: Dict; onOpen: (id: string, el: HTMLElement) => void }) {
  const [i, setI] = useState(0);
  const id = flagship[i];
  const t = dict.work.items[id];
  const p = projectById(id);
  const more = shots[id].screens > 1;
  return (
    <div className="db-stage">
      <ul className="db-stage-list" role="tablist" aria-label={dict.work.title} aria-orientation="vertical">
        {flagship.map((f, k) => (
          <li key={f} role="presentation">
            <button
              type="button"
              role="tab"
              id={`stage-tab-${f}`}
              aria-selected={k === i}
              aria-controls="stage-panel"
              tabIndex={k === i ? 0 : -1}
              className={`db-stage-tab${k === i ? " is-on" : ""}`}
              onClick={() => setI(k)}
              onKeyDown={(e) => {
                const d = e.key === "ArrowDown" ? 1 : e.key === "ArrowUp" ? -1 : 0;
                if (!d) return;
                e.preventDefault();
                const n = (k + d + flagship.length) % flagship.length;
                setI(n);
                document.getElementById(`stage-tab-${flagship[n]}`)?.focus();
              }}
            >
              <span className="db-stage-name">{dict.work.items[f].name}</span>
              <span className="db-stage-kick">{dict.work.items[f].kicker}</span>
            </button>
          </li>
        ))}
      </ul>
      <div className="db-stage-main" role="tabpanel" id="stage-panel" aria-labelledby={`stage-tab-${id}`}>
        <motion.div key={id} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, ease: [0.2, 0.8, 0.2, 1] }}>
          <DeviceShowcase id={id} alt={t.name} labels={dict.ui.viewer} priority />
          <div className="db-stage-text">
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
                <button type="button" className="db-panel-more" onClick={(e) => onOpen(id, e.currentTarget)}>
                  {dict.ui.viewer.open}
                  <span className="db-sr"> ({t.name})</span>
                </button>
              ) : null}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

function WorkStack({ dict, onOpen }: { dict: Dict; onOpen: (id: string, el: HTMLElement) => void }) {
  return (
    <ul className="db-track db-stack">
      {flagship.map((id, k) => (
        <Panel key={id} id={id} dict={dict} priority={k === 0} onFocus={() => {}} onMore={(el) => onOpen(id, el)} />
      ))}
    </ul>
  );
}

function WorkRail({ dict, onOpen }: { dict: Dict; onOpen: (id: string, el: HTMLElement) => void }) {
  const ref = useRef<HTMLUListElement>(null);
  const go = (d: number) => {
    const el = ref.current;
    if (!el) return;
    el.scrollBy({ left: d * el.clientWidth * 0.92, behavior: "smooth" });
  };
  return (
    <div className="db-car-wrap">
      <ul className="db-track db-car" ref={ref} tabIndex={0} aria-label={dict.work.title}>
        {flagship.map((id, k) => (
          <Panel key={id} id={id} dict={dict} priority={k === 0} onFocus={() => {}} onMore={(el) => onOpen(id, el)} />
        ))}
      </ul>
      <div className="db-car-ctl">
        <button type="button" onClick={() => go(-1)} aria-label={dict.ui.viewer.prev}>
          ←
        </button>
        <button type="button" onClick={() => go(1)} aria-label={dict.ui.viewer.next}>
          →
        </button>
      </div>
    </div>
  );
}

// TEMPORARY: four layouts of the same section to compare. The choice lives in the address (?work=).
const VARIANTS = [
  { id: "pinned", label: "Pinned", hint: "scroll moves the gallery" },
  { id: "stage", label: "Stage", hint: "a list, one big view" },
  { id: "stack", label: "Stack", hint: "all projects one under another" },
  { id: "rail", label: "Rail", hint: "swipe sideways" },
] as const;
type Variant = (typeof VARIANTS)[number]["id"];

const listeners = new Set<() => void>();
const readVariant = (): Variant => {
  const v = new URLSearchParams(window.location.search).get("work");
  return VARIANTS.some((x) => x.id === v) ? (v as Variant) : "pinned";
};
const subscribe = (cb: () => void) => {
  listeners.add(cb);
  window.addEventListener("popstate", cb);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("popstate", cb);
  };
};

export function Work({ dict }: { dict: Dict }) {
  const variant = useSyncExternalStore(subscribe, readVariant, () => "pinned" as Variant);
  const [open, setOpen] = useState<string | null>(null);
  const opener = useRef<HTMLElement | null>(null);
  const onOpen = (id: string, el: HTMLElement) => {
    opener.current = el;
    setOpen(id);
  };
  const pick = (v: Variant) => {
    const u = new URL(window.location.href);
    u.searchParams.set("work", v);
    window.history.replaceState(null, "", u);
    listeners.forEach((l) => l());
  };
  return (
    <section id="work" className="db-section" aria-labelledby="work-title">
      <SectionHead id="work" title={dict.work.title} intro={dict.work.intro} />
      <div className="db-variants" role="group" aria-label="Layout options (temporary)">
        <span>Compare layouts:</span>
        {VARIANTS.map((v) => (
          <button key={v.id} type="button" aria-pressed={variant === v.id} onClick={() => pick(v.id)} title={v.hint}>
            {v.label}
          </button>
        ))}
      </div>
      {variant === "pinned" ? <WorkPinned dict={dict} onOpen={onOpen} /> : null}
      {variant === "stage" ? <WorkStage dict={dict} onOpen={onOpen} /> : null}
      {variant === "stack" ? <WorkStack dict={dict} onOpen={onOpen} /> : null}
      {variant === "rail" ? <WorkRail dict={dict} onOpen={onOpen} /> : null}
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
