"use client";

import { animate, motion, useMotionValue, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { Dict } from "@/content/en";
import { flagship, projectById, type FlagshipId } from "@/content/site";
import { DeviceShowcase } from "@/components/DeviceShowcase";
import Image from "next/image";
import { shotSrc, shots } from "@/content/shots";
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

type Open = (id: string, el: HTMLElement) => void;

// Body, facts and actions of one project: shared by several of the layouts below.
function Facts({ id, dict, onOpen }: { id: FlagshipId; dict: Dict; onOpen: Open }) {
  const t = dict.work.items[id];
  const p = projectById(id);
  const more = shots[id].screens > 1;
  return (
    <>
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
    </>
  );
}

function Thumb({ id, alt, sizes }: { id: FlagshipId; alt: string; sizes: string }) {
  const [w, h] = shots[id].size.desktop ?? [1440, 900];
  return <Image src={shotSrc(id, "desktop", "light")} alt={alt} width={w} height={h} sizes={sizes} />;
}

function useStep(n: number) {
  const [i, setI] = useState(0);
  const go = (d: number) => setI((x) => (x + d + n) % n);
  return [i, setI, go] as const;
}

// Filmstrip: one large view, a strip of thumbnails to choose from.
function WorkFilm({ dict, onOpen }: { dict: Dict; onOpen: Open }) {
  const [i, setI] = useStep(flagship.length);
  const id = flagship[i];
  const t = dict.work.items[id];
  return (
    <div className="db-film">
      <motion.div key={id} className="db-film-main" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }}>
        <DeviceShowcase id={id} alt={t.name} labels={dict.ui.viewer} priority />
      </motion.div>
      <div className="db-film-text">
        <div>
          <h3 className="db-panel-name">{t.name}</h3>
          <p className="db-panel-kick">{t.kicker}</p>
        </div>
        <div className="db-film-facts">
          <Facts id={id} dict={dict} onOpen={onOpen} />
        </div>
      </div>
      <ul className="db-film-strip">
        {flagship.map((f, k) => (
          <li key={f}>
            <button type="button" aria-pressed={k === i} onClick={() => setI(k)} className={k === i ? "is-on" : ""}>
              <Thumb id={f} alt="" sizes="12rem" />
              <span>{dict.work.items[f].name}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

// Accordion: one row open at a time, the view unfolds in place.
function WorkAccordion({ dict, onOpen }: { dict: Dict; onOpen: Open }) {
  const [open, setOpen] = useState<FlagshipId | null>(flagship[0]);
  return (
    <ul className="db-acc">
      {flagship.map((id) => {
        const t = dict.work.items[id];
        const on = open === id;
        return (
          <li key={id} className={on ? "is-on" : ""}>
            <h3>
              <button type="button" aria-expanded={on} aria-controls={`acc-${id}`} onClick={() => setOpen(on ? null : id)}>
                <span className="db-acc-name">{t.name}</span>
                <span className="db-acc-kick">{t.kicker}</span>
                <span className="db-acc-sign" aria-hidden="true">
                  {on ? "−" : "+"}
                </span>
              </button>
            </h3>
            <div className="db-acc-body" id={`acc-${id}`} role="region" aria-label={t.name}>
              <div>
                {on ? (
                  <div className="db-acc-in">
                    <DeviceShowcase id={id} alt={t.name} labels={dict.ui.viewer} priority />
                    <div className="db-acc-facts">
                      <Facts id={id} dict={dict} onOpen={onOpen} />
                    </div>
                  </div>
                ) : null}
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

// Index: a typographic list; hovering a name shows a floating preview, a click opens the viewer.
function WorkIndex({ dict, onOpen }: { dict: Dict; onOpen: Open }) {
  const [hover, setHover] = useState<FlagshipId | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  return (
    <div
      className="db-idx"
      onMouseMove={(e) => {
        x.set(e.clientX + 24);
        y.set(e.clientY - 120);
      }}
      onMouseLeave={() => setHover(null)}
    >
      <ul>
        {flagship.map((id) => {
          const t = dict.work.items[id];
          return (
            <li key={id}>
              <button type="button" onMouseEnter={() => setHover(id)} onFocus={() => setHover(id)} onBlur={() => setHover(null)} onClick={(e) => onOpen(id, e.currentTarget)}>
                <span className="db-idx-name">{t.name}</span>
                <span className="db-idx-kick">{t.kicker}</span>
                <span className="db-idx-thumb">
                  <Thumb id={id} alt="" sizes="10rem" />
                </span>
              </button>
            </li>
          );
        })}
      </ul>
      {hover ? (
        <motion.div className="db-idx-float" style={{ x, y }} aria-hidden="true" initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }}>
          <Thumb id={hover} alt="" sizes="28rem" />
        </motion.div>
      ) : null}
    </div>
  );
}

// Grid: every project is a card with its home page; a click opens the viewer.
function WorkGrid({ dict, onOpen }: { dict: Dict; onOpen: Open }) {
  return (
    <ul className="db-grid">
      {flagship.map((id, k) => {
        const t = dict.work.items[id];
        return (
          <li key={id} className={k === 0 ? "is-wide" : ""}>
            <button type="button" onClick={(e) => onOpen(id, e.currentTarget)}>
              <span className="db-grid-img">
                <Thumb id={id} alt="" sizes="(min-width: 900px) 40rem, 90vw" />
              </span>
              <span className="db-grid-name">{t.name}</span>
              <span className="db-grid-kick">{t.kicker}</span>
              <span className="db-grid-stack">{projectById(id).stack.slice(0, 4).join(", ")}</span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}

// Sticky cards: native scrolling; each project settles and the next one slides over it.
function WorkCards({ dict, onOpen }: { dict: Dict; onOpen: Open }) {
  return (
    <ul className="db-cards">
      {flagship.map((id, k) => {
        const t = dict.work.items[id];
        return (
          <li key={id} style={{ ["--k" as string]: k }}>
            <div className="db-card">
              <div className="db-card-text">
                <h3 className="db-panel-name">{t.name}</h3>
                <p className="db-panel-kick">{t.kicker}</p>
                <Facts id={id} dict={dict} onOpen={onOpen} />
              </div>
              <div className="db-panel-view">
                <DeviceShowcase id={id} alt={t.name} labels={dict.ui.viewer} priority={k === 0} />
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

// Slides: one project per slide, giant name, arrows and keys.
function WorkSlides({ dict, onOpen }: { dict: Dict; onOpen: Open }) {
  const [i, , go] = useStep(flagship.length);
  const id = flagship[i];
  const t = dict.work.items[id];
  return (
    <div
      className="db-slides"
      tabIndex={0}
      aria-roledescription="carousel"
      aria-label={dict.work.title}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(1);
        if (e.key === "ArrowLeft") go(-1);
      }}
    >
      <div className="db-slides-top">
        <motion.h3 key={id} className="db-slides-name" initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.5, ease: [0.2, 0.8, 0.2, 1] }}>
          {t.name}
        </motion.h3>
        <p className="db-slides-count" aria-live="polite">
          {i + 1} / {flagship.length}
        </p>
      </div>
      <div className="db-slides-stage">
        <button type="button" className="db-slides-arrow" onClick={() => go(-1)} aria-label={dict.ui.viewer.prev}>
          ←
        </button>
        <motion.div key={id} className="db-slides-view" initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, ease: [0.2, 0.8, 0.2, 1] }}>
          <DeviceShowcase id={id} alt={t.name} labels={dict.ui.viewer} priority />
        </motion.div>
        <button type="button" className="db-slides-arrow" onClick={() => go(1)} aria-label={dict.ui.viewer.next}>
          →
        </button>
      </div>
      <div className="db-slides-text">
        <p className="db-panel-kick">{t.kicker}</p>
        <Facts id={id} dict={dict} onOpen={onOpen} />
      </div>
    </div>
  );
}

// Split: the text stays on the left and follows the project that is in view on the right.
function WorkSplit({ dict, onOpen }: { dict: Dict; onOpen: Open }) {
  const [active, setActive] = useState<FlagshipId>(flagship[0]);
  const refs = useRef<Record<string, HTMLLIElement | null>>({});
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => {
        for (const e of es) if (e.isIntersecting) setActive(e.target.getAttribute("data-id") as FlagshipId);
      },
      { rootMargin: "-40% 0px -40% 0px" },
    );
    Object.values(refs.current).forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);
  const t = dict.work.items[active];
  return (
    <div className="db-split">
      <div className="db-split-side">
        <div className="db-split-sticky">
          <motion.div key={active} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
            <h3 className="db-panel-name">{t.name}</h3>
            <p className="db-panel-kick">{t.kicker}</p>
            <Facts id={active} dict={dict} onOpen={onOpen} />
          </motion.div>
          <ol className="db-split-dots" aria-hidden="true">
            {flagship.map((f) => (
              <li key={f} className={f === active ? "is-on" : ""} />
            ))}
          </ol>
        </div>
      </div>
      <ul className="db-split-views">
        {flagship.map((f, k) => (
          <li key={f} data-id={f} ref={(el) => void (refs.current[f] = el)}>
            <DeviceShowcase id={f} alt={dict.work.items[f].name} labels={dict.ui.viewer} priority={k === 0} />
          </li>
        ))}
      </ul>
    </div>
  );
}

// TEMPORARY: layouts of the same section to compare. The choice lives in the address (?work=).
const VARIANTS = [
  { id: "pinned", label: "Pinned", hint: "scroll moves the gallery" },
  { id: "stage", label: "Stage", hint: "a list, one big view" },
  { id: "stack", label: "Stack", hint: "all projects one under another" },
  { id: "rail", label: "Rail", hint: "swipe sideways" },
  { id: "film", label: "Filmstrip", hint: "one big view, thumbnails below" },
  { id: "accordion", label: "Accordion", hint: "rows that unfold" },
  { id: "index", label: "Index", hint: "names with a floating preview" },
  { id: "grid", label: "Grid", hint: "cards with home pages" },
  { id: "cards", label: "Cards", hint: "cards slide over each other" },
  { id: "slides", label: "Slides", hint: "one project per slide" },
  { id: "split", label: "Split", hint: "text stays, views scroll" },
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
      {variant === "film" ? <WorkFilm dict={dict} onOpen={onOpen} /> : null}
      {variant === "accordion" ? <WorkAccordion dict={dict} onOpen={onOpen} /> : null}
      {variant === "index" ? <WorkIndex dict={dict} onOpen={onOpen} /> : null}
      {variant === "grid" ? <WorkGrid dict={dict} onOpen={onOpen} /> : null}
      {variant === "cards" ? <WorkCards dict={dict} onOpen={onOpen} /> : null}
      {variant === "slides" ? <WorkSlides dict={dict} onOpen={onOpen} /> : null}
      {variant === "split" ? <WorkSplit dict={dict} onOpen={onOpen} /> : null}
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
