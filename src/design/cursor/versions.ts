import type { Lang } from "@/content/site";
import { labels, type Kind } from "./strings";

// The five cursors. Each one builds its own elements inside the cursor layer and is driven once per
// animation frame by the engine in index.tsx. Nothing here touches React state: positions are written
// straight to `transform`, and only when the value really changed.

export type Frame = {
  x: number; // pointer, in viewport pixels
  y: number;
  el: Element | null; // the interactive element under the pointer
  rect: DOMRect | null; // its box, read fresh every frame
  kind: Kind | null; // what a click on it does
  down: boolean; // the main button is pressed
  reduce: boolean; // prefers-reduced-motion: follow instantly, no growing
  dt: number; // seconds since the last frame
  lang: Lang;
  w: number; // viewport
  h: number;
};

// frame() returns true while something is still moving, so the engine can stop its loop when idle.
export type Driver = { frame(f: Frame): boolean; destroy(): void };

function make(parent: HTMLElement, cls: string, tag = "div"): HTMLElement {
  const el = document.createElement(tag);
  el.className = cls;
  parent.appendChild(el);
  return el;
}

const last = new WeakMap<HTMLElement, string>();
function put(el: HTMLElement, transform: string) {
  if (last.get(el) === transform) return;
  last.set(el, transform);
  el.style.transform = transform;
}
function flag(el: HTMLElement, cls: string, on: boolean) {
  if (el.classList.contains(cls) !== on) el.classList.toggle(cls, on);
}

// Frame-rate independent easing towards a target; `rate` is roughly "how many times per second".
function ease(cur: number, to: number, rate: number, f: Frame): number {
  if (f.reduce) return to;
  const next = cur + (to - cur) * (1 - Math.exp(-rate * f.dt));
  return Math.abs(to - next) < 0.05 ? to : next;
}

const px = (n: number) => Math.round(n * 100) / 100;

// The dialog backdrop counts as "close", but its box is the whole screen: nothing should wrap it.
const wraps = (f: Frame) => !!f.rect && f.el?.tagName !== "DIALOG";

// 1. Point and ring: a precise dot and a hairline ring that trails it. Over anything clickable the
//    ring opens up and turns accent; a press tightens it.
function ring(root: HTMLElement): Driver {
  const box = make(root, "cu-ring");
  box.innerHTML =
    '<svg viewBox="0 0 100 100" width="100" height="100"><circle cx="50" cy="50" r="49" vector-effect="non-scaling-stroke"/></svg>';
  const dot = make(root, "cu-dot");
  let rx = NaN;
  let ry = NaN;
  let s = 30;
  return {
    frame(f) {
      if (Number.isNaN(rx)) {
        rx = f.x;
        ry = f.y;
      }
      const hot = !!f.kind;
      rx = ease(rx, f.x, 16, f);
      ry = ease(ry, f.y, 16, f);
      const to = (hot ? 52 : 30) * (f.down ? 0.78 : 1);
      s = f.reduce ? (hot ? 52 : 30) : ease(s, to, 14, f);
      flag(root, "is-hot", hot);
      put(dot, `translate3d(${px(f.x - 3)}px, ${px(f.y - 3)}px, 0)`);
      put(box, `translate3d(${px(rx - 50)}px, ${px(ry - 50)}px, 0) scale(${px(s / 100)})`);
      return rx !== f.x || ry !== f.y || s !== to;
    },
    destroy() {
      box.remove();
      dot.remove();
    },
  };
}

// 2. Label: a small ink square that, over anything clickable, unfolds an accent tag saying what the
//    click does ("Open", "View", "Copy"...), in the page language.
function label(root: HTMLElement): Driver {
  const dot = make(root, "cu-sq");
  const tag = make(root, "cu-tag");
  const txt = make(tag, "cu-tag-txt", "span");
  let text = "";
  let tw = 0;
  let th = 0;
  let lx = NaN;
  let ly = NaN;
  return {
    frame(f) {
      const hot = !!f.kind;
      if (f.kind) {
        const next = labels[f.lang][f.kind] + (f.kind === "external" ? " ↗" : "");
        if (next !== text) {
          text = next;
          txt.textContent = text;
          tw = tag.offsetWidth;
          th = tag.offsetHeight;
        }
      }
      // The floating screenshot in "All projects" opens to the right of the pointer: keep the tag left.
      const left = f.x + 14 + tw > f.w - 8 || !!f.el?.closest(".db-list");
      const up = f.y + 14 + th > f.h - 8;
      const tx = left ? f.x - 14 - tw : f.x + 14;
      const ty = up ? f.y - 14 - th : f.y + 14;
      if (Number.isNaN(lx) || !hot) {
        lx = tx;
        ly = ty;
      }
      lx = ease(lx, tx, 30, f);
      ly = ease(ly, ty, 30, f);
      flag(root, "is-hot", hot);
      flag(root, "is-down", f.down);
      tag.dataset.side = `${up ? "b" : "t"}${left ? "r" : "l"}`;
      put(dot, `translate3d(${px(f.x - 4)}px, ${px(f.y - 4)}px, 0)`);
      put(tag, `translate3d(${px(lx)}px, ${px(ly)}px, 0)`);
      return lx !== tx || ly !== ty;
    },
    destroy() {
      dot.remove();
      tag.remove();
    },
  };
}

