"use client";

import { animate, motion, useMotionValue, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { Dict } from "@/content/en";
import { flagship, projectById, type FlagshipId } from "@/content/site";
import { DeviceShowcase } from "@/components/DeviceShowcase";
import Image from "next/image";
import { shotSrc, shots, type Device } from "@/content/shots";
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

function Pic({ id, device = "desktop", screen = 1, sizes }: { id: FlagshipId; device?: Device; screen?: number; sizes: string }) {
  const [w, h] = shots[id].size[device] ?? [1440, 900];
  return <Image src={shotSrc(id, device, "light", screen)} alt="" width={w} height={h} sizes={sizes} />;
}

// Console: type to filter, arrows to move, the answer opens on the right.
function WorkConsole({ dict, onOpen }: { dict: Dict; onOpen: Open }) {
  const [q, setQ] = useState("");
  const [sel, setSel] = useState(0);
  const list = flagship.filter((f) => `${dict.work.items[f].name} ${dict.work.items[f].kicker} ${projectById(f).stack.join(" ")}`.toLowerCase().includes(q.toLowerCase()));
  const id = list[Math.min(sel, list.length - 1)];
  return (
    <div className="db-con">
      <div className="db-con-term">
        <label className="db-con-prompt">
          <span aria-hidden="true">$ open</span>
          <input
            value={q}
            placeholder="react, supabase, 2026…"
            aria-label="Filter projects"
            onChange={(e) => {
              setQ(e.target.value);
              setSel(0);
            }}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown") {
                e.preventDefault();
                setSel((x) => Math.min(list.length - 1, x + 1));
              }
              if (e.key === "ArrowUp") {
                e.preventDefault();
                setSel((x) => Math.max(0, x - 1));
              }
            }}
          />
        </label>
        <ul role="listbox" aria-label={dict.work.title}>
          {list.map((f) => (
            <li key={f} role="option" aria-selected={f === id}>
              <button type="button" className={f === id ? "is-on" : ""} onClick={() => setSel(list.indexOf(f))}>
                <span>{f === id ? ">" : " "}</span> {dict.work.items[f].name}
                <em>{projectById(f).year}</em>
              </button>
            </li>
          ))}
          {list.length === 0 ? <li className="db-con-none">no match</li> : null}
        </ul>
      </div>
      <div className="db-con-out" aria-live="polite">
        {id ? (
          <motion.div key={id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}>
            <DeviceShowcase id={id} alt={dict.work.items[id].name} labels={dict.ui.viewer} priority />
            <div className="db-stage-text">
              <p className="db-panel-kick">{dict.work.items[id].kicker}</p>
              <Facts id={id} dict={dict} onOpen={onOpen} />
            </div>
          </motion.div>
        ) : null}
      </div>
    </div>
  );
}

// Marquee: two rows of home pages drifting in opposite directions; hover pauses.
function WorkMarquee({ dict, onOpen }: { dict: Dict; onOpen: Open }) {
  const row = (rev: boolean) => (
    <div className={`db-mq-row${rev ? " is-rev" : ""}`}>
      {[0, 1].map((copy) => (
        <ul key={copy} aria-hidden={copy === 1 || undefined}>
          {(rev ? [...flagship].reverse() : flagship).map((f) => (
            <li key={f}>
              <button type="button" tabIndex={copy === 1 ? -1 : 0} onClick={(e) => onOpen(f, e.currentTarget)}>
                <Pic id={f} sizes="24rem" />
                <span>{dict.work.items[f].name}</span>
              </button>
            </li>
          ))}
        </ul>
      ))}
    </div>
  );
  return (
    <div className="db-mq">
      {row(false)}
      {row(true)}
    </div>
  );
}

// Deck: a pile of cards; the top one is read, a click sends it to the back.
function WorkDeck({ dict, onOpen }: { dict: Dict; onOpen: Open }) {
  const n = flagship.length;
  const [top, setTop] = useState(0);
  const id = flagship[top];
  const t = dict.work.items[id];
  return (
    <div className="db-deck">
      <div className="db-deck-pile">
        {flagship.map((f, k) => {
          const p = (k - top + n) % n;
          return (
            <motion.button
              key={f}
              type="button"
              className="db-deck-card"
              aria-label={dict.work.items[f].name}
              tabIndex={p === 0 ? 0 : -1}
              onClick={() => setTop((x) => (x + 1) % n)}
              animate={{ x: p * 26, y: p * -14, rotate: p === 0 ? 0 : (p % 2 ? 1 : -1) * (1 + p * 0.8), scale: 1 - p * 0.04, zIndex: n - p, opacity: p > 3 ? 0 : 1 }}
              transition={{ type: "spring", stiffness: 160, damping: 20 }}
            >
              <Pic id={f} sizes="44rem" />
            </motion.button>
          );
        })}
      </div>
      <div className="db-deck-text">
        <p className="db-slides-count">
          {top + 1} / {n}
        </p>
        <h3 className="db-panel-name">{t.name}</h3>
        <p className="db-panel-kick">{t.kicker}</p>
        <Facts id={id} dict={dict} onOpen={onOpen} />
        <button type="button" className="db-deck-next" onClick={() => setTop((x) => (x + 1) % n)}>
          {dict.ui.viewer.next} →
        </button>
      </div>
    </div>
  );
}

