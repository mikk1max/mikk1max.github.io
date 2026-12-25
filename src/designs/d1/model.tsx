"use client";

import { createContext, useContext } from "react";
import type { Dict } from "@/content/en";
import { flagship, type Lang } from "@/content/site";
import type { PackageId } from "@/content/packages";
import type { Strings } from "./strings";

export type SectionId =
  | "intro"
  | "work"
  | "approach"
  | "services"
  | "experience"
  | "tools"
  | "proof"
  | "education"
  | "awards"
  | "projects"
  | "start"
  | "contact";

// Every section is a file of the workspace. File names are code and stay the same in every language.
export const files: { id: SectionId; file: string; ext: Ext }[] = [
  { id: "intro", file: "intro.md", ext: "md" },
  { id: "work", file: "work/", ext: "dir" },
  { id: "approach", file: "roles.md", ext: "md" },
  { id: "services", file: "services.md", ext: "md" },
  { id: "experience", file: "history.log", ext: "log" },
  { id: "tools", file: "package.json", ext: "json" },
  { id: "proof", file: "reviews.md", ext: "md" },
  { id: "education", file: "education.yml", ext: "yml" },
  { id: "awards", file: "awards.md", ext: "md" },
  { id: "projects", file: "projects.json", ext: "json" },
  { id: "start", file: "start.ts", ext: "ts" },
  { id: "contact", file: "contact.sh", ext: "sh" },
];

export type Ext = "md" | "dir" | "log" | "json" | "yml" | "ts" | "tsx" | "sh";

export function sectionLabel(id: SectionId, dict: Dict, s: Strings): string {
  switch (id) {
    case "intro":
      return s.intro;
    case "work":
      return dict.work.title;
    case "approach":
      return dict.nav.approach;
    case "services":
      return dict.nav.services;
    case "experience":
      return dict.experience.title;
    case "tools":
      return dict.stack.title;
    case "proof":
      return dict.proof.title;
    case "education":
      return dict.education.title;
    case "awards":
      return dict.awards.title;
    case "projects":
      return dict.projects.title;
    case "start":
      return dict.packages.title;
    case "contact":
      return dict.nav.contact;
  }
}

// A file name for a project, used in tabs and breadcrumbs.
export const projectFile = (id: string) => `${id.replace(/[A-Z]/g, (c) => "-" + c.toLowerCase())}.tsx`;
export const projectPath = (id: string) => `${(flagship as readonly string[]).includes(id) ? "work" : "projects"}/${projectFile(id)}`;

export type Ctx = {
  lang: Lang;
  dict: Dict;
  s: Strings;
  openProject: (id: string) => void;
  goTo: (id: SectionId) => void;
  pickTool: (tool: string | null, scroll?: boolean) => void;
  tool: string | null;
  pkg: PackageId | "other";
  setPkg: (p: PackageId | "other") => void;
  openDoc: (id: string, name: string) => void;
};

export const WorkspaceContext = createContext<Ctx | null>(null);

export function useWs(): Ctx {
  const c = useContext(WorkspaceContext);
  if (!c) throw new Error("Workspace context missing");
  return c;
}

export const fill = (t: string, vars: Record<string, string | number>) => t.replace(/\{(\w+)\}/g, (_, k) => String(vars[k] ?? ""));

export function projectName(dict: Dict, id: string): string {
  return (dict.projects.items as Record<string, { name: string }>)[id]?.name ?? id;
}

// A small coloured mark for a file type, like an editor shows next to a file name.
export function FileIcon({ ext }: { ext: Ext }) {
  if (ext === "dir") {
    return (
      <svg className="d1-ficon" data-ext={ext} viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
        <path d="M1.5 4.5v8h13v-6.5H7.5L6 4.5z" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
      </svg>
    );
  }
  const mark: Record<Exclude<Ext, "dir">, string> = { md: "M", log: "L", json: "{}", yml: "Y", ts: "TS", tsx: "TX", sh: "$" };
  return (
    <span className="d1-ficon" data-ext={ext} aria-hidden="true">
      {mark[ext]}
    </span>
  );
}