// 3. Viewfinder: four corner marks around a small square. Over anything clickable the marks leave the
//    pointer and snap to the element's own box, in accent, like a camera locking focus.
function frame(root: HTMLElement): Driver {
  const dot = make(root, "cu-pt");
  const corners = ["tl", "tr", "bl", "br"].map((c) => make(root, `cu-corner is-${c}`));
  let b = [NaN, NaN, NaN, NaN]; // left, top, right, bottom
  return {
    frame(f) {
      const snap = wraps(f);
      const r = f.rect;
      const pad = f.down ? 2 : 5;
      const idle = f.down ? 9 : 12;
      const to =
        snap && r ? [r.left - pad, r.top - pad, r.right + pad, r.bottom + pad] : [f.x - idle, f.y - idle, f.x + idle, f.y + idle];
      if (Number.isNaN(b[0])) b = to.slice();
      const rate = snap ? 20 : 26;
      b = b.map((v, i) => ease(v, to[i], rate, f));
      flag(root, "is-hot", snap);
      put(dot, `translate3d(${px(f.x - 2)}px, ${px(f.y - 2)}px, 0)`);
      const [l, t, rr, bb] = b;
      put(corners[0], `translate3d(${px(l)}px, ${px(t)}px, 0)`);
      put(corners[1], `translate3d(${px(rr - 8)}px, ${px(t)}px, 0)`);
      put(corners[2], `translate3d(${px(l)}px, ${px(bb - 8)}px, 0)`);
      put(corners[3], `translate3d(${px(rr - 8)}px, ${px(bb - 8)}px, 0)`);
      return b.some((v, i) => v !== to[i]);
    },
    destroy() {
      dot.remove();
      corners.forEach((c) => c.remove());
    },
  };
}

// 4. Negative: a small disc that turns whatever is under it into its negative (lightness inverted,
//    hues kept, so the accent stays orange). Over anything clickable it swells into a lens.
function lens(root: HTMLElement): Driver {
  const disc = make(root, "cu-lens");
  let dx = NaN;
  let dy = NaN;
  let s = 16;
  return {
    frame(f) {
      if (Number.isNaN(dx)) {
        dx = f.x;
        dy = f.y;
      }
      const hot = !!f.kind;
      const to = (hot ? 60 : 16) * (f.down ? 0.82 : 1);
      dx = ease(dx, f.x, 24, f);
      dy = ease(dy, f.y, 24, f);
      s = f.reduce ? (hot ? 60 : 16) : ease(s, to, 14, f);
      put(disc, `translate3d(${px(dx - 50)}px, ${px(dy - 50)}px, 0) scale(${px(s / 100)})`);
      return dx !== f.x || dy !== f.y || s !== to;
    },
    destroy() {
      disc.remove();
    },
  };
}

// 5. Measure: hairline guides through the pointer, like the grid behind the page, with a live x / y
//    readout. Over anything clickable the guides slide out to the element's edges and the readout
//    gives its size, the way a design tool measures a selection.
function measure(root: HTMLElement): Driver {
  const v1 = make(root, "cu-guide is-v");
  const v2 = make(root, "cu-guide is-v is-pair");
  const h1 = make(root, "cu-guide is-h");
  const h2 = make(root, "cu-guide is-h is-pair");
  const plus = make(root, "cu-plus");
  const read = make(root, "cu-read");
  let g = [NaN, NaN, NaN, NaN]; // left, right, top, bottom guide positions
  let text = "";
  let rw = 0;
  return {
    frame(f) {
      const snap = wraps(f);
      const r = f.rect;
      const to = snap && r ? [r.left, r.right - 1, r.top, r.bottom - 1] : [f.x, f.x, f.y, f.y];
      if (Number.isNaN(g[0])) g = to.slice();
      // Snapping glides; the bare crosshair stays glued to the pointer once it has caught up.
      g = g.map((v, i) => (!snap && Math.abs(v - to[i]) < 1.5 ? to[i] : ease(v, to[i], 22, f)));
      flag(root, "is-hot", snap);
      put(v1, `translate3d(${px(g[0])}px, 0, 0)`);
      put(v2, `translate3d(${px(g[1])}px, 0, 0)`);
      put(h1, `translate3d(0, ${px(g[2])}px, 0)`);
      put(h2, `translate3d(0, ${px(g[3])}px, 0)`);
      put(plus, `translate3d(${px(f.x - 6)}px, ${px(f.y - 6)}px, 0)`);
      const next = snap && r ? `${Math.round(r.width)} × ${Math.round(r.height)}` : `${Math.round(f.x)}, ${Math.round(f.y)}`;
      if (next !== text) {
        text = next;
        read.textContent = text;
        rw = read.offsetWidth;
      }
      const left = f.x + 14 + rw > f.w - 8;
      const up = f.y + 34 > f.h - 8;
      put(read, `translate3d(${px(left ? f.x - 12 - rw : f.x + 12)}px, ${px(up ? f.y - 30 : f.y + 12)}px, 0)`);
      return g.some((v, i) => v !== to[i]);
    },
    destroy() {
      [v1, v2, h1, h2, plus, read].forEach((e) => e.remove());
    },
  };
}

export const versions: ((root: HTMLElement) => Driver)[] = [ring, label, frame, lens, measure];
