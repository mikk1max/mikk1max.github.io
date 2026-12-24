"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import type { Dict } from "@/content/en";
import { heroShots, site } from "@/content/site";
import { shotSrc, shots } from "@/content/shots";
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
          src={shotSrc(heroShots.main, "desktop", "light")}
          alt={dict.hero.alt.main}
          width={shots[heroShots.main].size.desktop[0]}
          height={shots[heroShots.main].size.desktop[1]}
          priority
          sizes="(max-width: 900px) 100vw, 58vw"
        />
      </motion.figure>

      <motion.div className="hero-phones" style={{ y: phoneY }}>
        {[
          { id: heroShots.phones[0], alt: dict.hero.alt.a },
          { id: heroShots.phones[1], alt: dict.hero.alt.b },
          { id: heroShots.phones[2], alt: dict.hero.alt.c },
        ].map((p, i) => (
          <motion.figure key={p.id} className="phone" {...rise(0.55 + i * 0.12)}>
            <Image
              src={shotSrc(p.id, "phone", "light")}
              alt={p.alt}
              width={shots[p.id].size.phone[0]}
              height={shots[p.id].size.phone[1]}
              sizes="(max-width: 900px) 30vw, 11vw"
              priority
            />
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
