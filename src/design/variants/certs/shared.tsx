import Image from "next/image";
import type { Dict } from "@/content/en";
import { credentials, type Credential } from "@/content/credentials";
import type { VariantProps } from "../types";

export type Cert = { id: string; name: string; detail: string; when: string };
export type Creds = Record<string, Credential | undefined>;
// `items` and `creds` default to the real data; they exist so a layout can be tried with other content.
export type CertProps = VariantProps & { items?: readonly Cert[]; creds?: Creds };

export function useCerts({ dict, items, creds }: CertProps) {
  return { list: items ?? dict.education.certificates.items, files: creds ?? (credentials as Creds) };
}

// "Sep 2026", "wrz 2026", "вер. 2026" -> "2026"
export function yearOf(when: string) {
  return when.match(/\d{4}/)?.[0] ?? when;
}

export function hasFiles(c?: Credential) {
  return Boolean(c && (c.pdf || c.online));
}

export function CertHeading({ dict }: { dict: Dict }) {
  return (
    <h3 className="db-h3 db-edu-sub" id="edu-cert">
      {dict.education.certificates.title}
    </h3>
  );
}

// The document itself. Landscape scans all get one box (white bars where the proportions differ),
// portrait scans get the same height. Size comes from --th on any ancestor.
export function Thumb({ c }: { c: Credential }) {
  if (!c.image) return null;
  return (
    <span className={`ce-th${c.wide ? " is-wide" : ""}`}>
      {/* A4-like proportions, so the box is right before the scan arrives */}
      <Image src={c.image} alt="" width={c.wide ? 1400 : 990} height={c.wide ? 1000 : 1400} sizes="16rem" draggable={false} />
    </span>
  );
}

// Stand-in for an entry without a scan: the issuer set as the cover of a document.
export function Cover({ e }: { e: Cert }) {
  return (
    <span className="ce-cover" aria-hidden="true">
      <span className="ce-cover-who">{e.detail}</span>
      <span className="ce-cover-year">{yearOf(e.when)}</span>
    </span>
  );
}

export function DocOrCover({ e, c }: { e: Cert; c?: Credential }) {
  return c?.image ? <Thumb c={c} /> : <Cover e={e} />;
}

export function Links({ c, dict, name, className = "" }: { c?: Credential; dict: Dict; name: string; className?: string }) {
  if (!hasFiles(c)) return null;
  return (
    <span className={`ce-links ${className}`}>
      {c?.online ? (
        <a className="db-link" href={c.online} target="_blank" rel="noopener noreferrer">
          {dict.ui.viewer.online}
          <span className="db-sr"> ({name})</span>
        </a>
      ) : null}
      {c?.pdf ? (
        <a className="db-link" href={c.pdf} target="_blank" rel="noopener noreferrer">
          {dict.ui.viewer.pdf}
          <span className="db-sr"> ({name})</span>
        </a>
      ) : null}
    </span>
  );
}
