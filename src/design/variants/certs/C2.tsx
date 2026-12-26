"use client";

import { motion, useReducedMotion } from "motion/react";
import { useRef, useState } from "react";
import { certStrings } from "./strings";
import { CertHeading, DocOrCover, Links, useCerts, type CertProps } from "./shared";

const FIRST = 8;

// Contact sheet: every document on one sheet, all at the same height, caption under each.
// Past eight entries the sheet folds and a button shows the rest.
export function C2(props: CertProps) {
  const { dict, lang } = props;
  const t = certStrings[lang];
  const { list, files } = useCerts(props);
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);
  const btn = useRef<HTMLButtonElement>(null);
  const folds = list.length > FIRST;
  const shown = folds && !open ? list.slice(0, FIRST) : list;

  return (
    <div className="db-edu-block">
      <CertHeading dict={dict} />
      <ul className="ce2" id="ce2-sheet" aria-labelledby="edu-cert">
        {shown.map((e, i) => {
          const c = files[e.id];
          const late = i >= FIRST;
          return (
            <motion.li
              key={e.id}
              className="ce2-item"
              initial={late && !reduce ? { opacity: 0, y: 18 } : false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.2, 0.8, 0.2, 1], delay: late ? Math.min(i - FIRST, 10) * 0.03 : 0 }}
            >
              <span className="ce2-frame">
                <DocOrCover e={e} c={c} />
              </span>
              <span className="ce2-name">{e.name}</span>
              <span className="ce2-meta">
                {e.when} · {e.detail}
              </span>
              <Links c={c} dict={dict} name={e.name} className="ce2-links" />
            </motion.li>
          );
        })}
      </ul>
      {folds ? (
        <button
          type="button"
          className="ce-more"
          aria-expanded={open}
          aria-controls="ce2-sheet"
          ref={btn}
          onClick={() => {
            // Folding the sheet removes a lot of height: keep the button where the eye is.
            if (open) requestAnimationFrame(() => btn.current?.scrollIntoView({ block: "center", behavior: reduce ? "auto" : "smooth" }));
            setOpen(!open);
          }}
        >
          {open ? t.showFewer : t.showAll(list.length)}
          <svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true" className={open ? "is-up" : ""}>
            <path d="M2 4.5 6 8.5 10 4.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
          </svg>
        </button>
      ) : null}
    </div>
  );
}
