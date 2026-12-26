"use client";

import { motion, useReducedMotion } from "motion/react";
import type { Dict } from "@/content/en";
import { site, type Lang } from "@/content/site";
import { SectionHead } from "../primitives";
import "./pricing.css";
import { text } from "./copy";
import { rows } from "./prices";

const money = (n: number, lang: Lang) =>
  lang === "pl"
    ? `${n.toLocaleString("pl-PL")}\u00a0zł`
    : lang === "uk"
      ? `${n.toLocaleString("uk-UA")}\u00a0€`
      : `€${n.toLocaleString("en-GB")}`;

// A short, plain price list: what you get, how long it usually takes and what it starts at.
export function Pricing({ lang }: { dict: Dict; lang: Lang }) {
  const t = text[lang];
  const reduce = useReducedMotion();
  const mail = (name?: string, price?: string) => {
    const subject = name ? `${t.mail.subject}: ${name}` : t.mail.subject;
    const body = [
      t.mail.hello,
      "",
      name ? `${t.mail.about}: ${name}${price ? ` (${price})` : ""}.` : "",
      "",
      t.mail.body,
      "",
    ].join("\r\n");
    return `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };
  return (
    <section
      id="pricing"
      className="db-section pr-section"
      aria-labelledby="pricing-title"
    >
      <SectionHead id="pricing" title={t.title} intro={t.intro} />
      <ul className="pr-list">
        {rows.map((r, i) => {
          const x = t.rows[r.id];
          const price = `${t.from} ${money(lang === "pl" ? r.pln : r.eur, lang)}${r.unit ? ` ${t.perHour}` : ""}`;
          return (
            <motion.li
              key={r.id}
              className="pr-row"
              initial={reduce ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -8% 0px" }}
              transition={{
                duration: 0.6,
                delay: i * 0.05,
                ease: [0.2, 0.8, 0.2, 1],
              }}
            >
              <h3 className="pr-name">{x.name}</h3>
              <p className="pr-what">{x.what}</p>
              <p className="pr-time">
                <span>{t.time}</span>
                {x.time}
              </p>
              <p className="pr-price">{price}</p>
              <a className="db-btn is-quiet pr-ask" href={mail(x.name, price)}>
                {t.askAbout}
                <span className="db-sr"> ({x.name})</span>
              </a>
            </motion.li>
          );
        })}
      </ul>
      <div className="pr-foot">
        <p className="pr-fine">
          {t.note} {t.factors}
        </p>
        <div className="pr-actions">
          <a className="db-btn" href={mail()}>
            {t.ask}
          </a>
          <a
            className="db-link"
            href={site.linkedin}
            target="_blank"
            rel="noopener noreferrer"
          >
            {t.linkedin}
          </a>
        </div>
      </div>
    </section>
  );
}
