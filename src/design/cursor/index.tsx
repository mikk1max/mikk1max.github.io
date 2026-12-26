"use client";

import { useEffect, useRef } from "react";
import { langs, type Lang } from "@/content/site";
import { useOption } from "../options";
import type { Kind } from "./strings";
import { versions, type Frame } from "./versions";
import "./cursor.css";

// The custom cursor. `useOption("cursor")` picks one of five versions (0 = the normal system cursor).
// Only for a real mouse or trackpad. The system cursor is hidden by a class on <html> that exists only
// while the custom one is on screen, and the places where the system cursor matters (fields, frames,
// disabled controls, the options panel) keep it: there the custom one steps aside.

const FINE = "(hover: hover) and (pointer: fine)";
const HOT = 'a[href], button, [role="button"], [role="tab"], [role="link"], [role="radio"], summary, label[for]';
// Keep in sync with the exceptions in cursor.css.
const NATIVE =
  'input, textarea, select, iframe, [contenteditable]:not([contenteditable="false"]), :disabled, [aria-disabled="true"], [aria-busy="true"], .db-options';

function kindOf(el: Element): Kind {
  if (el.tagName === "DIALOG") return "close"; // the backdrop of an open dialog closes it
  if (el instanceof HTMLAnchorElement) {
    const href = el.getAttribute("href") ?? "";
    if (/^(mailto|tel):/i.test(href)) return "mail";
    if (href.startsWith("#")) return "anchor";
    if (el.hreflang) return "lang";
    if (/\.pdf($|[?#])/i.test(href)) return "read";
    if (el.target === "_blank" || (el.origin && el.origin !== location.origin)) return "external";
    return "page";
  }
  const c = el.classList;
  if (c.contains("sc-handle")) return "drag";
  if (c.contains("db-dlg-close")) return "close";
  if (c.contains("db-dlg-arrow")) return c.contains("is-prev") ? "prev" : "next";
  if (el.getAttribute("aria-haspopup") === "dialog" || c.contains("db-row") || c.contains("db-panel-more")) return "dialog";
  if (el.closest(".db-contact-actions")) return "copy";
  const exp = el.getAttribute("aria-expanded");
  if (exp) return exp === "true" ? "collapse" : "expand";
  if (el.hasAttribute("aria-pressed") || el.hasAttribute("aria-selected") || /^(tab|radio)$/.test(el.getAttribute("role") ?? ""))
    return "select";
  return "button";
}

function pageLang(): Lang {
  const l = document.documentElement.lang.slice(0, 2) as Lang;
  return langs.includes(l) ? l : "en";
}

export function Cursor() {
  const v = useOption("cursor");
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const make = versions[v - 1];
    const root = ref.current;
    if (!make || !root) return;
    const html = document.documentElement;
    const fine = matchMedia(FINE);
    const calm = matchMedia("(prefers-reduced-motion: reduce)");
    let stop: (() => void) | null = null;

    const start = () => {
      let driver = make(root);
      const raise = () => {
        // Back to the top of the top layer, above a dialog opened with showModal().
        try {
          if (root.matches(":popover-open")) root.hidePopover();
          root.showPopover();
        } catch {}
      };
      raise();

      const f: Frame = { x: 0, y: 0, el: null, rect: null, kind: null, down: false, reduce: calm.matches, dt: 0, lang: pageLang(), w: innerWidth, h: innerHeight };
      let seen = false; // no cursor until the first real mouse move: no flash at 0,0
      let inside = false;
      let native = false;
      let target: Element | null = null;
      let rehit = false;
      let raf = 0;
      let then = 0;
      let alive = true;
      let drawn = false; // shown only after the first frame has put everything under the pointer

      const show = () => {
        if (!alive) return;
        const on = seen && inside;
        html.classList.toggle("cu-on", on);
        root.classList.toggle("is-shown", on && !native && drawn);
      };
      // Sections can flip the palette locally (the dark contact slab): take the colours from there.
      let tones = "";
      const tone = (t: Element) => {
        const cs = getComputedStyle(t);
        const next = ["--ink", "--bg", "--muted"].map((k) => cs.getPropertyValue(k)).join("|");
        if (next === tones) return;
        tones = next;
        const [ink, bg, muted] = next.split("|");
        root.style.setProperty("--ink", ink);
        root.style.setProperty("--bg", bg);
        root.style.setProperty("--muted", muted);
      };
      const aim = (t: Element | null, again = false) => {
        if (t === target && !again) return;
        target = t;
        native = !!t?.closest(NATIVE);
        // The light / dark comparison drags anywhere on the picture; its handle is the thing to frame.
        const compare = t?.closest(".sc.is-compare")?.querySelector(".sc-handle");
        const el = native || !t ? null : t.tagName === "DIALOG" ? t : (t.closest(HOT) ?? compare ?? null);
        f.el = el;
        f.kind = el ? kindOf(el) : null;
        if (t) tone(t);
        if (el) f.lang = pageLang();
        show();
      };
      const tick = (now: number) => {
        f.dt = then ? Math.min((now - then) / 1000, 0.05) : 1 / 60;
        then = now;
        if (rehit) {
          rehit = false;
          aim(document.elementFromPoint(f.x, f.y));
        }
        f.rect = f.el && f.el.isConnected ? f.el.getBoundingClientRect() : null;
        if (f.el && !f.el.isConnected) aim(document.elementFromPoint(f.x, f.y));
        f.w = innerWidth;
        f.h = innerHeight;
        const moving = driver.frame(f);
        if (!drawn) {
          drawn = true;
          show();
        }
        // Keep reading the hovered box while it is there (it can move or resize on its own).
        raf = moving || f.el ? requestAnimationFrame(tick) : 0;
        if (!raf) then = 0;
      };
      const wake = () => {
        if (!raf && seen) raf = requestAnimationFrame(tick);
      };

      const onMove = (e: PointerEvent) => {
        if (e.pointerType === "touch") {
          inside = false;
          show();
          return;
        }
        f.x = e.clientX;
        f.y = e.clientY;
        if (seen && !inside) {
          // Back from outside the window: start fresh where the pointer is, nothing slides in.
          driver.destroy();
          driver = make(root);
          drawn = false;
        }
        seen = true;
        inside = true;
        aim(e.target instanceof Element ? e.target : null);
        show();
        wake();
      };
      const onDown = (e: PointerEvent) => {
        if (e.button !== 0) return;
        f.down = true;
        wake();
      };
      const onUp = () => {
        f.down = false;
        // A click can change what the next one does (expand, collapse): read the element again.
        requestAnimationFrame(() => target && aim(target, true));
        wake();
      };
      const onOut = (e: MouseEvent) => {
        if (e.relatedTarget) return;
        inside = false; // left the window
        f.down = false;
        show();
      };
      const onScroll = () => {
        rehit = true;
        wake();
      };
      const onToggle = (e: Event) => {
        if (e.target !== root) raise();
      };
      const onCalm = () => {
        f.reduce = calm.matches;
        root.classList.toggle("is-calm", f.reduce);
      };
      onCalm();
      // Dialogs opened with showModal() (and other popovers) land above the cursor: lift it again.
      const mo = new MutationObserver((list) => {
        if (list.some((m) => m.target !== root && (m.target as Element).hasAttribute?.("open"))) raise();
      });
      mo.observe(document.body, { subtree: true, attributes: true, attributeFilter: ["open"] });

      addEventListener("pointermove", onMove, { capture: true, passive: true });
      addEventListener("pointerdown", onDown, { capture: true, passive: true });
      addEventListener("pointerup", onUp, { capture: true, passive: true });
      addEventListener("blur", onUp);
      addEventListener("scroll", onScroll, { capture: true, passive: true });
      addEventListener("resize", onScroll, { passive: true });
      document.addEventListener("mouseout", onOut);
      document.addEventListener("toggle", onToggle, true);
      calm.addEventListener("change", onCalm);

      return () => {
        alive = false;
        cancelAnimationFrame(raf);
        mo.disconnect();
        removeEventListener("pointermove", onMove, { capture: true });
        removeEventListener("pointerdown", onDown, { capture: true });
        removeEventListener("pointerup", onUp, { capture: true });
        removeEventListener("blur", onUp);
        removeEventListener("scroll", onScroll, { capture: true });
        removeEventListener("resize", onScroll);
        document.removeEventListener("mouseout", onOut);
        document.removeEventListener("toggle", onToggle, true);
        calm.removeEventListener("change", onCalm);
        driver.destroy();
        html.classList.remove("cu-on");
        root.classList.remove("is-shown", "is-hot", "is-down", "is-calm");
        ["--ink", "--bg", "--muted"].forEach((k) => root.style.removeProperty(k));
        try {
          root.hidePopover();
        } catch {}
      };
    };

    const sync = () => {
      stop?.();
      stop = fine.matches ? start() : null;
    };
    sync();
    fine.addEventListener("change", sync);
    return () => {
      fine.removeEventListener("change", sync);
      stop?.();
      html.classList.remove("cu-on");
    };
  }, [v]);

  if (!v) return null;
  return <div ref={ref} className="cu" data-v={v} popover="manual" aria-hidden="true" />;
}
