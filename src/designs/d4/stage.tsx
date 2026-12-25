"use client";

import { animate, motion, useMotionValue, useMotionValueEvent, useTransform, type MotionValue } from "motion/react";
import { useCallback, useEffect, useImperativeHandle, useMemo, useRef, useState, type ReactNode } from "react";
import type { Dict } from "@/content/en";
import { BoardCtx, STORE_KEY, type BoardCtxValue, type Offset } from "./board";
import type { D4Strings } from "./strings";
import { ProjectSheet } from "./table";

export type ZoneInfo = { id: string; label: string; key?: string };
export type StageApi = { flyToZone: (id: string) => void; overview: () => void; reset: () => void };
type Cam = { x: number; y: number; s: number };
type Rect = { id: string; x: number; y: number; w: number; h: number };

const TOP = 76; // the floating header
const PAD = 40;
const MAX_S = 1.6;
const READ_S = 0.78; // a zone is never shown smaller than this when you jump to it

const loadOffsets = (): Record<string, Offset> => {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    const v = raw ? JSON.parse(raw) : {};
    return v && typeof v === "object" ? v : {};
  } catch {
    return {};
  }
};

const isTyping = (el: EventTarget | null) =>
  el instanceof HTMLElement && !!el.closest('input, textarea, select, [contenteditable="true"], [role="slider"], [role="radio"], [role="tab"], [role="menu"], [role="menuitem"]');

