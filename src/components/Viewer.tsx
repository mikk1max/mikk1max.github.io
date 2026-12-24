"use client";

import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useRef, useState } from "react";
import type { Dict } from "@/content/en";
import "./viewer.css";
import { devices, shots, shotSrc, type Device, type Theme } from "@/content/shots";

type Labels = Dict["ui"]["viewer"];

// A segmented control with radio semantics and arrow-key movement.
function Segment<T extends string>({
  label,
  value,
  options,
  onChange,
  onIntent,
}: {
  label: string;
  value: T;
  options: { value: T; label: string }[];
  onChange: (v: T) => void;
  onIntent?: (v: T) => void;
}) {
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const move = (e: React.KeyboardEvent, i: number) => {
    const dir = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
    if (!dir) return;
    e.preventDefault();
    const next = (i + dir + options.length) % options.length;
    onChange(options[next].value);
    refs.current[next]?.focus();
  };
  return (
    <div className="vw-seg" role="radiogroup" aria-label={label}>
      {options.map((o, i) => (
        <button
          key={o.value}
          ref={(el) => {
            refs.current[i] = el;
          }}
          type="button"
          role="radio"
          aria-checked={o.value === value}
          tabIndex={o.value === value ? 0 : -1}
          data-value={o.value}
          onClick={() => onChange(o.value)}
          onPointerEnter={() => onIntent?.(o.value)}
          onFocus={() => onIntent?.(o.value)}
          onKeyDown={(e) => move(e, i)}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

const warmed = new Set<string>();
const warm = (src: string) => {
  if (typeof window === "undefined" || warmed.has(src)) return;
  warmed.add(src);
  const img = new window.Image();
  img.src = src;
};

// Shows one project on a desktop, a tablet or a phone, in the light or the dark theme of the
// product itself. The theme here belongs to the preview only; the site's own theme is untouched.
export function Viewer({ id, alt, note, labels }: { id: string; alt: string; note: string; labels: Labels }) {
  const data = shots[id];
  const reduce = useReducedMotion();
  const [device, setDevice] = useState<Device>("desktop");
  const [theme, setTheme] = useState<Theme>("light");
  const hasDark = data.themes.includes("dark");
  const active: Theme = hasDark ? theme : "light";
  const [w, h] = data.size[device];

  return (
    <div className="vw" data-device={device} data-theme={active}>
      <div className="vw-stage">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.div
            key={`${device}-${active}`}
            className={`vw-frame vw-${device}`}
            style={{ aspectRatio: `${w} / ${h}` }}
            initial={reduce ? false : { opacity: 0, scale: 0.965, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, scale: 0.985 }}
            transition={{ duration: 0.38, ease: [0.2, 0.7, 0.2, 1] }}
          >
            <Image
              src={shotSrc(id, device, active)}
              alt={alt}
              width={w}
              height={h}
              sizes={device === "desktop" ? "(max-width: 900px) 100vw, 56vw" : "(max-width: 900px) 60vw, 26vw"}
            />
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="vw-bar">
        <Segment<Device>
          label={labels.device}
          value={device}
          options={devices.map((d) => ({ value: d, label: labels[d] }))}
          onChange={setDevice}
          onIntent={(d) => warm(shotSrc(id, d, active))}
        />
        {hasDark ? (
          <Segment<Theme>
            label={`${labels.theme}. ${labels.note}`}
            value={theme}
            options={[
              { value: "light", label: labels.light },
              { value: "dark", label: labels.dark },
            ]}
            onChange={setTheme}
            onIntent={(t) => warm(shotSrc(id, device, t))}
          />
        ) : (
          <span className="vw-hint">{labels.noDark}</span>
        )}
      </div>
      <p className="vw-note">{note}</p>
    </div>
  );
}
