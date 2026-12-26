"use client";

import { useEffect, useState } from "react";
import type { Dict } from "@/content/en";
import type { Lang } from "@/content/site";
import { Chrome, type NavItem } from "./Chrome";
import { extra } from "./copy";
import { Facts } from "./Facts";
import { Hero } from "./Hero";
import { ProjectIndex } from "./ProjectIndex";
import { Approach, Experience, Proof, Services, Tools } from "./Interactive";
import { Awards, Contact, Education, Start } from "./Sections";
import { Work } from "./Work";

export function Home({ lang, dict }: { lang: Lang; dict: Dict }) {
  const items: NavItem[] = [
    { id: "work", label: dict.nav.work },
    { id: "projects", label: dict.projects.title },
    { id: "services", label: dict.nav.services },
    { id: "approach", label: dict.nav.approach },
    { id: "experience", label: dict.nav.experience },
    { id: "tools", label: dict.stack.title },
    { id: "proof", label: dict.proof.title },
    { id: "education", label: dict.education.title },
    { id: "awards", label: dict.awards.title },
    { id: "start", label: extra[lang].start },
    { id: "contact", label: dict.nav.contact },
  ];
  const [active, setActive] = useState("");

  useEffect(() => {
    const els = items.map((i) => document.getElementById(i.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    const top = () => {
      if (window.scrollY < window.innerHeight * 0.4) setActive("");
    };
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
        <Hero dict={dict} lang={lang} />
        <Work dict={dict} />
        <Facts dict={dict} lang={lang} />
        <ProjectIndex dict={dict} />
        <Services dict={dict} />
        <Approach dict={dict} />
        <Experience dict={dict} lang={lang} />
        <Tools dict={dict} />
        <Proof dict={dict} />
        <Education dict={dict} />
        <Awards dict={dict} />
        <Start dict={dict} />
        <Contact dict={dict} />
      </main>
      <footer className="db-foot">
        <div className="db-foot-in">
          <p>{dict.footer.rights}</p>
          <p>{extra[lang].built}</p>
          <a className="db-link" href="#top">
            {dict.footer.top}
          </a>
        </div>
      </footer>
    </div>
  );
}
