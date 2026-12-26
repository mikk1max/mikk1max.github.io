"use client";

import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { useState } from "react";
import type { Dict } from "@/content/en";
import { site, type Lang } from "@/content/site";
import { SectionHead } from "../primitives";
import { text } from "./copy";
import { currencyOf, estimate, itemById, money, separately, type Estimate } from "./estimate";
import { bundles, hours, items, type Bundle, type ItemId, type PriceItem } from "./prices";
import "./pricing.css";

const EASE = [0.2, 0.8, 0.2, 1] as const;
type T = (typeof text)[Lang];

function Tick() {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="square" aria-hidden="true">
      <path d="M5 12.5l4.5 4.5L19.5 7" />
    </svg>
  );
}

function PlusMinus({ plus }: { plus?: boolean }) {
  return (
    <svg viewBox="0 0 20 20" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
      <path d={plus ? "M3 10h14M10 3v14" : "M3 10h14"} />
    </svg>
  );
}

const plain = (s: string) => s.replace(/[\u00a0\u202f]/g, " ");

function priceOf(it: PriceItem, t: T, lang: Lang) {
  const cur = currencyOf(lang);
  const unit = it.unit === "month" ? ` ${t.perMonth}` : it.unit === "hour" ? ` ${t.perHour}` : "";
  return `${t.from}\u00a0${money(it.from[cur], lang)}${unit}`;
}

function timelineOf(e: Estimate, t: T) {
  if (e.weeks) return t.weeks(e.weeks[0], e.weeks[1]) + (e.openTimeline ? `, ${t.restAgreed}` : "");
  if (e.openTimeline) return t.agreed.charAt(0).toUpperCase() + t.agreed.slice(1);
  return "";
}

// The big figure: the one-off total, or the monthly fee when only monthly support is ticked.
function headline(e: Estimate, t: T, lang: Lang) {
  if (e.oneOff > 0) return `${t.from}\u00a0${money(e.oneOff, lang)}`;
  if (e.monthly > 0) return `${t.from}\u00a0${money(e.monthly, lang)} ${t.perMonth}`;
  return "";
}

function monthlyNote(e: Estimate, t: T, lang: Lang) {
  if (!e.monthly || !e.oneOff) return "";
  return `${e.monthlyAfterBundle ? t.estimate.supportThen : t.estimate.supportPlus} ${t.from}\u00a0${money(e.monthly, lang)}\u00a0${t.perMonth}`;
}

function mailto(e: Estimate, sel: ItemId[], hourCount: number, t: T, lang: Lang) {
  if (!e.count) return `mailto:${site.email}?subject=${encodeURIComponent(t.mail.subject)}`;
  const names = items.filter((i) => sel.includes(i.id)).map((i) => t.items[i.id].name);
  const body: string[] = [t.mail.hello, "", t.mail.want];
  for (const it of items) {
    if (!sel.includes(it.id)) continue;
    const extra = it.unit === "hour" ? `, ${hourCount} ${t.hourShort}` : "";
    body.push(`- ${t.items[it.id].name} (${priceOf(it, t, lang)}${extra})`);
  }
  for (const l of e.lines) if (l.kind === "bundle") body.push(`${t.mail.bundle}: ${t.bundles[l.id].name} (${t.from} ${money(l.amount, lang)})`);
  body.push("", `${t.mail.estimate}: ${headline(e, t, lang)} ${t.estimate.net}`);
  const m = monthlyNote(e, t, lang);
  if (m) body.push(m);
  const tl = timelineOf(e, t);
  if (tl) body.push(`${t.mail.timeline}: ${tl}`);
  body.push("", t.mail.about, "", "");
  const subject = `${t.mail.subject}: ${names.join(", ")}`;
  return `mailto:${site.email}?subject=${encodeURIComponent(plain(subject))}&body=${encodeURIComponent(plain(body.join("\r\n")))}`;
}

