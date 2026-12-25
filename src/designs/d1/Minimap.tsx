"use client";

import { useEffect, useRef, useState } from "react";
import { files, sectionLabel, useWs, type SectionId } from "./model";

type Geo = { doc: number; track: number; secs: { id: SectionId; top: number; h: number }[] };

// A scaled-down map of the page: one block per file, with the visible part framed. Click or drag to move.
// The file tree already covers keyboard and screen-reader navigation, so the map is a pointer aid only.
export function Minimap({ label }: { label: string }) {
  const { dict, s } = useWs();
  const track = useRef<HTMLDivElement>(null);
  const view = useRef<HTMLDivElement>(null);
  const [geo, setGeo] = useState<Geo | null>(null);
  const [now, setNow] = useState<SectionId>("intro");
  const drag = useRef<number | null>(null);

  useEffect(() => {
    const measure = () => {
      const t = track.current;
      if (!t) return;
      const secs = files
        .map((f) => {
          const el = document.getElementById(`d1-${f.id}`);
          if (!el) return null;
          return { id: f.id, top: el.getBoundingClientRect().top + window.scrollY, h: el.offsetHeight };
        })
        .filter(Boolean) as Geo["secs"];
      setGeo({ doc: document.documentElement.scrollHeight, track: t.clientHeight, secs });
    };
    measure();
    const ro = new ResizeObserver(measure);
    const main = document.querySelector(".d1-readme");
    if (main) ro.observe(main);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  useEffect(() => {
    if (!geo) return;
    const scale = geo.track / geo.doc;
    let raf = 0;
    const paint = () => {
      raf = 0;
      const v = view.current;
      if (v) {
        v.style.transform = `translateY(${window.scrollY * scale}px)`;
        v.style.height = `${Math.max(16, window.innerHeight * scale)}px`;
      }
      const probe = window.scrollY + window.innerHeight * 0.4;
      const hit = [...geo.secs].reverse().find((x) => x.top <= probe);
      if (hit) setNow(hit.id);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(paint);
    };
    paint();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [geo]);

  const jump = (clientY: number, center = true) => {
    const t = track.current;
    if (!t || !geo) return;
    const y = clientY - t.getBoundingClientRect().top;
    const scale = geo.track / geo.doc;
    window.scrollTo({ top: y / scale - (center ? window.innerHeight / 2 : 0), behavior: "auto" });
  };

  return (
    <div className="d1-map" aria-hidden="true" title={label}>
      <div
        ref={track}
        className="d1-map-track"
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          drag.current = e.clientY;
          jump(e.clientY);
        }}
        onPointerMove={(e) => drag.current !== null && jump(e.clientY)}
        onPointerUp={() => (drag.current = null)}
        onPointerCancel={() => (drag.current = null)}
      >
        {geo
          ? geo.secs.map((x) => (
              <span
                key={x.id}
                className={`d1-map-block${x.id === now ? " is-on" : ""}`}
                data-id={x.id}
                title={sectionLabel(x.id, dict, s)}
                style={{ top: (x.top / geo.doc) * geo.track, height: Math.max(4, (x.h / geo.doc) * geo.track - 3) }}
              />
            ))
          : null}
        <div ref={view} className="d1-map-view" />
      </div>
    </div>
  );
}
