"use client";

import { useEffect, useState } from "react";
import "./btnstyle.css";

// TEMPORARY: five global styles for how buttons react (hover, press, selected). The choice is set
// on <html data-btn>, kept in localStorage and can be forced with ?btn=3.
const NAMES = ["Sweep", "Lift", "Hollow", "Flood", "Rise"];

export function BtnStyle() {
  const [n, setN] = useState(1);
  const [open, setOpen] = useState(true);
  useEffect(() => {
    let v = 1;
    try {
      v =
        Number(
          new URLSearchParams(location.search).get("btn") ??
            localStorage.getItem("btn") ??
            1,
        ) || 1;
    } catch {}
    // Read after hydration so the first client render matches the server markup.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setN(v);
  }, []);
  useEffect(() => {
    document.documentElement.dataset.btn = String(n);
    try {
      localStorage.setItem("btn", String(n));
    } catch {}
  }, [n]);
  return (
    <aside className="bs-panel" aria-label="Button style options">
      <button
        type="button"
        className="bs-head"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
      >
        Buttons {open ? "×" : "+"}
      </button>
      {open ? (
        <span className="bs-row">
          {NAMES.map((name, i) => (
            <button
              key={name}
              type="button"
              aria-pressed={n === i + 1}
              onClick={() => setN(i + 1)}
            >
              {i + 1} {name}
            </button>
          ))}
        </span>
      ) : null}
    </aside>
  );
}