// Coverflow: the current project in the middle, its neighbours tilted at the sides.
function WorkCover({ dict, onOpen }: { dict: Dict; onOpen: Open }) {
  const n = flagship.length;
  const [i, setI] = useState(0);
  const id = flagship[i];
  const t = dict.work.items[id];
  return (
    <div className="db-cov">
      <div className="db-cov-stage">
        {flagship.map((f, k) => {
          let d = k - i;
          if (d > n / 2) d -= n;
          if (d < -n / 2) d += n;
          const far = Math.abs(d) > 1;
          return (
            <motion.button
              key={f}
              type="button"
              className="db-cov-item"
              aria-label={dict.work.items[f].name}
              tabIndex={d === 0 ? -1 : 0}
              onClick={() => setI(k)}
              animate={{ x: `${d * 62}%`, scale: d === 0 ? 1 : 0.72, rotateY: d * -28, opacity: far ? 0 : d === 0 ? 1 : 0.55, zIndex: 5 - Math.abs(d) }}
              transition={{ type: "spring", stiffness: 140, damping: 22 }}
              style={{ pointerEvents: far ? "none" : "auto" }}
            >
              <Pic id={f} sizes="40rem" />
            </motion.button>
          );
        })}
      </div>
      <div className="db-cov-text">
        <h3 className="db-panel-name">{t.name}</h3>
        <p className="db-panel-kick">{t.kicker}</p>
        <Facts id={id} dict={dict} onOpen={onOpen} />
      </div>
    </div>
  );
}

// Timeline: a spine with the years, projects hang off it.
function WorkTimeline({ dict, onOpen }: { dict: Dict; onOpen: Open }) {
  return (
    <ol className="db-tl">
      {flagship.map((f) => {
        const t = dict.work.items[f];
        return (
          <li key={f}>
            <p className="db-tl-year">{projectById(f).year}</p>
            <div className="db-tl-card">
              <button type="button" className="db-tl-pic" onClick={(e) => onOpen(f, e.currentTarget)} aria-label={`${t.name}: ${dict.ui.viewer.open}`}>
                <Pic id={f} sizes="(min-width: 900px) 30rem, 90vw" />
              </button>
              <div className="db-tl-text">
                <h3 className="db-panel-name">{t.name}</h3>
                <p className="db-panel-kick">{t.kicker}</p>
                <Facts id={f} dict={dict} onOpen={onOpen} />
              </div>
            </div>
          </li>
        );
      })}
    </ol>
  );
}

