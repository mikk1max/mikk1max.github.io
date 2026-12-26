import type { CSSProperties, ReactNode } from "react";
import type { Lang } from "@/content/site";
import { extra } from "../copy";
import { strings } from "./strings";

// Five visual languages for the four roles (0 sole developer, 1 team lead, 2 product builder,
// 3 team member). Every graphic uses only ink, the accent (always "me") and the muted/hair tones.
// SVG graphics share one 640 x 360 drawing; labels are HTML laid over it so they stay legible on a
// phone. Every piece that can be staggered carries .ap-p and an order --i (used by motion style 3).

type Vars = CSSProperties & Record<`--${string}`, string | number>;
type G = { k: number; lang: Lang };

const p = (i: number, k?: string) => ({ className: k ? `ap-p is-${k}` : "ap-p", style: { "--i": i } as Vars });

function Lab({ x, y, i, a = "c", tone, children }: { x: number; y: number; i: number; a?: "c" | "l" | "r"; tone?: "mute" | "ink" | "knock"; children: ReactNode }) {
  return (
    <span className={`ap-lab ap-p is-${a}${tone ? ` is-${tone}` : ""}`} style={{ left: `${(x / 640) * 100}%`, top: `${(y / 360) * 100}%`, "--i": i } as Vars}>
      {children}
    </span>
  );
}

function Svg({ children }: { children: ReactNode }) {
  return (
    <svg className="ap-svg" viewBox="0 0 640 360" preserveAspectRatio="xMidYMid meet">
      {children}
    </svg>
  );
}

function Check() {
  return (
    <svg viewBox="0 0 16 16" className="ap-tick">
      <path d="M3.2 8.6 6.4 11.6 12.8 4.6" />
    </svg>
  );
}

/* ---------- 1. Census: people as dots in a field, mine is the accent one ---------- */

const FIELD: [number, number][] = [];
for (let y = 20; y < 360; y += 32) for (let x = 16; x < 640; x += 32) FIELD.push([x, y]);

function Field() {
  return (
    <g className="ap-p ap-field" style={{ "--i": 0 } as Vars}>
      {FIELD.map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="1.6" />
      ))}
    </g>
  );
}

export function Census({ k, lang }: G) {
  const s = extra[lang].stages;
  if (k === 0) {
    const rings = [46, 74, 102, 130];
    const words = [s.brief, s.design, s.build, s.launch];
    return (
      <div className="ap-g">
        <Svg>
          <Field />
          {rings.map((r, j) => (
            <g key={r} {...p(j + 2)}>
              <circle cx="320" cy="180" r={r} className="ap-ring" />
            </g>
          ))}
          <g {...p(1)}>
            <circle cx="320" cy="180" r="20" className="ap-acc" />
          </g>
        </Svg>
        {rings.map((r, j) => (
          <Lab key={r} x={320} y={180 + r} i={j + 3} tone="knock">
            {words[j]}
          </Lab>
        ))}
      </div>
    );
  }
  if (k === 1) {
    return (
      <div className="ap-g">
        <Svg>
          <Field />
          <g {...p(1)}>
            <circle cx="140" cy="180" r="24" className="ap-acc" />
          </g>
          {[140, 220].map((y, r) =>
            [270, 330, 390, 450, 510].map((x, c) => (
              <g key={`${x}-${y}`} {...p(2 + c + r * 5)}>
                <circle cx={x} cy={y} r="14" className="ap-ink" />
              </g>
            )),
          )}
        </Svg>
      </div>
    );
  }
  if (k === 2) {
    const dots = Array.from({ length: 18 }, (_, j) => {
      const a = (j / 18) * Math.PI * 2 - Math.PI / 2;
      return [320 + 112 * Math.cos(a), 180 + 112 * Math.sin(a), j] as const;
    });
    return (
      <div className="ap-g">
        <Svg>
          <Field />
          <g {...p(1)}>
            <circle cx="320" cy="180" r="112" className="ap-hairline" />
          </g>
          <g className="ap-orbit">
            {dots.map(([x, y, j]) => (
              <g key={j} {...p(2 + j * 0.5)}>
                <circle cx={x.toFixed(1)} cy={y.toFixed(1)} r="7.5" className={j % 3 === 1 ? "ap-ink" : "ap-dim"} />
              </g>
            ))}
          </g>
          <g {...p(1)}>
            <circle cx="320" cy="180" r="22" className="ap-acc" />
          </g>
        </Svg>
        <Lab x={456} y={180} a="l" i={12}>
          {s.feedback}
        </Lab>
      </div>
    );
  }
  const xs = [170, 230, 290, 350];
  return (
    <div className="ap-g">
      <Svg>
        <Field />
        {[110, 180, 250].map((y, r) =>
          xs.map((x, c) =>
            x === 290 && y === 180 ? null : (
              <g key={`${x}-${y}`} {...p(1 + c + r * 4)}>
                <circle cx={x} cy={y} r="12" className="ap-ink" />
              </g>
            ),
          ),
        )}
        <g {...p(6)}>
          <circle cx="290" cy="180" r="14" className="ap-acc" />
        </g>
        <g {...p(13, "draw")}>
          <rect x="262" y="152" width="116" height="56" rx="28" className="ap-line" pathLength="1" />
        </g>
        <g {...p(14)}>
          <path d="M378 180 H424" className="ap-hairline" />
        </g>
      </Svg>
      <Lab x={432} y={180} a="l" i={15}>
        {s.review}
      </Lab>
    </div>
  );
}

