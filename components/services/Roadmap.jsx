"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Photo, PHOTOS } from "./Visuals";
import { ROADMAP } from "@/lib/services";

const PHASES = ROADMAP.phases;
const N = PHASES.length;
const IMAGES = [
  [PHOTOS.team, "object-[40%_40%]"],
  [PHOTOS.desk, "object-[50%_45%]"],
  [PHOTOS.portrait, "object-[50%_24%]"],
];

/** [input range, output range] for a "peak at phase i" curve, kept inside 0..1 and strictly increasing. */
function peak(i, [before, mid, after], reach = 1) {
  const c = i / (N - 1);
  const step = (1 / (N - 1)) * reach;
  if (i === 0) return [[0, step], [mid, after]];
  if (i === N - 1) return [[1 - step, 1], [before, mid]];
  return [[c - step, c, c + step], [before, mid, after]];
}

function Phase({ ph, i, p }) {
  const ix = peak(i, [14, 0, -14]);
  const co = peak(i, [0.25, 1, 0.25], 0.7);
  const cy = peak(i, [40, 0, -40]);
  const fs = peak(i, [0.94, 1, 0.94]);
  const imgX = useTransform(p, ix[0], ix[1].map((v) => `${v}%`));
  const textOpacity = useTransform(p, co[0], co[1]);
  const textY = useTransform(p, cy[0], cy[1]);
  const frameScale = useTransform(p, fs[0], fs[1]);

  return (
    <div className="flex h-full shrink-0 items-center px-4 md:px-12" style={{ flexBasis: `${100 / N}%` }}>
      <div className="mx-auto grid w-full max-w-[1200px] items-center gap-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
        <motion.div
          style={{ scale: frameScale }}
          className="relative h-[clamp(190px,34svh,420px)] overflow-hidden rounded-[2rem] lg:h-[min(52svh,460px)]"
        >
          <motion.div style={{ x: imgX }} className="absolute inset-y-0 -inset-x-[14%]">
            <Photo src={IMAGES[i][0]} pos={IMAGES[i][1]} className="h-full w-full" sizes="(min-width:1024px) 55vw, 100vw" />
          </motion.div>
          <span className="absolute bottom-4 left-4 rounded-full bg-[#2FE37A] px-4 py-2 font-heading text-[clamp(1.05rem,1.8vw,1.4rem)] font-medium tracking-[-0.02em] text-black">
            {ph.when}
          </span>
        </motion.div>

        <motion.div style={{ opacity: textOpacity, y: textY }}>
          <h3 className="font-heading text-[clamp(1.4rem,2.3vw,2rem)] font-medium leading-[1.1] tracking-[-0.025em] text-black">
            {ph.title}
          </h3>
          <p className="mt-3 font-body text-[0.95rem] leading-relaxed text-[#52525b]">{ph.text}</p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {ph.chips.map((c) => (
              <li
                key={c}
                className="rounded-full bg-[#f4f4f5] px-3.5 py-1.5 font-body text-[11px] uppercase tracking-[0.06em] text-black ring-1 ring-black/10 transition-colors duration-300 hover:bg-[#2FE37A]"
              >
                {c}
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </div>
  );
}

function Stop({ ph, i, p }) {
  const c = i / (N - 1);
  const a = Math.max(0, c - 0.08);
  const b = Math.max(c, a + 0.02);
  const bg = useTransform(p, [a, b], ["#ffffff", "#2FE37A"]);
  const scale = useTransform(p, [a, b], [1, 1.5]);
  return (
    <div
      className={`absolute top-0 flex flex-col gap-3 ${
        i === 0 ? "items-start" : i === N - 1 ? "-translate-x-full items-end" : "-translate-x-1/2 items-center"
      }`}
      style={{ left: `${c * 100}%` }}
    >
      <motion.span
        style={{ backgroundColor: bg, scale, originX: i === 0 ? 0 : i === N - 1 ? 1 : 0.5 }}
        className="h-3.5 w-3.5 rounded-full ring-2 ring-black/30"
      />
      <span className="hidden whitespace-nowrap font-body text-[12px] uppercase tracking-[0.08em] text-black sm:block">{ph.when}</span>
    </div>
  );
}

export default function Roadmap() {
  const ref = useRef(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const x = useTransform(p, [0, 1], ["0%", `${-((N - 1) / N) * 100}%`]);

  return (
    <section id="roadmap" ref={ref} className="relative bg-white text-black" style={{ height: `${100 + (N - 1) * 90}vh` }}>
      <div className="sticky top-0 flex h-[100svh] flex-col overflow-hidden">
        <div className="relative px-4 pt-24 md:px-12 md:pt-28">
          <div className="mx-auto flex max-w-[1200px] flex-col justify-between gap-3 md:flex-row md:items-end">
            <div>
              <p className="tag-pill tag-pill--lime mb-4">
                {ROADMAP.eyebrow}
              </p>
              <h2 className="max-w-[20ch] font-heading text-[clamp(1.7rem,3.2vw,2.8rem)] font-medium leading-[1.06] tracking-[-0.03em]">
                {ROADMAP.title}
              </h2>
            </div>
            <p className="max-w-[320px] font-body text-[0.95rem] leading-snug text-[#52525b]">{ROADMAP.sub}</p>
          </div>
        </div>

        <div className="relative min-h-0 flex-1 overflow-hidden">
          <motion.div style={{ x, width: `${N * 100}%` }} className="flex h-full">
            {PHASES.map((ph, i) => (
              <Phase key={ph.n} ph={ph} i={i} p={p} />
            ))}
          </motion.div>
        </div>

        {/* route line */}
        <div className="relative px-6 pb-8 md:px-12 md:pb-10">
          <div className="relative mx-auto h-12 max-w-[1200px]">
            <div className="absolute left-0 right-0 top-[7px] h-px bg-black/15">
              <motion.span style={{ scaleX: p }} className="absolute inset-0 origin-left bg-black" />
            </div>
            {PHASES.map((ph, i) => (
              <Stop key={ph.n} ph={ph} i={i} p={p} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