export function Stage({
  zones,
  s,
  dict,
  reduce,
  apiRef,
  children,
}: {
  zones: ZoneInfo[];
  s: D4Strings;
  dict: Dict;
  reduce: boolean;
  apiRef: React.RefObject<StageApi | null>;
  children: ReactNode;
}) {
  const stage = useRef<HTMLElement>(null);
  const world = useRef<HTMLDivElement>(null);
  const cx = useMotionValue(0);
  const cy = useMotionValue(0);
  const cs = useMotionValue(1);
  const run = useRef<{ stop: () => void } | null>(null);
  const [rects, setRects] = useState<Rect[]>([]);
  const [size, setSize] = useState({ w: 4000, h: 3000 });
  const [view, setView] = useState({ w: 1440, h: 900 });
  const [moving, setMoving] = useState(false);
  const idle = useRef<number | undefined>(undefined);
  const offsets = useRef<Record<string, Offset>>(loadOffsets());
  const [resetNonce, setResetNonce] = useState(0);
  const zTop = useRef(10);
  const pointerBusyRef = useRef(false);
  const pointerRecent = useRef(false);
  const [open, setOpen] = useState<{ id: string; opener: HTMLElement; back: Cam; at: { x: number; y: number } } | null>(null);
  const [help, setHelp] = useState(false);
  const placed = useRef(false);

  /* ---------------------------------------------------------------- camera math */

  const vp = useCallback(() => {
    const r = stage.current?.getBoundingClientRect();
    return { w: r?.width ?? 1440, h: r?.height ?? 900 };
  }, []);

  const minScale = useCallback(() => {
    const v = vp();
    return Math.max(0.08, Math.min(0.5, Math.min(v.w / size.w, (v.h - TOP) / size.h) * 0.85));
  }, [size, vp]);

  const clampCam = useCallback(
    (c: Cam): Cam => {
      const v = vp();
      const sc = Math.max(minScale(), Math.min(MAX_S, c.s));
      const W = size.w * sc;
      const H = size.h * sc;
      const xa = v.w * 0.65 - W;
      const xb = v.w * 0.35;
      const ya = v.h * 0.65 - H;
      const yb = v.h * 0.35 + TOP;
      return {
        x: Math.max(Math.min(xa, xb), Math.min(Math.max(xa, xb), c.x)),
        y: Math.max(Math.min(ya, yb), Math.min(Math.max(ya, yb), c.y)),
        s: sc,
      };
    },
    [minScale, size, vp],
  );

  const setCam = useCallback(
    (c: Cam) => {
      const k = clampCam(c);
      cx.set(k.x);
      cy.set(k.y);
      cs.set(k.s);
    },
    [clampCam, cx, cy, cs],
  );

  const cam = useCallback((): Cam => ({ x: cx.get(), y: cy.get(), s: cs.get() }), [cx, cy, cs]);

  // A flight: the camera eases between two framings and, for long trips, rises (zooms out) on the
  // way, so you can see where you are going. The centre is interpolated in board space.
  const flyTo = useCallback(
    (target: Cam, quick = false) => {
      run.current?.stop();
      const t = clampCam(target);
      if (reduce) {
        setCam(t);
        return;
      }
      const v = vp();
      const f = cam();
      const c0 = { x: (v.w / 2 - f.x) / f.s, y: (v.h / 2 - f.y) / f.s };
      const c1 = { x: (v.w / 2 - t.x) / t.s, y: (v.h / 2 - t.y) / t.s };
      const travel = (Math.hypot(c1.x - c0.x, c1.y - c0.y) * Math.min(f.s, t.s)) / v.w;
      const dip = quick ? 1 : 1 / (1 + Math.max(0, travel - 0.4) * 0.5);
      const duration = quick ? 0.38 : Math.min(1.3, 0.6 + Math.log2(1 + travel) * 0.3);
      const l0 = Math.log(f.s);
      const l1 = Math.log(t.s);
      const ld = Math.log(dip);
      run.current = animate(0, 1, {
        duration,
        ease: [0.55, 0, 0.2, 1],
        onUpdate: (p) => {
          const sc = Math.exp(l0 + (l1 - l0) * p + ld * 4 * p * (1 - p));
          const wx = c0.x + (c1.x - c0.x) * p;
          const wy = c0.y + (c1.y - c0.y) * p;
          cx.set(v.w / 2 - wx * sc);
          cy.set(v.h / 2 - wy * sc);
          cs.set(sc);
        },
      });
    },
    [cam, clampCam, cx, cy, cs, reduce, setCam, vp],
  );

  // Framing for a board rectangle: fit it if it fits at a readable scale, otherwise show its top-left.
  const frame = useCallback(
    (r: { x: number; y: number; w: number; h: number }, maxS = 1): Cam => {
      const v = vp();
      const aw = v.w - PAD * 2;
      const ah = v.h - TOP - PAD * 1.5;
      const fit = Math.min(aw / r.w, ah / r.h);
      const sc = Math.min(maxS, Math.max(READ_S, fit));
      const x = r.w * sc <= aw ? (v.w - r.w * sc) / 2 - r.x * sc : PAD - r.x * sc;
      const y = r.h * sc <= ah ? TOP + PAD * 0.5 + (ah - r.h * sc) / 2 - r.y * sc : TOP + PAD * 0.5 - r.y * sc;
      return { x, y, s: sc };
    },
    [vp],
  );

  const zoomAt = useCallback(
    (px: number, py: number, factor: number, animated: boolean) => {
      const c = cam();
      const s1 = Math.max(minScale(), Math.min(MAX_S, c.s * factor));
      const wx = (px - c.x) / c.s;
      const wy = (py - c.y) / c.s;
      const next = { x: px - wx * s1, y: py - wy * s1, s: s1 };
      if (animated) flyTo(next, true);
      else {
        run.current?.stop();
        setCam(next);
      }
    },
    [cam, flyTo, minScale, setCam],
  );

  const pan = useCallback(
    (dx: number, dy: number, animated: boolean) => {
      const c = cam();
      const next = { x: c.x + dx, y: c.y + dy, s: c.s };
      if (animated) flyTo(next, true);
      else {
        run.current?.stop();
        setCam(next);
      }
    },
    [cam, flyTo, setCam],
  );

  const rectOf = useCallback((id: string) => rects.find((r) => r.id === id), [rects]);

  const flyToZone = useCallback(
    (id: string) => {
      const r = rectOf(id);
      if (!r) return;
      flyTo(frame(r));
      // move focus to the zone heading, so keyboard and screen reader users land there too
      const h = world.current?.querySelector<HTMLElement>(`[data-zone="${id}"] h2, [data-zone="${id}"] h1`);
      if (h) {
        pointerRecent.current = true;
        h.setAttribute("tabindex", "-1");
        h.focus({ preventScroll: true });
        window.setTimeout(() => (pointerRecent.current = false), 50);
      }
    },
    [flyTo, frame, rectOf],
  );

  const overview = useCallback(() => {
    const v = vp();
    const sc = Math.max(minScale(), Math.min((v.w - PAD * 2) / size.w, (v.h - TOP - PAD) / size.h));
    flyTo({ x: (v.w - size.w * sc) / 2, y: TOP + (v.h - TOP - size.h * sc) / 2, s: sc });
  }, [flyTo, minScale, size, vp]);

  const reset = useCallback(() => {
    offsets.current = {};
    try {
      localStorage.removeItem(STORE_KEY);
    } catch {}
    setResetNonce((n) => n + 1);
  }, []);

  useImperativeHandle(apiRef, () => ({ flyToZone, overview, reset }), [flyToZone, overview, reset]);

  /* ---------------------------------------------------------------- measuring */

  useEffect(() => {
    const w = world.current;
    const st = stage.current;
    if (!w || !st) return;
    const measure = () => {
      const list: Rect[] = [];
      w.querySelectorAll<HTMLElement>("[data-zone]").forEach((z) => {
        list.push({ id: z.dataset.zone!, x: z.offsetLeft, y: z.offsetTop, w: z.offsetWidth, h: z.offsetHeight });
      });
      setRects(list);
      setSize({ w: w.offsetWidth, h: w.offsetHeight });
      const r = st.getBoundingClientRect();
      setView({ w: r.width, h: r.height });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(w);
    ro.observe(st);
    document.fonts?.ready.then(measure).catch(() => {});
    return () => ro.disconnect();
  }, []);

  // First framing: the intro, with the work peeking in from the right.
  useEffect(() => {
    if (placed.current || !rects.length) return;
    const intro = rects.find((r) => r.id === "intro");
    if (!intro) return;
    placed.current = true;
    const v = vp();
    const sc = Math.min(1, Math.max(0.55, Math.min((v.w - PAD * 2) / (intro.w + 260), (v.h - TOP - PAD) / intro.h)));
    setCam({ x: PAD + 8 - intro.x * sc, y: TOP + PAD * 0.4 - intro.y * sc, s: sc });
  }, [rects, setCam, vp]);

  // will-change only while the camera moves, so the board is re-rasterised sharply when it stops.
  const onMove = useCallback(() => {
    setMoving(true);
    window.clearTimeout(idle.current);
    idle.current = window.setTimeout(() => setMoving(false), 160);
  }, []);
  useMotionValueEvent(cx, "change", onMove);
  useMotionValueEvent(cy, "change", onMove);
  useMotionValueEvent(cs, "change", onMove);

  /* ---------------------------------------------------------------- input */

  // wheel and trackpad: scroll pans, pinch (ctrlKey) or Ctrl/Cmd + wheel zooms around the pointer
  useEffect(() => {
    const st = stage.current;
    if (!st) return;
    const onWheel = (e: WheelEvent) => {
      if ((e.target as Element).closest(".d4-hud")) return;
      e.preventDefault();
      const k = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? 400 : 1;
      if (e.ctrlKey || e.metaKey) {
        const r = st.getBoundingClientRect();
        zoomAt(e.clientX - r.left, e.clientY - r.top, Math.exp(-e.deltaY * k * 0.0075), false);
      } else if (e.shiftKey && !e.deltaX) {
        pan(-e.deltaY * k, 0, false);
      } else {
        pan(-e.deltaX * k, -e.deltaY * k, false);
      }
    };
    st.addEventListener("wheel", onWheel, { passive: false });
    return () => st.removeEventListener("wheel", onWheel);
  }, [pan, zoomAt]);

  // dragging the background pans, with a little glide on release
  const panDrag = useRef<{ x: number; y: number; cx: number; cy: number; id: number; samples: { t: number; x: number; y: number }[] } | null>(null);
  const [grabbing, setGrabbing] = useState(false);
  const touches = useRef(new Map<number, { x: number; y: number }>());
  const pinch = useRef<{ d: number; s: number; wx: number; wy: number } | null>(null);

  // keep whatever receives keyboard focus in view
  const follow = (el: HTMLElement) => {
    const st = stage.current;
    if (!st || el.closest(".d4-table")) return;
    const sr = st.getBoundingClientRect();
    const r = el.getBoundingClientRect();
    const m = 24;
    if (r.left >= sr.left + m && r.right <= sr.right - m && r.top >= sr.top + TOP + 8 && r.bottom <= sr.bottom - m) return;
    const c = cam();
    const s1 = Math.min(1, Math.max(c.s, 0.85));
    const toWorld = (b: DOMRect) => ({ x: (b.left - sr.left - c.x) / c.s, y: (b.top - sr.top - c.y) / c.s, w: b.width / c.s, h: b.height / c.s });
    const pin = el.closest<HTMLElement>(".d4-pin");
    let t = toWorld(pin ? pin.getBoundingClientRect() : r);
    const aw = sr.width - PAD * 2;
    const ah = sr.height - TOP - PAD * 1.5;
    if (t.w * s1 > aw || t.h * s1 > ah) t = toWorld(r);
    const x = t.w * s1 <= aw ? sr.width / 2 - (t.x + t.w / 2) * s1 : PAD - t.x * s1;
    const y = t.h * s1 <= ah ? TOP + PAD * 0.5 + ah / 2 - (t.y + t.h / 2) * s1 : TOP + PAD * 0.5 - t.y * s1;
    flyTo({ x, y, s: s1 }, true);
  };

  /* ---------------------------------------------------------------- projects on the table */

  const openProject = useCallback(
    (id: string, opener: HTMLElement) => {
      const st = stage.current;
      if (!st) return;
      const c = cam();
      const sr = st.getBoundingClientRect();
      const b = (opener.closest<HTMLElement>(".d4-pin") ?? opener).getBoundingClientRect();
      const at = { x: (b.left + b.width / 2 - sr.left - c.x) / c.s, y: (b.top - sr.top - c.y) / c.s };
      setOpen({ id, opener, back: c, at });
    },
    [cam],
  );

  const closeProject = useCallback(() => {
    if (!open) return;
    flyTo(open.back);
    const el = open.opener;
    setOpen(null);
    window.setTimeout(() => {
      pointerRecent.current = true;
      el.focus({ preventScroll: true });
      window.setTimeout(() => (pointerRecent.current = false), 60);
    }, 0);
  }, [flyTo, open]);

  // keyboard: arrows and WASD pan, + and - zoom, digits jump, Home/End, Esc
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === "Escape") {
        if (help) setHelp(false);
        else if (open) closeProject();
        return;
      }
      if (open || isTyping(e.target)) return;
      if ((e.target as Element | null)?.closest?.(".d4-menu")) return;
      const step = e.shiftKey ? 480 : 200;
      const v = vp();
      const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      let used = true;
      if (k === "ArrowLeft" || k === "a") pan(step, 0, true);
      else if (k === "ArrowRight" || k === "d") pan(-step, 0, true);
      else if (k === "ArrowUp" || k === "w") pan(0, step, true);
      else if (k === "ArrowDown" || k === "s") pan(0, -step, true);
      else if (k === "+" || k === "=") zoomAt(v.w / 2, (v.h + TOP) / 2, 1.25, true);
      else if (k === "-" || k === "_") zoomAt(v.w / 2, (v.h + TOP) / 2, 0.8, true);
      else if (k === "0") overview();
      else if (/^[1-9]$/.test(k)) {
        const z = zones.find((x) => x.key === k);
        if (z) flyToZone(z.id);
      } else if (k === "Home") flyToZone("intro");
      else if (k === "End") flyToZone("contact");
      else used = false;
      if (used) e.preventDefault();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [closeProject, flyToZone, help, open, overview, pan, vp, zones, zoomAt]);

  const ctx = useMemo<BoardCtxValue>(
    () => ({
      board: true,
      reduce,
      scale: () => cs.get(),
      offsets,
      saveOffset: (id, o) => {
        offsets.current = { ...offsets.current, [id]: o };
        try {
          localStorage.setItem(STORE_KEY, JSON.stringify(offsets.current));
        } catch {}
      },
      resetNonce,
      raise: () => ++zTop.current,
      openProject,
      flyToZone,
      pointerBusyRef,
    }),
    [cs, flyToZone, openProject, reduce, resetNonce],
  );

  const bgSize = useTransform(cs, (v) => `${24 * v}px ${24 * v}px`);
  const bgPos = useTransform([cx, cy], ([x, y]) => `${x}px ${y}px`);
  const pct = useTransform(cs, (v) => `${Math.round(v * 100)}%`);

  return (
    <BoardCtx.Provider value={ctx}>
      <motion.main
        id="main"
        ref={stage}
        className={`d4-stage${grabbing ? " is-grabbing" : ""}`}
        style={{ backgroundSize: bgSize, backgroundPosition: bgPos }}
        tabIndex={-1}
        onPointerDown={(e) => {
          pointerRecent.current = true;
          window.setTimeout(() => (pointerRecent.current = false), 400);
          const t = e.target as Element;
          if (e.button !== 0 || t.closest('.d4-pin, a, button, input, select, textarea, [role="slider"], .d4-table, .d4-hud')) return;
          run.current?.stop();
          touches.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
          e.currentTarget.setPointerCapture(e.pointerId);
          if (touches.current.size === 2) {
            // two fingers: pinch to zoom around their midpoint
            const [a, b] = [...touches.current.values()];
            const sr = e.currentTarget.getBoundingClientRect();
            const c = cam();
            const mx = (a.x + b.x) / 2 - sr.left;
            const my = (a.y + b.y) / 2 - sr.top;
            pinch.current = { d: Math.hypot(a.x - b.x, a.y - b.y) || 1, s: c.s, wx: (mx - c.x) / c.s, wy: (my - c.y) / c.s };
            panDrag.current = null;
            return;
          }
          panDrag.current = { x: e.clientX, y: e.clientY, cx: cx.get(), cy: cy.get(), id: e.pointerId, samples: [] };
          setGrabbing(true);
        }}
        onPointerMove={(e) => {
          if (touches.current.has(e.pointerId)) touches.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
          const pz = pinch.current;
          if (pz && touches.current.size === 2) {
            const [a, b] = [...touches.current.values()];
            const sr = e.currentTarget.getBoundingClientRect();
            const s1 = Math.max(minScale(), Math.min(MAX_S, pz.s * (Math.hypot(a.x - b.x, a.y - b.y) / pz.d)));
            const mx = (a.x + b.x) / 2 - sr.left;
            const my = (a.y + b.y) / 2 - sr.top;
            setCam({ x: mx - pz.wx * s1, y: my - pz.wy * s1, s: s1 });
            return;
          }
          const d = panDrag.current;
          if (!d || d.id !== e.pointerId) return;
          setCam({ x: d.cx + e.clientX - d.x, y: d.cy + e.clientY - d.y, s: cs.get() });
          d.samples.push({ t: performance.now(), x: e.clientX, y: e.clientY });
          if (d.samples.length > 6) d.samples.shift();
        }}
        onPointerUp={(e) => {
          touches.current.delete(e.pointerId);
          if (pinch.current) {
            if (touches.current.size < 2) pinch.current = null;
            return;
          }
          const d = panDrag.current;
          panDrag.current = null;
          setGrabbing(false);
          if (!d || d.samples.length < 2 || reduce) return;
          const a = d.samples[0];
          const b = d.samples[d.samples.length - 1];
          if (performance.now() - b.t > 80) return;
          const dt = Math.max(16, b.t - a.t);
          const vx = (b.x - a.x) / dt;
          const vy = (b.y - a.y) / dt;
          const target = clampCam({ x: cx.get() + vx * 220, y: cy.get() + vy * 220, s: cs.get() });
          const ax = animate(cx, target.x, { duration: 0.7, ease: [0.15, 0.7, 0.3, 1] });
          const ay = animate(cy, target.y, { duration: 0.7, ease: [0.15, 0.7, 0.3, 1] });
          run.current = {
            stop: () => {
              ax.stop();
              ay.stop();
            },
          };
        }}
        onPointerCancel={(e) => {
          touches.current.delete(e.pointerId);
          pinch.current = null;
          panDrag.current = null;
          setGrabbing(false);
        }}
        onFocus={(e) => {
          if (pointerRecent.current || pointerBusyRef.current) return;
          follow(e.target as HTMLElement);
        }}
      >
        <motion.div ref={world} className={`d4-world${moving ? " is-moving" : ""}`} style={{ x: cx, y: cy, scale: cs }}>
          <div className="d4-zones" inert={open ? true : undefined}>
            {children}
          </div>
          {open ? <div className="d4-veil" aria-hidden="true" onClick={closeProject} /> : null}
          {open ? <BoardTable key={open.id} id={open.id} at={open.at} world={size} dict={dict} s={s} onClose={closeProject} onPlaced={(r) => flyTo(frame(r, 1))} /> : null}
        </motion.div>
      </motion.main>

      <div className="d4-hud" inert={open ? true : undefined} hidden={open ? true : undefined}>
        <Minimap zones={zones} rects={rects} size={size} view={view} cx={cx} cy={cy} cs={cs} s={s} onZone={flyToZone} onPoint={(wx, wy) => flyTo({ x: view.w / 2 - wx * cs.get(), y: (view.h + TOP) / 2 - wy * cs.get(), s: cs.get() }, true)} />
        <div className="d4-zoom" role="group" aria-label={s.view}>
          <button type="button" className="d4-tool" onClick={() => zoomAt(view.w / 2, (view.h + TOP) / 2, 0.8, true)} aria-label={s.zoomOut} title={s.zoomOut}>
            <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true">
              <path d="M4 10h12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </button>
          <motion.output className="d4-pct" aria-live="off">
            {pct}
          </motion.output>
          <button type="button" className="d4-tool" onClick={() => zoomAt(view.w / 2, (view.h + TOP) / 2, 1.25, true)} aria-label={s.zoomIn} title={s.zoomIn}>
            <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true">
              <path d="M4 10h12M10 4v12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </button>
          <button type="button" className="d4-tool" onClick={overview} aria-label={s.overview} title={s.overview}>
            <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true">
              <path d="M3 7.5V3h4.5M12.5 3H17v4.5M17 12.5V17h-4.5M7.5 17H3v-4.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <button type="button" className="d4-tool" onClick={reset} aria-label={s.reset} title={s.reset}>
            <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true">
              <path d="M4.5 8.5A6 6 0 1 1 4 11.5M4.5 3.8v4.7h4.7" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <button type="button" className="d4-tool" aria-expanded={help} aria-controls="d4-help" onClick={() => setHelp((h) => !h)} aria-label={s.help} title={s.help}>
            <span aria-hidden="true">?</span>
          </button>
        </div>
        {help ? (
          <div id="d4-help" className="d4-help" role="region" aria-label={s.help}>
            <p className="d4-help-title">{s.help}</p>
            <ul>
              {Object.values(s.keys).map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>
    </BoardCtx.Provider>
  );
}

/* ------------------------------------------------------------------ the detail table */

function BoardTable({
  id,
  at,
  world,
  dict,
  s,
  onClose,
  onPlaced,
}: {
  id: string;
  at: { x: number; y: number };
  world: { w: number; h: number };
  dict: Dict;
  s: D4Strings;
  onClose: () => void;
  onPlaced: (r: { x: number; y: number; w: number; h: number }) => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const W = 1360;
  const left = Math.max(60, Math.min(world.w - W - 60, at.x - W / 2));
  const top = Math.max(60, at.y - 80);
  const placedRef = useRef(onPlaced);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    placedRef.current({ x: left - 24, y: top - 24, w: el.offsetWidth + 48, h: el.offsetHeight + 48 });
    el.querySelector<HTMLElement>("h2")?.focus({ preventScroll: true });
  }, [left, top]);

  return (
    <motion.div
      ref={ref}
      className="d4-table"
      role="dialog"
      aria-modal="true"
      aria-labelledby="d4-table-title"
      style={{ left, top, width: W }}
      initial={{ opacity: 0, y: 40, rotate: -1.2, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, rotate: 0, scale: 1 }}
      transition={{ type: "spring", stiffness: 220, damping: 26 }}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          e.stopPropagation();
          onClose();
        }
        // keep Tab inside the table
        if (e.key === "Tab") {
          const f = Array.from(ref.current?.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), [tabindex="0"], [role="slider"]') ?? []);
          if (!f.length) return;
          const first = f[0];
          const last = f[f.length - 1];
          if (e.shiftKey && document.activeElement === first) {
            e.preventDefault();
            last.focus({ preventScroll: true });
          } else if (!e.shiftKey && document.activeElement === last) {
            e.preventDefault();
            first.focus({ preventScroll: true });
          }
        }
      }}
    >
      <ProjectSheet id={id} dict={dict} s={s} onClose={onClose} closeLabel={s.back} wide />
    </motion.div>
  );
}