/* ---------- 2. Marks: one huge typographic sign per role, set in the display face ---------- */

export function Marks({ k, lang }: G) {
  const s = extra[lang].stages;
  const t = strings[lang];
  const list = (items: string[], top?: string, muteLast = false) => (
    <div className="ap-n-side">
      {top ? (
        <p {...p(1)} className="ap-p ap-n-top">
          {top}
        </p>
      ) : null}
      <ul className="ap-n-list">
        {items.map((w, j) => (
          <li key={`${w}-${j}`} {...p(j + 2, muteLast && j === items.length - 1 ? "mute" : undefined)}>
            {w}
          </li>
        ))}
      </ul>
    </div>
  );
  return (
    <div className={`ap-g ap-g2 is-k${k}`}>
      <div {...p(0)} className="ap-p ap-n-mark">
        {k === 0 ? <span className="is-acc">1</span> : null}
        {k === 1 ? (
          <span className="ap-n-ten">
            10
            <i className="ap-n-bar" />
          </span>
        ) : null}
        {k === 2 ? (
          <svg viewBox="0 0 220 110" className="ap-n-loop">
            <path d="M110 55 C138 14 200 14 200 55 C200 96 138 96 110 55 C82 14 20 14 20 55 C20 96 82 96 110 55 Z" pathLength="1" className="is-draw" />
          </svg>
        ) : null}
        {k === 3 ? (
          <>
            <span>+</span>
            <span className="is-acc">1</span>
          </>
        ) : null}
      </div>
      {k === 0 ? list([s.brief, s.design, s.build, s.launch]) : null}
      {k === 1 ? list([t.decisions, t.coordination, t.delivery], t.upTo10) : null}
      {k === 2 ? list([s.design, s.build, s.launch, s.feedback, s.design], undefined, true) : null}
      {k === 3 ? list([s.build, s.review, s.launch], t.oneOfTeam) : null}
    </div>
  );
}

/* ---------- 3. Screens: flat bits of the tools the work happens in ---------- */

const BOARD = [
  ["62%", "44%", "70%"],
  ["50%", "66%"],
  ["58%", "40%"],
];
const DIFF: ["c" | "d" | "a", string, number][] = [
  ["c", "46%", 0],
  ["c", "60%", 1],
  ["d", "42%", 1],
  ["d", "30%", 2],
  ["a", "56%", 1],
  ["a", "36%", 2],
];