function ItemRow({ it, on, onToggle, t, lang, hourCount, setHours }: { it: PriceItem; on: boolean; onToggle: () => void; t: T; lang: Lang; hourCount: number; setHours: (n: number) => void }) {
  const id = `pr-${it.id}`;
  const meta = it.unit === "month" ? t.monthly : it.unit === "hour" ? t.minHour : `${t.time}: ${it.weeks ? t.weeks(it.weeks[0], it.weeks[1]) : t.agreed}`;
  return (
    <li className={`pr-row${on ? " is-on" : ""}`}>
      <span className="pr-ctl">
        <input type="checkbox" id={id} className="pr-box" checked={on} onChange={onToggle} aria-describedby={`${id}-d ${id}-m`} />
        <Tick />
      </span>
      <label htmlFor={id} className="pr-line">
        <span className="pr-name">{t.items[it.id].name}</span>
        <span className="pr-dots" aria-hidden="true" />
        <span className="pr-price">{priceOf(it, t, lang)}</span>
      </label>
      <p className="pr-desc" id={`${id}-d`}>
        {t.items[it.id].what}
      </p>
      <p className="pr-meta" id={`${id}-m`}>
        {meta}
      </p>
      {it.unit === "hour" && on ? (
        <div className="pr-hours" role="group" aria-label={t.hours.label}>
          <span className="pr-hours-label" aria-hidden="true">
            {t.hours.label}
          </span>
          <button type="button" className="pr-step" aria-label={t.hours.less} aria-disabled={hourCount <= hours.min} onClick={() => setHours(Math.max(hours.min, hourCount - 1))}>
            <PlusMinus />
          </button>
          <output className="pr-hours-n" aria-live="polite">
            {hourCount}&nbsp;{t.hourShort}
          </output>
          <button type="button" className="pr-step" aria-label={t.hours.more} aria-disabled={hourCount >= hours.max} onClick={() => setHours(Math.min(hours.max, hourCount + 1))}>
            <PlusMinus plus />
          </button>
          <span className="pr-hours-sum">= {money(it.from[currencyOf(lang)] * hourCount, lang)}</span>
        </div>
      ) : null}
    </li>
  );
}

function BundleRow({ b, on, onToggle, t, lang }: { b: Bundle; on: boolean; onToggle: () => void; t: T; lang: Lang }) {
  const cur = currencyOf(lang);
  const id = `pr-b-${b.id}`;
  return (
    <li className={`pr-row is-bundle${on ? " is-on" : ""}`}>
      <span className="pr-ctl">
        <button type="button" className="pr-box" aria-pressed={on} aria-labelledby={`${id}-n ${id}-a`} aria-describedby={`${id}-d ${id}-m`} onClick={onToggle} />
        <Tick />
      </span>
      <span className="pr-line" aria-hidden="true">
        <span className="pr-name" id={`${id}-n`}>
          {t.bundles[b.id].name}
        </span>
        <span className="pr-dots" />
        <span className="pr-price">
          {t.from}&nbsp;{money(b.price[cur], lang)}
        </span>
      </span>
      <span className="db-sr" id={`${id}-a`}>
        {t.addBundle}, {t.from} {money(b.price[cur], lang)}
      </span>
      <p className="pr-desc" id={`${id}-d`}>
        {t.bundles[b.id].what}
      </p>
      <p className="pr-meta" id={`${id}-m`}>
        {t.separately} <s>{money(separately(b, cur), lang)}</s>
      </p>
    </li>
  );
}

function Receipt({ e, sel, t, lang, hourCount, onClear }: { e: Estimate; sel: ItemId[]; t: T; lang: Lang; hourCount: number; onClear: () => void }) {
  const big = headline(e, t, lang);
  const tl = timelineOf(e, t);
  const note = monthlyNote(e, t, lang);
  const supportLine = sel.includes("support") && !e.monthlyAfterBundle;
  const dot = (x: string) => (x.endsWith(".") ? x : `${x}.`);
  const status = e.count ? [dot(`${t.estimate.total}: ${big}`), note ? dot(note) : "", tl ? dot(`${t.estimate.timeline}: ${tl}`) : ""].join(" ") : "";
  return (
    <aside id="pr-estimate" className="pr-est" aria-labelledby="pr-est-title">
      <div className="pr-est-head">
        <h3 className="pr-est-title" id="pr-est-title">
          {t.estimate.title}
        </h3>
        {e.count ? (
          <button type="button" className="pr-clear" onClick={onClear}>
            {t.estimate.clear}
          </button>
        ) : null}
      </div>

      {e.count ? (
        <ul className="pr-lines">
          <AnimatePresence initial={false} mode="popLayout">
            {e.lines.map((l) => (
              <motion.li
                key={l.kind + l.id}
                layout="position"
                className={`pr-l${l.kind === "bundle" ? " is-bundle" : ""}`}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, transition: { duration: 0.15 } }}
                transition={{ duration: 0.45, ease: EASE }}
              >
                <span className="pr-l-name">
                  {l.kind === "bundle" ? t.bundles[l.id].name : t.items[l.id].name}
                  {l.kind === "item" && l.hours ? `, ${l.hours}\u00a0${t.hourShort}` : ""}
                </span>
                <span className="pr-l-amt">{money(l.amount, lang)}</span>
                {l.kind === "bundle" ? (
                  <span className="pr-l-save">
                    {t.estimate.saving}: &minus;{money(l.saving, lang)}
                  </span>
                ) : null}
              </motion.li>
            ))}
            {supportLine ? (
              <motion.li
                key="support"
                layout="position"
                className="pr-l"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, transition: { duration: 0.15 } }}
                transition={{ duration: 0.45, ease: EASE }}
              >
                <span className="pr-l-name">{t.items.support.name}</span>
                <span className="pr-l-amt">
                  {money(itemById("support").from[currencyOf(lang)], lang)} {t.perMonth}
                </span>
              </motion.li>
            ) : null}
          </AnimatePresence>
        </ul>
      ) : (
        <p className="pr-empty">{t.estimate.empty}</p>
      )}

      {e.count ? (
        <div className="pr-total">
          <p className="pr-total-label">{t.estimate.total}</p>
          <p className="pr-total-num">
            <AnimatePresence initial={false} mode="popLayout">
              <motion.span
                key={big}
                className="pr-total-v"
                initial={{ y: "70%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                exit={{ y: "-70%", opacity: 0 }}
                transition={{ duration: 0.5, ease: EASE }}
              >
                {big}
              </motion.span>
            </AnimatePresence>
          </p>
          {note ? <p className="pr-total-note">{note}</p> : null}
          {tl ? (
            <p className="pr-total-time">
              <span>{t.estimate.timeline}</span> {tl}
            </p>
          ) : null}
        </div>
      ) : null}

      <div className="pr-cta">
        <a className="db-btn pr-send" href={mailto(e, sel, hourCount, t, lang)}>
          {e.count ? t.estimate.send : t.estimate.write}
        </a>
        <a className="db-link" href={site.linkedin} target="_blank" rel="noopener noreferrer">
          {t.estimate.linkedin}
        </a>
      </div>
      <p className="pr-fine">{t.estimate.fine}</p>
      <p className="db-sr" role="status">
        {status}
      </p>
    </aside>
  );
}