// Spec sheet: every project as a data sheet next to its picture.
function WorkSpec({ dict, onOpen }: { dict: Dict; onOpen: Open }) {
  return (
    <ul className="db-spec">
      {flagship.map((f) => {
        const t = dict.work.items[f];
        const p = projectById(f);
        const rows: [string, string][] = [
          ["Role", t.role],
          ["Year", p.year],
          ["Stack", p.stack.join(", ")],
          ["Status", p.status === "live" ? "Live" : dict.ui.soon],
        ];
        return (
          <li key={f}>
            <button type="button" className="db-spec-pic" onClick={(e) => onOpen(f, e.currentTarget)} aria-label={`${t.name}: ${dict.ui.viewer.open}`}>
              <Pic id={f} sizes="(min-width: 900px) 28rem, 90vw" />
            </button>
            <div className="db-spec-sheet">
              <h3 className="db-panel-name">{t.name}</h3>
              <dl>
                {rows.map(([k, v]) => (
                  <div key={k}>
                    <dt>{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>
              <p className="db-panel-body">{t.body}</p>
              {p.url ? (
                <a className="db-link" href={p.url} target="_blank" rel="noopener noreferrer">
                  {dict.ui.visit}
                  <span className="db-sr"> ({t.name})</span>
                </a>
              ) : null}
            </div>
          </li>
        );
      })}
    </ul>
  );
}

// Bento: tiles of different sizes and different devices.
function WorkBento({ dict, onOpen }: { dict: Dict; onOpen: Open }) {
  const kinds: Device[] = ["desktop", "phone", "tablet", "desktop", "phone"];
  return (
    <ul className="db-bento">
      {flagship.map((f, k) => (
        <li key={f} className={`b${k}`}>
          <button type="button" onClick={(e) => onOpen(f, e.currentTarget)}>
            <Pic id={f} device={kinds[k]} sizes="(min-width: 900px) 40rem, 90vw" />
            <span className="db-bento-cap">
              <b>{dict.work.items[f].name}</b>
              <i>{dict.work.items[f].kicker}</i>
            </span>
          </button>
        </li>
      ))}
    </ul>
  );
}

// Devices: choose a device and see every project on it.
function WorkDevices({ dict, onOpen }: { dict: Dict; onOpen: Open }) {
  const [dev, setDev] = useState<Device>("phone");
  return (
    <div className="db-dev">
      <div className="db-dev-pick" role="group" aria-label="Device">
        {(["phone", "tablet", "desktop"] as Device[]).map((d) => (
          <button key={d} type="button" aria-pressed={dev === d} onClick={() => setDev(d)}>
            {d === "phone" ? "Phone" : d === "tablet" ? "Tablet" : "Desktop"}
          </button>
        ))}
      </div>
      <ul className={`db-dev-row is-${dev}`}>
        {flagship.map((f) => (
          <li key={f}>
            <button type="button" onClick={(e) => onOpen(f, e.currentTarget)}>
              <span className="db-dev-frame">
                <Pic id={f} device={dev} sizes="(min-width: 900px) 24rem, 60vw" />
              </span>
              <span className="db-dev-name">{dict.work.items[f].name}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

// Wall: every screen of every project at once.
function WorkWall({ dict, onOpen }: { dict: Dict; onOpen: Open }) {
  return (
    <ul className="db-wall">
      {flagship.flatMap((f) =>
        Array.from({ length: Math.min(3, shots[f].screens) }, (_, k) => (
          <li key={`${f}${k}`}>
            <button type="button" onClick={(e) => onOpen(f, e.currentTarget)} aria-label={`${dict.work.items[f].name}, ${k + 1}`}>
              <Pic id={f} device="phone" screen={k + 1} sizes="12rem" />
              <span>{dict.work.items[f].name}</span>
            </button>
          </li>
        )),
      )}
    </ul>
  );
}

// Stories: auto-advancing like a story viewer; hover or focus pauses it.
function WorkStories({ dict, onOpen }: { dict: Dict; onOpen: Open }) {
  const n = flagship.length;
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();
  const hold = paused || !!reduce;
  useEffect(() => {
    if (hold) return;
    const t = window.setTimeout(() => setI((x) => (x + 1) % n), 7000);
    return () => window.clearTimeout(t);
  }, [i, hold, n]);
  const id = flagship[i];
  const t = dict.work.items[id];
  return (
    <div className="db-story" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocusCapture={() => setPaused(true)} onBlurCapture={() => setPaused(false)}>
      <ol className="db-story-bars">
        {flagship.map((f, k) => (
          <li key={f}>
            <button type="button" onClick={() => setI(k)} aria-label={dict.work.items[f].name} aria-current={k === i}>
              <i className={k < i ? "is-done" : k === i ? "is-now" : ""} style={{ animationPlayState: hold ? "paused" : "running" }} />
            </button>
          </li>
        ))}
      </ol>
      <motion.div key={id} initial={{ opacity: 0, scale: 0.985 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5 }}>
        <div className="db-story-head">
          <h3 className="db-panel-name">{t.name}</h3>
          <p className="db-panel-kick">{t.kicker}</p>
        </div>
        <DeviceShowcase id={id} alt={t.name} labels={dict.ui.viewer} priority />
        <div className="db-stage-text">
          <Facts id={id} dict={dict} onOpen={onOpen} />
        </div>
      </motion.div>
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
  { id: "console", label: "Console", hint: "type to filter, arrows to move" },
  { id: "marquee", label: "Marquee", hint: "two rows drifting" },
  { id: "deck", label: "Deck", hint: "a pile of cards" },
  { id: "cover", label: "Coverflow", hint: "tilted neighbours" },
  { id: "timeline", label: "Timeline", hint: "a spine of years" },
  { id: "spec", label: "Spec", hint: "data sheets" },
  { id: "bento", label: "Bento", hint: "tiles of mixed sizes and devices" },
  { id: "devices", label: "Devices", hint: "everything on one device" },
  { id: "wall", label: "Wall", hint: "every screen at once" },
  { id: "stories", label: "Stories", hint: "auto-advancing" },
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
      {variant === "console" ? <WorkConsole dict={dict} onOpen={onOpen} /> : null}
      {variant === "marquee" ? <WorkMarquee dict={dict} onOpen={onOpen} /> : null}
      {variant === "deck" ? <WorkDeck dict={dict} onOpen={onOpen} /> : null}
      {variant === "cover" ? <WorkCover dict={dict} onOpen={onOpen} /> : null}
      {variant === "timeline" ? <WorkTimeline dict={dict} onOpen={onOpen} /> : null}
      {variant === "spec" ? <WorkSpec dict={dict} onOpen={onOpen} /> : null}
      {variant === "bento" ? <WorkBento dict={dict} onOpen={onOpen} /> : null}
      {variant === "devices" ? <WorkDevices dict={dict} onOpen={onOpen} /> : null}
      {variant === "wall" ? <WorkWall dict={dict} onOpen={onOpen} /> : null}
      {variant === "stories" ? <WorkStories dict={dict} onOpen={onOpen} /> : null}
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
