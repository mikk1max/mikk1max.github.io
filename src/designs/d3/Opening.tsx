"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import type { Dict } from "@/content/en";
import { heroShots, site } from "@/content/site";
import { shotSrc } from "@/content/shots";
import { Words, usePin } from "./fx";

// The opening shot. The statement and the offer sit over a small frame of the Henichesk portal;
// as you scroll the frame widens to fill the screen and three phones rise in front of it.
export function Opening({ dict }: { dict: Dict }) {
  const h = dict.hero;
  const ref = useRef<HTMLElement>(null);
  const pin = usePin();
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });

  const copyY = useTransform(p, [0, 0.4], ["0vh", "-16vh"]);
  const copyO = useTransform(p, (v) => Math.max(0, 1 - v / 0.3));
  const fx = useTransform(p, [0, 0.62], ["21vw", "0vw"]);
  const fy = useTransform(p, [0, 0.62], ["31vh", "0vh"]);
  const fs = useTransform(p, [0, 0.62], [0.5, 1]);
  const y1 = useTransform(p, [0.3, 0.78], ["70vh", "0vh"]);
  const y2 = useTransform(p, [0.36, 0.86], ["80vh", "0vh"]);
  const y3 = useTransform(p, [0.42, 0.94], ["90vh", "0vh"]);
  const ys = [y1, y2, y3];
  const alts = [h.alt.a, h.alt.b, h.alt.c];

  return (
    <section ref={ref} className="d3-open" aria-labelledby="d3-open-title">
      <div className="d3-open-stage">
        <motion.div className="d3-open-copy" style={pin ? { y: copyY, opacity: copyO } : undefined}>
          <Words as="h1" id="d3-open-title" className="d3-open-title" text={h.title} now delay={0.15} step={0.07} />
          <div className="d3-open-row">
            <p className="d3-open-context">{h.context}</p>
            <div className="d3-open-cta">
              <a className="d3-btn" href={`mailto:${site.email}`}>
                {h.primary}
              </a>
              <a className="d3-link" href="#d3-work">
                {h.secondary}
              </a>
            </div>
            <p className="d3-open-status">
              <i aria-hidden="true" />
              {h.status}
            </p>
          </div>
        </motion.div>

        <div className="d3-open-shot">
          <motion.div className="d3-open-frame" style={pin ? { x: fx, y: fy, scale: fs } : undefined}>
            <Image src={shotSrc(heroShots.main, "desktop", "light")} alt={h.alt.main} width={1440} height={900} sizes="(min-width: 820px) 88vw, 100vw" priority />
          </motion.div>
          <div className="d3-open-phones">
            {heroShots.phones.map((id, i) => (
              <motion.div key={id} className="d3-open-phone" style={pin ? { y: ys[i] } : undefined}>
                <Image src={shotSrc(id, "phone", "light")} alt={alts[i]} width={720} height={1565} sizes="(min-width: 820px) 12vw, 30vw" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
