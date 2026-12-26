"use client";

import { useEffect, useState } from "react";
import "./photostyle.css";

// TEMPORARY: lets the owner compare ways of showing the portrait. Remove once one is chosen.
const NAMES = ["Frame", "Orange", "Circle", "Tall", "Contact"];

export function PhotoStyle() {
  const [n, setN] = useState(1);
  useEffect(() => {
    const q = Number(new URLSearchParams(location.search).get("photo"));
    const saved = Number(localStorage.getItem("photo"));
    const v = q >= 1 && q <= 5 ? q : saved >= 1 && saved <= 5 ? saved : 1;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setN(v);
  }, []);
  useEffect(() => {
    document.documentElement.dataset.photo = String(n);
    localStorage.setItem("photo", String(n));
  }, [n]);
  return (
    <div className="ps-panel" role="group" aria-label="Portrait style">
      <span className="ps-head">Portrait</span>
      <div className="ps-row">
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
      </div>
    </div>
  );
}