export function Screens({ k, lang }: G) {
  const s = extra[lang].stages;
  if (k === 0) {
    return (
      <div className="ap-g ap-g3">
        <div {...p(0)} className="ap-p ap-ui ap-ui-check">
          <div className="ap-ui-head">
            <i className="ap-av is-acc" />
            <i className="ap-bar is-ink" style={{ width: "34%" }} />
          </div>
          <ul>
            {[s.brief, s.design, s.build, s.launch].map((w, j) => (
              <li key={w} {...p(j + 1)}>
                <i className="ap-box">
                  <Check />
                </i>
                <span>{w}</span>
                <i className="ap-av is-acc is-sm" />
              </li>
            ))}
          </ul>
        </div>
      </div>
    );
  }
  if (k === 1) {
    let n = 0;
    return (
      <div className="ap-g ap-g3">
        <div className="ap-ui-board">
          <div className="ap-ui-team">
            <i {...p(0)} className="ap-p ap-av is-acc is-lg" />
            {Array.from({ length: 10 }, (_, j) => (
              <i key={j} {...p(1 + j * 0.5)} className="ap-p ap-av is-ink" />
            ))}
          </div>
          <div className="ap-ui-cols">
            {BOARD.map((col, c) => (
              <div key={c} className="ap-ui-col">
                <i {...p(4 + c)} className="ap-p ap-bar is-ink" />
                {col.map((w) => (
                  <div key={w} {...p(6 + n++)} className="ap-p ap-ui ap-ui-card">
                    <i className="ap-bar" style={{ width: w }} />
                    <i className="ap-av is-ink is-sm" />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }
  if (k === 2) {
    return (
      <div className="ap-g ap-g3">
        <div className="ap-ui-loop">
          <div className="ap-ui-msgs">
            {[
              ["78%", "52%"],
              ["64%"],
            ].map((bars, j) => (
              <div key={j} {...p(j * 2)} className="ap-p ap-ui-msg">
                <i className="ap-av is-ring" />
                <div className="ap-ui ap-ui-bubble">
                  {bars.map((w) => (
                    <i key={w} className="ap-bar" style={{ width: w }} />
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div {...p(1)} className="ap-p ap-ui-phone">
            <i className="ap-bar is-ink" style={{ width: "48%" }} />
            <i className="ap-bar" style={{ width: "80%" }} />
            <i className="ap-bar" style={{ width: "64%" }} />
            <i {...p(5)} className="ap-p ap-ui-new" />
            <i className="ap-bar" style={{ width: "72%" }} />
            <i className="ap-bar" style={{ width: "40%" }} />
          </div>
          <ol className="ap-ui-chain">
            {[s.design, s.build, s.launch, s.feedback].map((w, j) => (
              <li key={w} {...p(6 + j, j === 3 ? "acc" : undefined)}>
                {w}
              </li>
            ))}
          </ol>
        </div>
      </div>
    );
  }
  return (
    <div className="ap-g ap-g3">
      <div {...p(0)} className="ap-p ap-ui ap-ui-diff">
        <div className="ap-ui-head">
          <i className="ap-av is-acc" />
          <i className="ap-bar is-ink" style={{ width: "30%" }} />
        </div>
        <div className="ap-ui-code">
          {DIFF.map(([m, w, ind], j) => (
            <div key={j} {...p(1 + j * 0.6)} className={`ap-p ap-ui-ln is-${m}`}>
              <b>{m === "d" ? "\u2212" : m === "a" ? "+" : ""}</b>
              <i className="ap-bar" style={{ width: w, marginLeft: `${ind * 6}%` }} />
            </div>
          ))}
        </div>
        <div {...p(6)} className="ap-p ap-ui-foot">
          <i className="ap-av is-ink is-sm" />
          <i className="ap-ui-ok">
            <Check />
          </i>
          <span>{s.review}</span>
        </div>
      </div>
    </div>
  );
}

/* ---------- 4. Layers: an isometric stack where my layers are the accent ones ---------- */

function Plate({ x, y, w, h, t, tone, i }: { x: number; y: number; w: number; h: number; t: number; tone: "acc" | "ink" | "line"; i: number }) {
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
            <Plate key={y} x={250} y={y} w={130} h={52} t={12} tone="acc" i={j} />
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
    for (let r = 0; r < 2; r++) for (let c = 0; c < 5; c++) cubes.push([254 + (c - r) * u, 190 + ((c + r) * u) / 2, c + r]);
    cubes.sort((a, b) => a[2] - b[2]);
    return (
      <div className="ap-g">
        <Svg>
          {cubes.map(([x, y, d], j) => (
            <Plate key={`${x}-${y}`} x={x} y={y} w={28} h={14} t={26} tone="ink" i={2 + d + j * 0.2} />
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
            <ellipse cx="320" cy="182" rx="170" ry="100" className="ap-loop" pathLength="1" />
          </g>
          {pts.map(([x, y], j) => (
            <Plate key={j} x={x} y={y} w={46} h={20} t={8} tone="ink" i={1 + j} />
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
          <Plate key={y} x={270} y={y} w={120} h={46} t={10} tone={j === 2 ? "acc" : "line"} i={j} />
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

// A chair in plan: the seat and, on the side away from the table, its back. rot turns the back
// (0 = back towards the top of the drawing).
function Chair({ x, y, rot = 0, tone, i }: { x: number; y: number; rot?: number; tone: "acc" | "seat" | "ghost"; i: number }) {
  return (
    <g {...p(i)}>
      <g transform={rot ? `rotate(${rot} ${x} ${y})` : undefined} className={`ap-chair is-${tone}`}>
        <rect x={x - 11} y={y - 7} width="22" height="18" rx="4" />
        {tone === "ghost" ? null : <rect x={x - 13} y={y - 13} width="26" height="5" rx="2" />}
      </g>
    </g>
  );
}

// The plans are drawn small around the centre and enlarged per role so each one fills the stage.
function Zoom({ z, children }: { z: number; children: ReactNode }) {
  return <g transform={`translate(320 180) scale(${z}) translate(-320 -180)`}>{children}</g>;
}
const zx = (x: number, z: number) => 320 + (x - 320) * z;
const zy = (y: number, z: number) => 180 + (y - 180) * z;

export function Plan({ k, lang }: G) {
  const s = extra[lang].stages;
  if (k === 0) {
    const z = 1.32;
    const xs = [162, 267, 373, 478];
    const words = [s.brief, s.design, s.build, s.launch];
    return (
      <div className="ap-g">
        <Svg>
          <Zoom z={z}>
            <g {...p(0)}>
              <rect x="110" y="150" width="420" height="54" className="ap-desk" />
            </g>
            {xs.map((x, j) => (
              <g key={x} {...p(1 + j * 0.5)}>
                <rect x={x - 28} y="162" width="56" height="30" className="ap-sheet" />
              </g>
            ))}
            <g {...p(3)}>
              <path d="M162 236 H478" className="ap-trail" />
            </g>
            {xs.map((x, j) => (
              <Chair key={x} x={x} y={236} rot={180} tone={j === 3 ? "acc" : "ghost"} i={4 + j} />
            ))}
          </Zoom>
        </Svg>
        {xs.map((x, j) => (
          <Lab key={x} x={zx(x, z)} y={zy(130, z)} i={2 + j}>
            {words[j]}
          </Lab>
        ))}
      </div>
    );
  }
  if (k === 1) {
    const xs = [219, 277, 335, 393, 451];
    return (
      <div className="ap-g">
        <Svg>
          <Zoom z={1.42}>
            <g {...p(0)}>
              <rect x="190" y="138" width="290" height="84" className="ap-desk" />
            </g>
            <Chair x={160} y={180} rot={-90} tone="acc" i={1} />
            {xs.map((x, j) => (
              <Chair key={`t${x}`} x={x} y={116} tone="seat" i={2 + j * 0.6} />
            ))}
            {xs.map((x, j) => (
              <Chair key={`b${x}`} x={x} y={244} rot={180} tone="seat" i={2.3 + j * 0.6} />
            ))}
          </Zoom>
        </Svg>
      </div>
    );
  }
  if (k === 2) {
    const z = 1.4;
    const users = [-52, -18, 18, 52].map((d) => {
      const a = (d * Math.PI) / 180;
      return [320 + 90 * Math.cos(a), 180 + 90 * Math.sin(a), d + 90] as const;
    });
    return (
      <div className="ap-g">
        <Svg>
          <Zoom z={z}>
            <g {...p(0)}>
              <circle cx="320" cy="180" r="64" className="ap-desk" />
            </g>
            <Chair x={230} y={180} rot={-90} tone="acc" i={1} />
            {users.map(([x, y, r], j) => (
              <Chair key={j} x={+x.toFixed(1)} y={+y.toFixed(1)} rot={r} tone="ghost" i={2 + j * 0.6} />
            ))}
          </Zoom>
        </Svg>
        <Lab x={zx(430, z)} y={180} a="l" i={5}>
          {s.feedback}
        </Lab>
      </div>
    );
  }
  const z = 1.22;
  const xs = [200, 320, 440];
  return (
    <div className="ap-g">
      <Svg>
        <Zoom z={z}>
          {[112, 206].map((y, r) =>
            xs.map((x, c) => (
              <g key={`${x}-${y}`} {...p(c + r * 3)}>
                <rect x={x - 48} y={y - 20} width="96" height="40" className="ap-desk" />
              </g>
            )),
          )}
          {[148, 242].map((y, r) =>
            xs.map((x, c) => <Chair key={`${x}-${y}`} x={x} y={y} rot={180} tone={r === 1 && c === 1 ? "acc" : "seat"} i={2 + c + r * 3} />),
          )}
          <g {...p(8, "draw")}>
            <rect x="294" y="224" width="172" height="36" rx="18" className="ap-line" pathLength="1" />
          </g>
        </Zoom>
      </Svg>
      <Lab x={zx(380, z)} y={zy(282, z)} i={9}>
        {s.review}
      </Lab>
    </div>
  );
}

export const GRAPHICS = [Census, Marks, Screens, Layers, Plan];
