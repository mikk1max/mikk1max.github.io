"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ComponentType } from "react";
import type { SectionKey, VariantDef, VariantProps } from "./types";
import { variants as approach } from "./approach";
import { variants as services } from "./services";
import { variants as certs } from "./certs";
import { variants as recognition } from "./recognition";

// TEMPORARY: lets the owner compare the alternative designs of a section on the real page.
// Choice 0 is the current section, 1..5 are the new ones. Stored in localStorage and in ?v=section:n,...
const all: Record<SectionKey, VariantDef[]> = { approach, services, certs, recognition };
const labels: Record<SectionKey, { name: string; target: string }> = {
  approach: { name: "How I work", target: "approach" },
  services: { name: "Services", target: "services" },
  certs: { name: "Certificates", target: "edu-cert" },
  recognition: { name: "Awards", target: "awards" },
};

type Choice = Partial<Record<SectionKey, number>>;
const Ctx = createContext<{ choice: Choice; set: (k: SectionKey, n: number) => void }>({ choice: {}, set: () => {} });

export function VariantProvider({ children }: { children: React.ReactNode }) {
  const [choice, setChoice] = useState<Choice>({});
  useEffect(() => {
    const next: Choice = {};
    try {
      Object.assign(next, JSON.parse(localStorage.getItem("variants") ?? "{}"));
      const v = new URLSearchParams(location.search).get("v");
      v?.split(",").forEach((p) => {
        const [k, n] = p.split(":");
        if (k in all) next[k as SectionKey] = Number(n) || 0;
      });
    } catch {}
    // Read after hydration so the server markup and the first client render match.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setChoice(next);
  }, []);
  const set = useCallback((k: SectionKey, n: number) => {
    setChoice((c) => {
      const next = { ...c, [k]: n };
      try {
        localStorage.setItem("variants", JSON.stringify(next));
      } catch {}
      return next;
    });
  }, []);
  const value = useMemo(() => ({ choice, set }), [choice, set]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

// Renders the current component (choice 0) or one of the alternatives.
export function VariantSlot({ section, current: Current, ...props }: { section: SectionKey; current: ComponentType<VariantProps> } & VariantProps) {
  const { choice } = useContext(Ctx);
  const n = choice[section] ?? 0;
  const V = n > 0 ? all[section][n - 1]?.Component : undefined;
  return V ? <V {...props} /> : <Current {...props} />;
}

export function VariantPanel() {
  const { choice, set } = useContext(Ctx);
  const [open, setOpen] = useState(true);
  const keys = (Object.keys(all) as SectionKey[]).filter((k) => all[k].length > 0);
  if (!keys.length) return null;
  return (
    <aside className="db-variants" aria-label="Design variants">
      <button type="button" className="db-variants-head" onClick={() => setOpen((o) => !o)} aria-expanded={open}>
        Variants {open ? "×" : "+"}
      </button>
      {open
        ? keys.map((k) => (
            <div key={k} className="db-variants-row">
              <span>{labels[k].name}</span>
              <span className="db-variants-btns">
                {Array.from({ length: all[k].length + 1 }, (_, n) => (
                  <button
                    key={n}
                    type="button"
                    aria-pressed={(choice[k] ?? 0) === n}
                    aria-label={`${labels[k].name}: ${n === 0 ? "current" : `variant ${n}`}`}
                    onClick={() => {
                      set(k, n);
                      requestAnimationFrame(() => document.getElementById(labels[k].target)?.scrollIntoView({ block: "start" }));
                    }}
                  >
                    {n}
                  </button>
                ))}
              </span>
            </div>
          ))
        : null}
    </aside>
  );
}
