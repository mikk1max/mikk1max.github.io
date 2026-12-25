"use client";

import { useEffect, useState } from "react";
import type { Dict } from "@/content/en";
import type { Lang } from "@/content/site";
import { extra } from "@/design/copy";
import { Chrome, type Chapter } from "./Chrome";
import { Opening } from "./Opening";
import { Work } from "./Work";
import { Approach, Experience, Proof, Services, Tools } from "./Scenes";
import { Awards, Education } from "./Records";
import { Archive } from "./Archive";
import { Closing } from "./Closing";
import { s3 } from "./strings";

export function Film({ lang, dict, fontVars }: { lang: Lang; dict: Dict; fontVars: string }) {
  const chapters: Chapter[] = [
    { id: "d3-work", label: dict.nav.work },
    { id: "d3-approach", label: dict.nav.approach },
    { id: "d3-services", label: dict.nav.services },
    { id: "d3-experience", label: dict.nav.experience },
    { id: "d3-tools", label: dict.stack.title },
    { id: "d3-proof", label: dict.proof.title },
    { id: "d3-education", label: dict.education.title },
    { id: "d3-awards", label: dict.awards.title },
    { id: "d3-projects", label: dict.projects.title },
    { id: "d3-start", label: extra[lang].start },
    { id: "d3-contact", label: dict.nav.contact },
  ];
  const [active, setActive] = useState("");
  const ids = chapters.map((c) => c.id).join(",");

  useEffect(() => {
    const els = ids
      .split(",")
      .map((i) => document.getElementById(i))
      .filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    els.forEach((el) => io.observe(el));
    const top = () => {
      if (window.scrollY < window.innerHeight * 0.5) setActive("");
    };
    window.addEventListener("scroll", top, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", top);
    };
  }, [ids]);

  return (
    <div className={`d3 ${fontVars}`} id="top">
      <a className="d3-skip" href="#main">
        {dict.ui.skip}
      </a>
      <Chrome lang={lang} dict={dict} chapters={chapters} active={active} />
      <main id="main">
        <Opening dict={dict} />
        <Work dict={dict} />
        <Approach dict={dict} />
        <Services dict={dict} />
        <Experience dict={dict} />
        <Tools dict={dict} />
        <Proof dict={dict} lang={lang} />
        <Education dict={dict} />
        <Awards dict={dict} />
        <Archive dict={dict} />
        <Closing dict={dict} />
      </main>
      <footer className="d3-foot">
        <p>{dict.footer.rights}</p>
        <p>{s3[lang].built}</p>
        <a className="d3-link" href="#top">
          {dict.footer.top}
        </a>
      </footer>
    </div>
  );
}
