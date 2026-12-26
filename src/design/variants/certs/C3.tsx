"use client";

import { useReducedMotion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { certStrings } from "./strings";
import { CertHeading, DocOrCover, Links, useCerts, type CertProps } from "./shared";

// Filmstrip: the documents stand in one row that runs off the right edge of the page and scrolls
// sideways (wheel, touch, keys or the two buttons). A thin bar shows how far along you are.
export function C3(props: CertProps) {
  const { dict, lang } = props;
  const t = certStrings[lang];
  const { list, files } = useCerts(props);
  const reduce = useReducedMotion();
  const rail = useRef<HTMLUListElement>(null);
  const [pos, setPos] = useState({ start: true, end: true, seen: 1, at: 0 });

  const measure = useCallback(() => {
    const el = rail.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setPos({
      start: el.scrollLeft <= 2,
      end: el.scrollLeft >= max - 2,
      seen: el.scrollWidth ? el.clientWidth / el.scrollWidth : 1,
      at: max > 0 ? el.scrollLeft / max : 0,
    });
  }, []);

  useEffect(() => {
    const el = rail.current;
    if (!el) return;
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    el.addEventListener("scroll", measure, { passive: true });
    return () => {
      ro.disconnect();
      el.removeEventListener("scroll", measure);
    };
  }, [measure, list.length]);

  const go = (dir: 1 | -1) => {
    const el = rail.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.85, behavior: reduce ? "auto" : "smooth" });
  };

  const scrolls = !(pos.start && pos.end);

  return (
    <div className="db-edu-block ce3-block">
      <div className="ce3-head">
        <CertHeading dict={dict} />
        {scrolls ? (
          <div className="ce3-nav">
            <button type="button" className="ce3-btn" onClick={() => go(-1)} disabled={pos.start} aria-label={t.back}>
              <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true">
                <path d="M12.5 4 6.5 10l6 6" fill="none" stroke="currentColor" strokeWidth="2" />
              </svg>
            </button>
            <button type="button" className="ce3-btn" onClick={() => go(1)} disabled={pos.end} aria-label={t.forward}>
              <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true">
                <path d="M7.5 4l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" />
              </svg>
            </button>
          </div>
        ) : null}
      </div>
      <ul ref={rail} className="ce3" tabIndex={scrolls ? 0 : undefined} aria-label={t.strip}>
        {list.map((e) => {
          const c = files[e.id];
          return (
            <li key={e.id} className="ce3-item">
              <span className="ce3-frame">
                <DocOrCover e={e} c={c} />
              </span>
              <span className="ce3-when">{e.when}</span>
              <span className="ce3-name">{e.name}</span>
              <span className="ce3-who">{e.detail}</span>
              <Links c={c} dict={dict} name={e.name} className="ce3-links" />
            </li>
          );
        })}
      </ul>
      {scrolls ? (
        <span className="ce3-track" aria-hidden="true">
          <span
            className="ce3-thumb"
            style={{ width: `${Math.max(pos.seen, 0.08) * 100}%`, transform: `translateX(${(pos.at * (1 - Math.max(pos.seen, 0.08)) * 100) / Math.max(pos.seen, 0.08)}%)` }}
          />
        </span>
      ) : null}
    </div>
  );
}
