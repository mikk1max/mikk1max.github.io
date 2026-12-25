"use client";

import Image from "next/image";
import { credentials } from "@/content/credentials";
import { useWs } from "./model";
import { Arrow, Head, Section } from "./ui";

// Thumbnail of a scanned document (opens a preview) and its document links.
function Doc({ id, name, big = false, show = "both" }: { id: string; name: string; big?: boolean; show?: "both" | "thumb" | "links" }) {
  const { dict, s, openDoc } = useWs();
  const c = credentials[id];
  if (!c) return null;
  return (
    <div className={`d1-doc-links${big ? " is-big" : ""}`}>
      {c.image && show !== "links" ? (
        <button type="button" className={`d1-thumb${c.wide ? " is-wide" : ""}${big ? " is-big" : ""}`} onClick={() => openDoc(id, name)}>
          <Image src={c.image} alt="" width={big ? 640 : 160} height={big ? 640 : 160} sizes={big ? "(max-width: 900px) 90vw, 22rem" : "8rem"} />
          <span className="d1-sr">
            {s.docPreview}: {name}
          </span>
        </button>
      ) : null}
      {show !== "thumb" && (c.online || c.pdf) ? <span className="d1-doc-a">
        {c.online ? (
          <a className="d1-link" href={c.online} target="_blank" rel="noopener noreferrer">
            {dict.ui.viewer.online}
            <Arrow />
            <span className="d1-sr"> ({name})</span>
          </a>
        ) : null}
        {c.pdf ? (
          <a className="d1-link" href={c.pdf} target="_blank" rel="noopener noreferrer">
            {dict.ui.viewer.pdf}
            <Arrow />
            <span className="d1-sr"> ({name})</span>
          </a>
        ) : null}
      </span> : null}
    </div>
  );
}

export function Education() {
  const { dict } = useWs();
  const e = dict.education;
  const l = dict.languages;
  return (
    <Section id="education">
      <Head id="education" title={e.title} />

      <div className="d1-edu-block">
        <h3 className="d1-sub ln" id="d1-edu-uni">
          {e.universities.title}
        </h3>
        <ul className="d1-unis" aria-labelledby="d1-edu-uni">
          {e.universities.items.map((u) => (
            <li key={u.id} className="d1-uni">
              <p className="d1-when">{u.when}</p>
              <div>
                <h4 className="d1-h4">{u.name}</h4>
                <p className="d1-body">{u.detail}</p>
                {"moved" in u && u.moved ? <p className="d1-comment">{u.moved}</p> : null}
              </div>
              <Doc id={u.id} name={u.name} />
            </li>
          ))}
        </ul>
      </div>

      <div className="d1-edu-block">
        <h3 className="d1-sub ln" id="d1-edu-cert">
          {e.certificates.title}
        </h3>
        <ul className="d1-certs" aria-labelledby="d1-edu-cert">
          {e.certificates.items.map((c) => (
            <li key={c.id} className="d1-cert">
              <Doc id={c.id} name={c.name} show="thumb" />
              <div className="d1-cert-text">
                <h4 className="d1-h4">{c.name}</h4>
                <p className="d1-body">{c.detail}</p>
                <p className="d1-when">{c.when}</p>
                <Doc id={c.id} name={c.name} show="links" />
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div className="d1-edu-block">
        <h3 className="d1-sub ln" id="d1-edu-lang">
          {l.title}
        </h3>
        <ul className="d1-langlist" aria-labelledby="d1-edu-lang">
          {l.items.map((x) => (
            <li key={x.name}>
              <p className="d1-h4">{x.name}</p>
              <p className="d1-body">{x.level}</p>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

export function Awards() {
  const { dict } = useWs();
  const a = dict.awards;
  return (
    <Section id="awards">
      <Head id="awards" title={a.title} />
      <ul className="d1-awards">
        {a.items.map((x) => (
          <li key={x.id} className="d1-award">
            <Doc id={x.id} name={x.name} big />
            <div className="d1-award-text">
              <p className="d1-kicker">
                {x.kind}, {x.when}
              </p>
              <h3 className="d1-h3 ln">{x.name}</h3>
              <p className="d1-body">{x.detail}</p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
