"use client";

import Image from "next/image";
import { heroShots, projectById, site } from "@/content/site";
import { shotSrc } from "@/content/shots";
import { useWs } from "./model";
import { hostOf } from "./ui";

// The opening: what he does, who he is and the one next step, with a live preview pane beside it.
export function Intro() {
  const { dict, s, goTo, openProject } = useWs();
  const h = dict.hero;
  const main = projectById(heroShots.main);
  const phoneAlt = [h.alt.a, h.alt.b, h.alt.c];
  return (
    <section id="d1-intro" className="d1-sec d1-intro" aria-labelledby="d1-intro-h">
      <div className="d1-intro-text">
        <h1 id="d1-intro-h" className="d1-h1 ln" tabIndex={-1} data-focus>
          {h.title}
        </h1>
        <p className="d1-intro-ctx ln">{h.context}</p>
        <p className="d1-avail ln">
          <i className="d1-dot" aria-hidden="true" />
          {h.status}
        </p>
        <div className="d1-cta ln">
          <a className="d1-btn" href={`mailto:${site.email}`}>
            {h.primary}
          </a>
          <a
            className="d1-btn is-ghost"
            href="#d1-work"
            onClick={(e) => {
              e.preventDefault();
              goTo("work");
            }}
          >
            {h.secondary}
          </a>
        </div>
      </div>

      <figure className="d1-preview">
        <div className="d1-preview-bar">
          <span className="d1-preview-dots" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span className="d1-preview-title">{s.preview}</span>
          <span className="d1-preview-url">{main.url ? hostOf(main.url) : ""}</span>
          <button type="button" className="d1-preview-open" onClick={() => openProject(heroShots.main)}>
            {s.openTab}
            <span className="d1-sr"> ({dict.projects.items.genichesk.name})</span>
          </button>
        </div>
        <div className="d1-preview-stage">
          <span className="d1-preview-desk">
            <Image src={shotSrc(heroShots.main, "desktop", "light", 1)} alt={h.alt.main} fill sizes="(max-width: 900px) 100vw, 40vw" priority />
          </span>
          <span className="d1-preview-phones">
            {heroShots.phones.map((id, i) => (
              <span key={id} className="d1-phone">
                <Image src={shotSrc(id, "phone", "light", 1)} alt={phoneAlt[i]} fill sizes="10rem" priority={i === 0} />
              </span>
            ))}
          </span>
        </div>
        <figcaption className="d1-preview-cap">{dict.ui.screenNote}</figcaption>
      </figure>
    </section>
  );
}
