"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Fragment } from "react";
import { projectsUsing, stack } from "@/content/site";
import { projectName, useWs } from "./model";
import { Head, N, P, Section } from "./ui";

type Group = keyof typeof stack;
type Line = { n: number; node: React.ReactNode; tool?: string };

// Tools as a package.json: every value is the number of projects that use the tool.
export function Tools() {
  const { dict, s, tool, pickTool, openProject } = useWs();
  const reduce = useReducedMotion();
  const groups = Object.keys(stack) as Group[];

  const lines: Line[] = [];
  let n = 0;
  const push = (node: React.ReactNode, t?: string) => lines.push({ n: ++n, node, tool: t });
  push(<P>{"{"}</P>);
  groups.forEach((g, gi) => {
    push(
      <>
        {"  "}
        <span className="t-k">&quot;{g}&quot;</span>
        <P>: {"{"}</P>
        <span className="t-c">{"  // "}{dict.stack.groups[g]}</span>
      </>,
    );
    stack[g].forEach((t, ti) => {
      const c = projectsUsing(t).length;
      const last = ti === stack[g].length - 1;
      push(
        <>
          {"    "}
          {c ? (
            <button type="button" className="d1-tool" aria-pressed={tool === t} onClick={() => pickTool(tool === t ? null : t)}>
              &quot;{t}&quot;
            </button>
          ) : (
            <span className="t-s is-plain">&quot;{t}&quot;</span>
          )}
          <P>: </P>
          {c ? <N>{c}</N> : <span className="t-c">null</span>}
          {last ? null : <P>,</P>}
        </>,
        t,
      );
    });
    push(
      <>
        {"  "}
        <P>{gi === groups.length - 1 ? "}" : "},"}</P>
      </>,
    );
  });
  push(<P>{"}"}</P>);

  // Two columns, split at a group boundary near the middle.
  const split = lines.findIndex((l, i) => i > lines.length / 2 - 4 && typeof l.node === "object" && l.tool === undefined && i > 0 && lines[i - 1].tool !== undefined) + 1;
  const cols = [lines.slice(0, split), lines.slice(split)];
  const used = tool ? projectsUsing(tool) : [];

  return (
    <Section id="tools" className="d1-tools">
      <Head id="tools" title={dict.stack.title} intro={dict.stack.hint} />
      <div className="d1-pkg">
        <div className="d1-pkg-bar" aria-hidden="true">
          package.json
        </div>
        <div className="d1-pkg-cols">
          {cols.map((col, ci) => (
            <pre key={ci} className="d1-code d1-pkg-col">
              <code>
                {col.map((l) => (
                  <span key={l.n} className={`d1-cl${l.tool && l.tool === tool ? " is-hit" : ""}`}>
                    <span className="d1-cn" aria-hidden="true">
                      {l.n}
                    </span>
                    <span className="d1-cc">{l.node}</span>
                    {"\n"}
                  </span>
                ))}
              </code>
            </pre>
          ))}
        </div>
        <div className="d1-out" aria-live="polite">
          <span className="d1-out-prompt" aria-hidden="true">
            &gt;
          </span>
          <AnimatePresence mode="wait" initial={false}>
            <motion.p
              key={tool ?? "none"}
              className="d1-out-text"
              initial={reduce ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, transition: { duration: 0.12 } }}
              transition={{ duration: 0.22 }}
            >
              {tool ? (
                <>
                  <strong>{tool}</strong>
                  {used.length ? dict.stack.usedIn : " "}
                  {used.length
                    ? used.map((p, i) => (
                        <Fragment key={p.id}>
                          {i ? ", " : null}
                          <button type="button" className="d1-out-link" onClick={() => openProject(p.id)}>
                            {projectName(dict, p.id)}
                          </button>
                        </Fragment>
                      ))
                    : s.unlisted}
                </>
              ) : (
                <span className="d1-muted">{dict.stack.pick}</span>
              )}
            </motion.p>
          </AnimatePresence>
          {tool ? (
            <button type="button" className="d1-icon-btn d1-out-x" onClick={() => pickTool(null)} aria-label={dict.ui.close}>
              <svg viewBox="0 0 12 12" width="10" height="10" aria-hidden="true">
                <path d="M2.5 2.5l7 7M9.5 2.5l-7 7" stroke="currentColor" strokeWidth="1.4" />
              </svg>
            </button>
          ) : null}
        </div>
      </div>
    </Section>
  );
}