/* ------------------------------------------------------------------ mini-map */

function Minimap({
  zones,
  rects,
  size,
  view,
  cx,
  cy,
  cs,
  s,
  onZone,
  onPoint,
}: {
  zones: ZoneInfo[];
  rects: Rect[];
  size: { w: number; h: number };
  view: { w: number; h: number };
  cx: MotionValue<number>;
  cy: MotionValue<number>;
  cs: MotionValue<number>;
  s: D4Strings;
  onZone: (id: string) => void;
  onPoint: (wx: number, wy: number) => void;
}) {
  const k = Math.min((view.w < 1200 ? 150 : 190) / size.w, 140 / size.h);
  const MW = Math.round(size.w * k);
  const MH = Math.round(size.h * k);
  const vl = useTransform([cx, cs], ([x, sc]) => (-(x as number) / (sc as number)) * k);
  const vt = useTransform([cy, cs], ([y, sc]) => (-(y as number) / (sc as number)) * k);
  const vw = useTransform(cs, (sc) => (view.w / sc) * k);
  const vh = useTransform(cs, (sc) => (view.h / sc) * k);
  return (
    <nav className="d4-map" aria-label={s.map}>
      <div
        className="d4-map-in"
        style={{ width: MW, height: MH }}
        onPointerDown={(e) => {
          if ((e.target as Element).closest("button")) return;
          const r = e.currentTarget.getBoundingClientRect();
          onPoint((e.clientX - r.left) / k, (e.clientY - r.top) / k);
        }}
      >
        {rects.map((r) => {
          const z = zones.find((x) => x.id === r.id);
          if (!z) return null;
          return (
            <button
              key={r.id}
              type="button"
              className="d4-map-zone"
              style={{ left: r.x * k, top: r.y * k, width: r.w * k, height: r.h * k }}
              onClick={() => onZone(r.id)}
              title={z.label}
            >
              <span aria-hidden="true">{z.key ?? ""}</span>
              <span className="d4-sr">
                {z.key ? `${z.key}. ` : ""}
                {z.label}
              </span>
            </button>
          );
        })}
        <motion.span className="d4-map-view" aria-hidden="true" style={{ left: vl, top: vt, width: vw, height: vh }} />
      </div>
    </nav>
  );
}
