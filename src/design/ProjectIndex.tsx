"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  useVelocity,
} from "motion/react";
import { useRef, useState } from "react";
import type { Dict } from "@/content/en";
import {
  projectKinds,
  projects,
  typesOf,
  type Lang,
  type ProjectKind,
} from "@/content/site";
import { shots, shotSrc } from "@/content/shots";
// Only needed once a project is opened, so it stays out of the first download.
const ProjectDialog = dynamic(() =>
  import("./ProjectDialog").then((m) => m.ProjectDialog),
);
import { extra } from "./copy";
import { useMedia } from "./hooks";
import { Rule, SectionHead } from "./primitives";

type Item = Dict["projects"]["items"][keyof Dict["projects"]["items"]];

// The archive shows this many rows until the visitor asks for the rest.
const FOLD = 8;

export function ProjectIndex({ dict, lang }: { dict: Dict; lang: Lang }) {
  const fine = useMedia("(hover: hover) and (pointer: fine)");
  const reduce = useReducedMotion();
  const [hover, setHover] = useState<string | null>(null);
  // The last project shown stays mounted while the preview fades out, so it never vanishes abruptly.
  const [last, setLast] = useState<string | null>(null);
  const hv = (id: string | null) => {
    setHover(id);
    if (id && id in shots) setLast(id);
  };
  // While the pointer is on a status, its explanation is shown and the preview steps aside.
  const [tip, setTip] = useState(false);
  const [open, setOpen] = useState<string | null>(null);
  const [kind, setKind] = useState<ProjectKind | "all">("all");
  const [all, setAll] = useState(false);
  const opener = useRef<HTMLElement | null>(null);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const spring = reduce
    ? { stiffness: 1000, damping: 100 }
    : { stiffness: 170, damping: 19, mass: 0.7 };
  const sx = useSpring(mx, spring);
  const sy = useSpring(my, spring);
  const tilt = useTransform(useVelocity(sx), [-1600, 1600], [-5, 5], {
    clamp: true,
  });

  // The card sits to the right of the pointer, flips to its left near the right edge of the screen,
  // and is kept inside the viewport vertically, so it is always fully visible.
  const card = useRef<HTMLDivElement>(null);
  const place = (cx: number, cy: number, jump = false) => {
    const w = card.current?.offsetWidth ?? 432;
    const h = w * 0.625 + 2;
    const gap = 28;
    const edge = 12;
    const right = cx + gap + w <= window.innerWidth - edge;
    const x = right ? cx + gap : Math.max(edge, cx - gap - w);
    const y = Math.min(
      Math.max(cy - h / 2, edge),
      Math.max(edge, window.innerHeight - h - edge),
    );
    if (jump) {
      mx.jump(x);
      my.jump(y);
    } else {
      mx.set(x);
      my.set(y);
    }
  };
  const track = (e: React.PointerEvent) => place(e.clientX, e.clientY);
  const focusAt = (el: HTMLElement, id: string) => {
    if (fine && id in shots) {
      const r = el.getBoundingClientRect();
      place(r.right - r.width * 0.28, r.top + r.height / 2, true);
      hv(id);
    }
  };

  const lab = dict.projects.labels;
  const matching = projects.filter((p) => kind === "all" || p.kind === kind);
  const shown = all ? matching : matching.slice(0, FOLD);
  const count = (k: ProjectKind | "all") =>
    projects.filter((p) => k === "all" || p.kind === k).length;

  return (
    <section
      id="projects"
      className="db-section"
      aria-labelledby="projects-title"
    >
      <SectionHead
        id="projects"
        title={dict.projects.title}
        intro={dict.projects.intro}
      />
      <div className="db-filter" role="group" aria-label={dict.projects.title}>
        {(["all", ...projectKinds] as const).map((k) => (
          <button
            key={k}
            type="button"
            aria-pressed={kind === k}
            onClick={() => {
              setKind(k);
              setAll(false);
              hv(null);
            }}
          >
            {k === "all" ? lab.all : lab.kinds[k]}
            <span>{count(k)}</span>
          </button>
        ))}
      </div>
      <ul
        className="db-list"
        onPointerMove={fine ? track : undefined}
        onPointerLeave={() => {
          hv(null);
          setTip(false);
        }}
      >
        {shown.map((p) => {
          const t = dict.projects.items[
            p.id as keyof typeof dict.projects.items
          ] as Item;
          const hasShots = p.id in shots;
          const link = p.url;
          const action = hasShots
            ? dict.ui.viewer.open
            : p.url
              ? dict.ui.visit
              : null;
          const body = (
            <>
              <span className="db-row-year">{p.year}</span>
              <span className="db-row-name">{t.name}</span>
              <span className="db-row-meta">
                <span className="db-row-role">
                  {typesOf(p)
                    .map((t) => lab.types[t])
                    .join(" + ")}
                </span>
                <span>{lab.roles[p.role]}</span>
              </span>
              <span className="db-row-stack">{p.stack.join(", ")}</span>
              <span className="db-row-state">
                <span
                  className="db-status"
                  data-status={p.status}
                  data-tip={extra[lang].statusTip[p.status]}
                  onPointerEnter={() => setTip(true)}
                  onPointerLeave={() => setTip(false)}
                >
                  {lab.status[p.status]}
                </span>
                {action ? <span className="db-row-act">{action}</span> : null}
              </span>
            </>
          );
          const hoverProps = {
            onFocus: (e: React.FocusEvent<HTMLElement>) =>
              e.currentTarget.matches(":focus-visible") &&
              focusAt(e.currentTarget, p.id),
            onBlur: () => hv(null),
          };
          return (
            <li
              key={p.id}
              className="db-item"
              onPointerEnter={() => fine && hv(hasShots ? p.id : null)}
            >
              <Rule />
              {hasShots ? (
                <button
                  type="button"
                  className="db-row"
                  {...hoverProps}
                  onClick={(e) => {
                    opener.current = e.currentTarget;
                    setOpen(p.id);
                  }}
                >
                  {body}
                </button>
              ) : link ? (
                <a
                  className="db-row"
                  href={link}
                  target="_blank"
                  rel="noopener noreferrer"
                  {...hoverProps}
                >
                  {body}
                </a>
              ) : (
                <div className="db-row is-static">{body}</div>
              )}
            </li>
          );
        })}
      </ul>
      <Rule />
      {matching.length > FOLD ? (
        <button
          type="button"
          className="db-more"
          aria-expanded={all}
          onClick={() => setAll((v) => !v)}
        >
          {all
            ? lab.showLess
            : lab.showAll.replace("{n}", String(matching.length))}
        </button>
      ) : null}

      {fine ? (
        <motion.div
          ref={card}
          className="db-preview"
          aria-hidden="true"
          style={{ x: sx, y: sy }}
        >
          <motion.div style={{ rotate: reduce ? 0 : tilt }}>
            {last ? (
              <motion.div
                className="db-preview-card"
                initial={false}
                animate={
                  hover && hover in shots && !tip
                    ? { opacity: 1, scale: 1 }
                    : { opacity: 0, scale: 0.97 }
                }
                transition={{
                  duration: hover ? 0.3 : 0.4,
                  ease: [0.2, 0.8, 0.2, 1],
                }}
              >
                <Image
                  src={shotSrc(last, "desktop", "light")}
                  alt=""
                  width={1440}
                  height={900}
                  sizes="26rem"
                />
              </motion.div>
            ) : null}
          </motion.div>
        </motion.div>
      ) : null}

      {open ? (
        <ProjectDialog
          id={open}
          dict={dict}
          onClose={() => {
            setOpen(null);
            hv(null);
            opener.current?.focus();
          }}
        />
      ) : null}
    </section>
  );
}
