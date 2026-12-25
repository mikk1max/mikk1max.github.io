"use client";

import { Fragment } from "react";
import { projectById } from "@/content/site";
import { useWs } from "./model";
import { Code, K, P, S, W, hostOf } from "./ui";

const camel = (id: string) => id.replace(/-./g, (m) => m[1].toUpperCase());

// The facts of a project, written as a typed object.
export function FactsCode({ id }: { id: string }) {
  const { dict } = useWs();
  const p = projectById(id);
  const lab = dict.projects.labels;
  const link = p.url ?? p.repo;
  const row = (key: string, value: React.ReactNode) => (
    <>
      {"  "}
      <K>{key}</K>
      <P>: </P>
      {value}
      <P>,</P>
    </>
  );
  const lines: React.ReactNode[] = [
    <>
      <W>export const </W>
      {camel(id)}
      <P>: </P>
      <span className="t-t">Project</span>
      <P> = {"{"}</P>
    </>,
    row("type", <S>{lab.types[p.type]}</S>),
    row("role", <S>{lab.roles[p.role]}</S>),
    row(
      "status",
      <span className="d1-st" data-status={p.status}>
        <S>{lab.status[p.status]}</S>
      </span>,
    ),
    row("origin", <S>{lab.kinds[p.kind]}</S>),
    row("year", <S>{p.year}</S>),
  ];
  if (link) {
    lines.push(
      row(
        p.url ? "url" : "repo",
        <a className="t-s t-link" href={link} target="_blank" rel="noopener noreferrer">
          &quot;{hostOf(link)}&quot;
        </a>,
      ),
    );
  }
  lines.push(<P>{"};"}</P>);
  return <Code className="d1-facts" lines={lines} label={`${dict.projects.labels.fields.type}, ${dict.projects.labels.fields.role}, ${dict.projects.labels.fields.status}`} />;
}

// The stack as an import list; each tool leads to the tools section with that tool selected.
export function StackCode({ id }: { id: string }) {
  const { dict, pickTool } = useWs();
  const p = projectById(id);
  const lines: React.ReactNode[] = p.stack.map((t) => (
    <Fragment key={t}>
      <W>import </W>
      <button type="button" className="t-s t-tool" onClick={() => pickTool(t, true)}>
        &quot;{t}&quot;
      </button>
      <P>;</P>
    </Fragment>
  ));
  return <Code className="d1-imports" lines={lines} label={dict.projects.labels.fields.stack} />;
}
