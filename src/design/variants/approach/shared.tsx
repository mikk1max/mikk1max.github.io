"use client";

import Image from "next/image";
import { useRef, useState, type ReactNode } from "react";
import type { Dict } from "@/content/en";
import type { Lang } from "@/content/site";
import { shots, shotSrc, type Device } from "@/content/shots";
import { ProjectDialog } from "../../ProjectDialog";
import { strings } from "./strings";

export const EASE = [0.2, 0.8, 0.2, 1] as const;

// The proof of every role is a comma separated list in the same order in all three languages.
// Each name maps to a project that can be opened; null stays plain text (the confidential B2B
// sites and Iterators, which has no public project).
const PROOF_IDS: (string | null)[][] = [
  ["genichesk", "bilozerka", null],
  ["repair", "yachtjet"],
  ["hourflow", "frekwencjomat", "fitplan"],
  [null],
];

// Sites read best as a desktop screen, the apps as a phone.
export const DEVICE: Record<string, Device> = {
  genichesk: "desktop",
  bilozerka: "desktop",
  repair: "desktop",
  yachtjet: "desktop",
  hourflow: "phone",
  frekwencjomat: "phone",
  fitplan: "phone",
};

export type ProofItem = { label: string; id: string | null; role: number };

export function proofOf(dict: Dict, role: number): ProofItem[] {
  const names = dict.approach.roles[role].proof.split(", ");
  const ids = PROOF_IDS[role] ?? [];
  // If a translation ever lists the names differently, nothing is linked rather than linked wrongly.
  const safe = ids.length === names.length;
  return names.map((label, i) => ({ label, id: safe ? (ids[i] ?? null) : null, role }));
}

export const allProof = (dict: Dict) => dict.approach.roles.flatMap((_, k) => proofOf(dict, k));

export const t = (lang: Lang) => strings[lang] ?? strings.en;

// Opens the shared project dialog and returns focus to whatever opened it.
export function useProject(dict: Dict) {
  const [open, setOpen] = useState<string | null>(null);
  const opener = useRef<HTMLElement | null>(null);
  const show = (id: string, el: HTMLElement) => {
    opener.current = el;
    setOpen(id);
  };
  const dialog = open ? (
    <ProjectDialog
      id={open}
      dict={dict}
      onClose={() => {
        setOpen(null);
        opener.current?.focus();
      }}
    />
  ) : null;
  return { show, dialog };
}

// A proof name: a button that opens the project when there is one, plain text otherwise.
export function ProofName({ item, show, className = "", children }: { item: ProofItem; show: (id: string, el: HTMLElement) => void; className?: string; children?: ReactNode }) {
  if (!item.id) return <span className={`${className} is-plain`}>{children ?? item.label}</span>;
  const id = item.id;
  return (
    <button type="button" className={className} onClick={(e) => show(id, e.currentTarget)} aria-haspopup="dialog">
      {children ?? item.label}
    </button>
  );
}

// A real screenshot of a project; when the project has its own dark mode, the dark screen is
// shown while the site is dark.
export function Shot({ id, device, sizes, className = "" }: { id: string; device?: Device; sizes: string; className?: string }) {
  const d = device ?? DEVICE[id] ?? "desktop";
  const dark = shots[id]?.themes.includes("dark");
  return (
    <span className={`ap-shot${dark ? " has-dark" : ""} ${className}`} data-device={d}>
      <Image className="is-light" src={shotSrc(id, d, "light")} alt="" fill sizes={sizes} loading="lazy" />
      {dark ? <Image className="is-dark" src={shotSrc(id, d, "dark")} alt="" fill sizes={sizes} loading="lazy" /> : null}
    </span>
  );
}
