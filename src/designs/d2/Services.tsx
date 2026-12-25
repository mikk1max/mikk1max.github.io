"use client";

import Image from "next/image";
import { animate, AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { shots, shotSrc, type Device, type Theme } from "@/content/shots";
import { Phone } from "./Devices";
import { Icon, SectionHead, Tile, useD2 } from "./ui";

// Mobile apps: a phone you can tap through, in both of the app's themes.
function PhoneDemo() {
  const { dict, s } = useD2();
  const reduce = useReducedMotion();
  const id = "hourflow";
  const total = shots[id].screens;
  const [screen, setScreen] = useState(1);
  const [theme, setTheme] = useState<Theme>("light");
  const v = dict.ui.viewer;
  const next = () => setScreen((n) => (n % total) + 1);
  return (
    <div className="d2-demo-phone">
      <button
        type="button"
        className="d2-demo-phone-hit"
        onClick={next}
        aria-label={`${v.next}: ${v.screens.replace("{n}", String((screen % total) + 1)).replace("{total}", String(total))}`}
        title={s.tapNext}
      >
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={`${screen}-${theme}`}
            className="d2-demo-phone-screen"
            initial={reduce ? false : { opacity: 0, x: 28, scale: 0.98 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={reduce ? undefined : { opacity: 0, x: -28, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 320, damping: 32 }}
          >
            <Phone
              id={id}
              theme={theme}
              screen={screen}
              alt={`${dict.projects.items.hourflow.name}, ${v.screens.replace("{n}", String(screen)).replace("{total}", String(total))}`}
              sizes="(max-width: 720px) 60vw, 18vw"
            />
          </motion.span>
        </AnimatePresence>
      </button>
      <div className="d2-demo-phone-ctrl">
        <div className="d2-dots" aria-hidden="true">
          {Array.from({ length: total }, (_, k) => (
            <i key={k} className={k + 1 === screen ? "is-on" : ""} />
          ))}
        </div>
        <div className="d2-seg is-small" role="radiogroup" aria-label={v.compare}>
          {(["light", "dark"] as const).map((th) => (
            <button key={th} type="button" role="radio" aria-checked={theme === th} onClick={() => setTheme(th)}>
              {theme === th ? <motion.span layoutId="d2-phone-theme" className="d2-seg-pill" transition={{ type: "spring", stiffness: 400, damping: 34 }} /> : null}
              <span className="d2-seg-label">{v[th]}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

// Websites: a frame that really changes width. Past each breakpoint the real screenshot of the
// site at that size takes over.
function WidthDemo() {
  const { s } = useD2();
  const reduce = useReducedMotion();
  const id = "bilozerka";
  const box = useRef<HTMLDivElement>(null);
  const seen = useInView(box, { once: true, margin: "0px 0px -20% 0px" });
  const [pct, setPct] = useState(100);
  const touched = useRef(false);
  const drag = useRef(false);
  const min = 26;
  const px = Math.round(360 + ((pct - min) / (100 - min)) * (1440 - 360));
  const device: Device = px >= 1100 ? "desktop" : px >= 680 ? "tablet" : "phone";

  useEffect(() => {
    if (!seen || reduce) return;
    const a = animate(100, 34, {
      duration: 2.2,
      delay: 0.4,
      ease: [0.65, 0, 0.35, 1],
      onUpdate: (v) => !touched.current && setPct(v),
      onComplete: () => {
        if (touched.current) return;
        animate(34, 100, { duration: 1.8, delay: 0.5, ease: [0.65, 0, 0.35, 1], onUpdate: (v) => !touched.current && setPct(v) });
      },
    });
    return () => a.stop();
  }, [seen, reduce]);

  const fromPointer = (e: React.PointerEvent) => {
    const r = box.current?.getBoundingClientRect();
    if (!r) return;
    const v = ((e.clientX - r.left) / r.width) * 100;
    setPct(Math.min(100, Math.max(min, v)));
  };

  return (
    <div className="d2-demo-width">
      <div className="d2-width-box" ref={box}>
        <div className="d2-width-frame" style={{ width: `${pct}%` }}>
          <AnimatePresence initial={false}>
            <motion.span key={device} className="d2-width-shot" initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
              <Image src={shotSrc(id, device, "light", 1)} alt="" fill sizes="(max-width: 720px) 90vw, 50vw" draggable={false} />
            </motion.span>
          </AnimatePresence>
          <span
            className="d2-width-grip"
            aria-hidden="true"
            onPointerDown={(e) => {
              touched.current = true;
              drag.current = true;
              e.currentTarget.setPointerCapture(e.pointerId);
            }}
            onPointerMove={(e) => drag.current && fromPointer(e)}
            onPointerUp={() => (drag.current = false)}
            onPointerCancel={() => (drag.current = false)}
          />
        </div>
      </div>
      <label className="d2-width-ctrl">
        <span className="d2-width-read">
          <span>{s.width}</span>
          <strong>{px} px</strong>
        </span>
        <input
          type="range"
          min={min}
          max={100}
          step={0.5}
          value={pct}
          aria-valuetext={`${px} px`}
          onChange={(e) => {
            touched.current = true;
            setPct(Number(e.target.value));
          }}
          style={{ ["--p" as string]: `${((pct - min) / (100 - min)) * 100}%` }}
        />
      </label>
    </div>
  );
}

type Entry = { n: number; synced: boolean };

// Web apps and PWAs: what offline support means, with a network switch. Entries made offline wait
// on the device and go up once the connection is back.
function SyncDemo() {
  const { s } = useD2();
  const reduce = useReducedMotion();
  const [online, setOnline] = useState(true);
  const [list, setList] = useState<Entry[]>([
    { n: 2, synced: true },
    { n: 1, synced: true },
  ]);
  const timers = useRef<number[]>([]);
  useEffect(() => () => timers.current.forEach((t) => window.clearTimeout(t)), []);

  const later = (fn: () => void, ms: number) => timers.current.push(window.setTimeout(fn, ms));
  const syncOne = (n: number, ms: number) => later(() => setList((l) => l.map((e) => (e.n === n ? { ...e, synced: true } : e))), ms);

  const add = () => {
    const n = (list[0]?.n ?? 0) + 1;
    setList((l) => [{ n, synced: false }, ...l].slice(0, 4));
    if (online) syncOne(n, 700);
  };
  const toggle = () => {
    const next = !online;
    setOnline(next);
    if (next)
      list
        .filter((e) => !e.synced)
        .reverse()
        .forEach((e, k) => syncOne(e.n, 450 + k * 380));
  };
  const waiting = list.filter((e) => !e.synced).length;

  return (
    <div className="d2-demo-sync">
      <div className="d2-sync-bar">
        <span className={`d2-sync-net${online ? "" : " is-off"}`}>
          <Icon name={online ? "wifi" : "wifiOff"} size={16} />
          {online ? s.online : s.offline}
        </span>
        <button type="button" role="switch" aria-checked={online} aria-label={s.network} className="d2-switch" onClick={toggle}>
          <motion.i layout transition={{ type: "spring", stiffness: 500, damping: 32 }} />
        </button>
      </div>
      <ul className="d2-sync-list" aria-live="polite">
        <AnimatePresence initial={false}>
          {list.map((e) => (
            <motion.li
              key={e.n}
              layout={!reduce}
              initial={reduce ? false : { opacity: 0, y: -14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ type: "spring", stiffness: 380, damping: 32 }}
            >
              <span>
                {s.entry} {e.n}
              </span>
              <span className={`d2-sync-state${e.synced ? " is-done" : ""}`}>
                <Icon name={e.synced ? "check" : "clock"} size={15} />
                {e.synced ? s.synced : s.pending}
              </span>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
      <button type="button" className="d2-btn is-small is-quiet d2-sync-add" onClick={add}>
        <Icon name="plus" size={16} />
        {s.addEntry}
        {waiting ? <span className="d2-count">{waiting}</span> : null}
      </button>
    </div>
  );
}

type Node = { name: string; kids?: Node[] };
const tree: Node[] = [
  { name: "README.md" },
  { name: "docs", kids: [{ name: "architecture.md" }, { name: "deploy.md" }] },
  { name: "src", kids: [{ name: "app" }, { name: "components" }, { name: "lib" }] },
  { name: ".env.example" },
];

// A clean handover: a project structure that reads at a glance.
function TreeDemo() {
  const { s } = useD2();
  const reduce = useReducedMotion();
  const [open, setOpen] = useState<Record<string, boolean>>({ docs: true });
  return (
    <div className="d2-demo-tree">
      <p className="d2-tree-cap">{s.example}</p>
      <ul className="d2-tree" role="list">
        {tree.map((n) => (
          <li key={n.name}>
            {n.kids ? (
              <>
                <button type="button" aria-expanded={!!open[n.name]} onClick={() => setOpen((o) => ({ ...o, [n.name]: !o[n.name] }))}>
                  <motion.span className="d2-tree-caret" animate={{ rotate: open[n.name] ? 90 : 0 }} transition={{ type: "spring", stiffness: 400, damping: 30 }}>
                    <Icon name="right" size={14} />
                  </motion.span>
                  <Icon name="folder" size={16} />
                  {n.name}
                </button>
                <AnimatePresence initial={false}>
                  {open[n.name] ? (
                    <motion.ul
                      initial={reduce ? false : { height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={reduce ? undefined : { height: 0, opacity: 0 }}
                      transition={{ type: "spring", stiffness: 300, damping: 32 }}
                    >
                      {n.kids.map((k) => (
                        <li key={k.name}>
                          <span>
                            <Icon name={k.name.includes(".") ? "file" : "folder"} size={16} />
                            {k.name}
                          </span>
                        </li>
                      ))}
                    </motion.ul>
                  ) : null}
                </AnimatePresence>
              </>
            ) : (
              <span>
                <Icon name="file" size={16} />
                {n.name}
              </span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

const demos = [PhoneDemo, WidthDemo, SyncDemo, TreeDemo];
const spans = [
  { c: 5, t: 6, cls: "is-mobile" },
  { c: 7, t: 6, cls: "is-web" },
  { c: 4, t: 3, cls: "is-pwa" },
  { c: 3, t: 3, cls: "is-handover" },
];

export function Services() {
  const { dict } = useD2();
  const items = dict.services.items;
  return (
    <section id="services" className="d2-section" aria-labelledby="services-title">
      <SectionHead id="services" title={dict.services.title} />
      <div className="d2-board d2-services">
        {items.map((it, k) => {
          const Demo = demos[k] ?? (() => null);
          const sp = spans[k] ?? { c: 6, t: 6, cls: "" };
          return (
            <Tile key={it.name} as="article" c={sp.c} t={sp.t} i={k} className={`d2-service ${sp.cls}`} labelledBy={`svc-${k}`}>
              <div className="d2-service-text">
                <h3 id={`svc-${k}`} className="d2-h3">
                  {it.name}
                </h3>
                <p>{it.text}</p>
                <p className="d2-service-tags">{it.tags.join(", ")}</p>
              </div>
              <div className="d2-service-demo">
                <Demo />
              </div>
            </Tile>
          );
        })}
      </div>
    </section>
  );
}
