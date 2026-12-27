"use client";

import { useEffect, useState } from "react";
import type { Dict } from "@/content/en";
import type { Lang } from "@/content/site";
import { Chrome, type NavItem } from "./Chrome";
import { extra } from "./copy";
import { Hero } from "./Hero";
import { ProjectIndex } from "./ProjectIndex";
import { Experience, Proof, Tools } from "./Interactive";
import { Approach } from "./Approach";
import { Contact, Education } from "./Sections";
import { Services } from "./services";
import { Pricing } from "./pricing";
import { Work } from "./Work";

export function Home({ lang, dict }: { lang: Lang; dict: Dict }) {
  const items: NavItem[] = [
    { id: "work", label: dict.nav.work },
    { id: "approach", label: dict.nav.approach },
    { id: "services", label: dict.nav.services },
    { id: "experience", label: dict.nav.experience },
    { id: "tools", label: extra[lang].tools },
    { id: "proof", label: dict.proof.title },
    { id: "education", label: dict.education.title },
    { id: "projects", label: dict.projects.title },
    { id: "pricing", label: extra[lang].start },
    { id: "contact", label: dict.nav.contact },
  ];
  const [active, setActive] = useState("");

  useEffect(() => {
    const els = items
      .map((i) => document.getElementById(i.id))
      .filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    // Before the first section reaches the middle of the screen nothing is current; from then on the
    // first section is current until the observer reports a later one.
    const top = () => {
      const first = els[0];
      if (!first) return;
      const before =
        first.getBoundingClientRect().top > window.innerHeight * 0.5;
      setActive((a) => (before ? "" : a === "" ? first.id : a));
    };
    top();
    window.addEventListener("scroll", top, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", top);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang]);

  return (
    <div className="db" id="top">
      <a className="db-skip" href="#main">
        {dict.ui.skip}
      </a>
      <div className="db-cols" aria-hidden="true">
        {Array.from({ length: 12 }, (_, i) => (
          <i key={i} />
        ))}
      </div>
      <Chrome lang={lang} dict={dict} items={items} active={active} />
      <main id="main" className="db-main">
        <Hero dict={dict} />
        <Work dict={dict} />
        <Approach dict={dict} lang={lang} />
        <Services dict={dict} lang={lang} />
        <Experience dict={dict} />
        <Tools dict={dict} />
        <Proof dict={dict} />
        <Education dict={dict} lang={lang} />
        <ProjectIndex dict={dict} lang={lang} />
        <Pricing dict={dict} lang={lang} />
        <Contact dict={dict} />
      </main>
      <footer className="db-foot">
        <div className="db-foot-in">
          <div className="db-foot-base">
            <p>{dict.footer.rights}</p>
            <p>{extra[lang].built}</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
