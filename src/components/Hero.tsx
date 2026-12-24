"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import type { Dict } from "@/content/en";
import { site } from "@/content/site";
import { Words } from "./Reveal";

const ease = [0.2, 0.7, 0.2, 1] as const;

export function Hero({ dict }: { dict: Dict }) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const workY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "14%"]);
  const phoneY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "-22%"]);
  const reveal = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { clipPath: "inset(0 0 100% 0)", opacity: 0.4 },
          animate: { clipPath: "inset(0 0 0% 0)", opacity: 1 },
          transition: { duration: 1.1, ease, delay },
        };
  const rise = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { y: 90, opacity: 0 },
          animate: { y: 0, opacity: 1 },
          transition: { duration: 1, ease, delay },
        };

  return (
    <section id="top" className="hero" ref={ref}>
      <motion.figure className="hero-work" style={{ y: workY }} {...reveal(0.15)}>
        <Image
          src="/work/genichesk-d.webp"
          alt={dict.hero.alt.main}
          width={1440}
          height={900}
          priority
          sizes="(max-width: 900px) 100vw, 58vw"
        />
      </motion.figure>

      <motion.div className="hero-phones" style={{ y: phoneY }}>
        {[
          { src: "/work/bilozerka-m.webp", alt: dict.hero.alt.a },
          { src: "/work/frekwencjomat-m.webp", alt: dict.hero.alt.b },
          { src: "/work/hourflow-m.webp", alt: dict.hero.alt.c },
        ].map((p, i) => (
          <motion.figure key={p.src} className="phone" {...rise(0.55 + i * 0.12)}>
            <Image src={p.src} alt={p.alt} width={430} height={932} sizes="(max-width: 900px) 30vw, 11vw" priority />
          </motion.figure>
        ))}
      </motion.div>

      <div className="hero-copy">
        <h1 className="hero-title">
          <Words text={dict.hero.title} delay={0.1} />
        </h1>
        <motion.p
          className="hero-context"
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease, delay: 0.7 }}
        >
          {dict.hero.context}
        </motion.p>
        <motion.div
          className="hero-actions"
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease, delay: 0.85 }}
        >
          <a className="btn btn-primary" href={`mailto:${site.email}`}>
            {dict.hero.primary}
          </a>
          <a className="btn btn-quiet" href="#work">
            {dict.hero.secondary}
          </a>
        </motion.div>
        <p className="hero-status">
          <span className="dot" aria-hidden="true" />
          {dict.hero.status}
        </p>
      </div>
    </section>
  );
}
