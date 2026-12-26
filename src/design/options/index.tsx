"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

// TEMPORARY: lets the owner compare alternatives of one thing on the real page. Every option group
// has a number of versions; 0 means "off or the original". The choice is stored in localStorage and
// can be set from the address with ?o=approachGraphic:3,cursor:2
export type OptionKey = "approachGraphic" | "approachMotion" | "cursor";
export const OPTIONS: Record<OptionKey, { label: string; count: number; first: number; target?: string }> = {
  approachGraphic: { label: "Roles: graphic", count: 5, first: 1, target: "approach" },
  approachMotion: { label: "Roles: motion", count: 5, first: 1, target: "approach" },
  cursor: { label: "Cursor", count: 5, first: 0 },
};

type Choice = Partial<Record<OptionKey, number>>;
const Ctx = createContext<{ choice: Choice; set: (k: OptionKey, n: number) => void }>({ choice: {}, set: () => {} });

export function OptionsProvider({ children }: { children: React.ReactNode }) {
  const [choice, setChoice] = useState<Choice>({});
  useEffect(() => {
    const next: Choice = {};
    try {
      Object.assign(next, JSON.parse(localStorage.getItem("options") ?? "{}"));
      new URLSearchParams(location.search)
        .get("o")
        ?.split(",")
        .forEach((p) => {
          const [k, n] = p.split(":");
          if (k in OPTIONS) next[k as OptionKey] = Number(n) || 0;
        });
    } catch {}
    // Read after hydration so the server markup and the first client render match.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setChoice(next);
  }, []);
  const set = useCallback((k: OptionKey, n: number) => {
    setChoice((c) => {
      const next = { ...c, [k]: n };
      try {
        localStorage.setItem("options", JSON.stringify(next));
      } catch {}
      return next;
    });
  }, []);
  const value = useMemo(() => ({ choice, set }), [choice, set]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

// The chosen version of an option group (its first version until the visitor picks another).
export function useOption(key: OptionKey): number {
  const { choice } = useContext(Ctx);
  return choice[key] ?? OPTIONS[key].first;
}

export function OptionsPanel() {
  const { choice, set } = useContext(Ctx);
  const [open, setOpen] = useState(true);
  return (
    <aside className="db-options" aria-label="Design options">
      <button type="button" className="db-options-head" onClick={() => setOpen((o) => !o)} aria-expanded={open}>
        Options {open ? "×" : "+"}
      </button>
      {open
        ? (Object.keys(OPTIONS) as OptionKey[]).map((k) => {
            const o = OPTIONS[k];
            const cur = choice[k] ?? o.first;
            return (
              <div key={k} className="db-options-row">
                <span>{o.label}</span>
                <span className="db-options-btns">
                  {Array.from({ length: o.count + 1 - o.first }, (_, i) => o.first + i).map((n) => (
                    <button
                      key={n}
                      type="button"
                      aria-pressed={cur === n}
                      aria-label={`${o.label}: ${n === 0 ? "off" : `version ${n}`}`}
                      onClick={() => {
                        set(k, n);
                        if (o.target) requestAnimationFrame(() => document.getElementById(o.target!)?.scrollIntoView({ block: "start" }));
                      }}
                    >
                      {n}
                    </button>
                  ))}
                </span>
              </div>
            );
          })
        : null}
    </aside>
  );
}