export function Pricing({ lang }: { dict: Dict; lang: Lang }) {
  const t = text[lang];
  const cur = currencyOf(lang);
  const [sel, setSel] = useState<ItemId[]>([]);
  const [hourCount, setHourCount] = useState(hours.start);
  const e = estimate(sel, hourCount, cur);

  const toggle = (id: ItemId) => setSel((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));
  const bundleOn = (b: Bundle) => b.items.every((id) => sel.includes(id));
  const toggleBundle = (b: Bundle) =>
    setSel((s) => (b.items.every((id) => s.includes(id)) ? s.filter((x) => !b.items.includes(x)) : [...s, ...b.items.filter((x) => !s.includes(x))]));

  const groups: { key: "build" | "care"; list: PriceItem[] }[] = [
    { key: "build", list: items.filter((i) => i.group === "build") },
    { key: "care", list: items.filter((i) => i.group === "care") },
  ];
  const big = headline(e, t, lang);

  return (
    <MotionConfig reducedMotion="user">
      <section id="pricing" className="db-section pr-section" aria-labelledby="pricing-title">
        <SectionHead id="pricing" title={t.title} intro={t.intro} />
        <div className="pr-grid">
          <div className="pr-list">
            {groups.map((g) => (
              <div className="pr-group" key={g.key}>
                <h3 className="pr-group-title" id={`pr-g-${g.key}`}>
                  {t.groups[g.key]}
                </h3>
                <ul className="pr-rows" aria-labelledby={`pr-g-${g.key}`}>
                  {g.list.map((it) => (
                    <ItemRow
                      key={it.id}
                      it={it}
                      on={sel.includes(it.id)}
                      onToggle={() => toggle(it.id)}
                      t={t}
                      lang={lang}
                      hourCount={hourCount}
                      setHours={setHourCount}
                    />
                  ))}
                </ul>
              </div>
            ))}
            <div className="pr-group">
              <h3 className="pr-group-title" id="pr-g-bundles">
                {t.groups.bundles}
              </h3>
              <ul className="pr-rows" aria-labelledby="pr-g-bundles">
                {bundles.map((b) => (
                  <BundleRow key={b.id} b={b} on={bundleOn(b)} onToggle={() => toggleBundle(b)} t={t} lang={lang} />
                ))}
              </ul>
            </div>
            <div className={`pr-dock${e.count ? " is-on" : ""}`} aria-hidden={!e.count} inert={!e.count}>
              <p className="pr-dock-sum">
                <span className="pr-dock-n">{t.estimate.chosen(e.count)}</span>
                <span className="pr-dock-v">{big}</span>
              </p>
              <a className="pr-dock-go" href="#pr-estimate">
                {t.estimate.see}
              </a>
            </div>
          </div>
          <Receipt e={e} sel={sel} t={t} lang={lang} hourCount={hourCount} onClear={() => setSel([])} />
        </div>

        <div className="pr-more">
          <div className="pr-factors">
            <h3 className="pr-group-title">{t.factors.title}</h3>
            <dl className="pr-dl">
              {t.factors.items.map((f) => (
                <div key={f.name}>
                  <dt>{f.name}</dt>
                  <dd>{f.what}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="pr-steps">
            <h3 className="pr-group-title">{t.steps.title}</h3>
            <ol className="pr-ol">
              {t.steps.items.map((s, i) => (
                <li key={s.name}>
                  <span className="pr-ol-n" aria-hidden="true">
                    {i + 1}
                  </span>
                  <p className="pr-ol-name">{s.name}</p>
                  <p className="pr-ol-what">{s.what}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
