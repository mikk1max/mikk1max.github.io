import type { CSSProperties, ReactNode } from "react";
import type { Lang } from "@/content/site";
import { extra } from "../copy";
import { strings } from "./strings";

// One visual language for the four roles (0 sole developer, 1 team lead, 2 product builder,
// 3 team member). Every graphic uses only ink, the accent (always "me") and the muted/hair tones.
// SVG graphics share one 640 x 360 drawing; labels are HTML laid over it so they stay legible on a
// phone. Every piece that can be staggered carries .ap-p and an order --i (used by motion style 3).

type Vars = CSSProperties & Record<`--${string}`, string | number>;
type G = { k: number; lang: Lang };

const p = (i: number, k?: string) => ({
  className: k ? `ap-p is-${k}` : "ap-p",
  style: { "--i": i } as Vars,
});

function Lab({
  x,
  y,
  i,
  a = "c",
  tone,
  children,
}: {
  x: number;
  y: number;
  i: number;
  a?: "c" | "l" | "r";
  tone?: "mute" | "ink" | "knock";
  children: ReactNode;
}) {
  return (
    <span
      className={`ap-lab ap-p is-${a}${tone ? ` is-${tone}` : ""}`}
      style={
        {
          left: `${(x / 640) * 100}%`,
          top: `${(y / 360) * 100}%`,
          "--i": i,
        } as Vars
      }
    >
      {children}
    </span>
  );
}

function Svg({ children }: { children: ReactNode }) {
  return (
    <svg
      className="ap-svg"
      viewBox="0 0 640 360"
      preserveAspectRatio="xMidYMid meet"
    >
      {children}
    </svg>
  );
}

/* ---------- 1. Census: people as dots in a field, mine is the accent one ---------- */

function Plate({
  x,
  y,
  w,
  h,
  t,
  tone,
  i,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  t: number;
  tone: "acc" | "ink" | "line";
  i: number;
}) {
  const top = `${x},${y - h} ${x + w},${y} ${x},${y + h} ${x - w},${y}`;
  const l = `${x - w},${y} ${x},${y + h} ${x},${y + h + t} ${x - w},${y + t}`;
  const r = `${x},${y + h} ${x + w},${y} ${x + w},${y + t} ${x},${y + h + t}`;
  return (
    <g {...p(i)}>
      <g className={`ap-iso is-${tone}`}>
        <polygon points={l} className="l" />
        <polygon points={r} className="r" />
        <polygon points={top} className="t" />
      </g>
    </g>
  );
}

export function Layers({ k, lang }: G) {
  const s = extra[lang].stages;
  const t = strings[lang];
  if (k === 0) {
    const ys = [270, 210, 150, 90];
    const words = [s.brief, s.design, s.build, s.launch];
    return (
      <div className="ap-g">
        <Svg>
          {ys.map((y, j) => (
            <Plate
              key={y}
              x={250}
              y={y}
              w={130}
              h={52}
              t={12}
              tone="acc"
              i={j}
            />
          ))}
        </Svg>
        {ys.map((y, j) => (
          <Lab key={y} x={398} y={y + 6} a="l" i={j + 1}>
            {words[j]}
          </Lab>
        ))}
      </div>
    );
  }
  if (k === 1) {
    const u = 44;
    const cubes: [number, number, number][] = [];
    for (let r = 0; r < 2; r++)
      for (let c = 0; c < 5; c++)
        cubes.push([254 + (c - r) * u, 190 + ((c + r) * u) / 2, c + r]);
    cubes.sort((a, b) => a[2] - b[2]);
    return (
      <div className="ap-g">
        <Svg>
          {cubes.map(([x, y, d], j) => (
            <Plate
              key={`${x}-${y}`}
              x={x}
              y={y}
              w={28}
              h={14}
              t={26}
              tone="ink"
              i={2 + d + j * 0.2}
            />
          ))}
          <g {...p(1)}>
            <path d="M320 164 V182" className="ap-hairline" />
          </g>
          <Plate x={320} y={92} w={160} h={54} t={12} tone="acc" i={0} />
        </Svg>
      </div>
    );
  }
  if (k === 2) {
    const pts: [number, number, string, number, number, "c" | "l" | "r"][] = [
      [150, 182, s.design, 94, 190, "r"],
      [320, 82, s.build, 320, 46, "c"],
      [490, 182, s.launch, 546, 190, "l"],
      [320, 282, s.feedback, 320, 334, "c"],
    ];
    return (
      <div className="ap-g">
        <Svg>
          <g {...p(0, "draw")}>
            <ellipse
              cx="320"
              cy="182"
              rx="170"
              ry="100"
              className="ap-loop"
              pathLength="1"
            />
          </g>
          {pts.map(([x, y], j) => (
            <Plate
              key={j}
              x={x}
              y={y}
              w={46}
              h={20}
              t={8}
              tone="ink"
              i={1 + j}
            />
          ))}
        </Svg>
        {pts.map(([, , w, lx, ly, a], j) => (
          <Lab key={j} x={lx} y={ly} a={a} i={2 + j}>
            {w}
          </Lab>
        ))}
      </div>
    );
  }
  const ys = [292, 240, 188, 136, 84];
  return (
    <div className="ap-g">
      <Svg>
        {ys.map((y, j) => (
          <Plate
            key={y}
            x={270}
            y={y}
            w={120}
            h={46}
            t={10}
            tone={j === 2 ? "acc" : "line"}
            i={j}
          />
        ))}
      </Svg>
      <Lab x={406} y={194} a="l" i={3} tone="ink">
        {t.myPart}
      </Lab>
      <Lab x={406} y={142} a="l" i={4}>
        {s.review}
      </Lab>
    </div>
  );
}

/* ---------- 5. Floor plan: who sits at the table, drawn like an architect's plan ---------- */

export const Graphic = Layers;
