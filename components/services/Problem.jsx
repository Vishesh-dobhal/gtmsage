"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Icon } from "./icons";
import { Photo, PHOTOS } from "./Visuals";
import { VALUE_PROP } from "@/lib/services";

const FIX_WORDS = VALUE_PROP.fix.split(" ");

/** One leak: slides in, then gets struck out in lime as you keep scrolling. */
function Leak({ l, i, p }) {
  const a = 0.04 + i * 0.12;
  const opacity = useTransform(p, [a, a + 0.06], [0, 1]);
  const y = useTransform(p, [a, a + 0.06], [40, 0]);
  const x = useTransform(p, [a, a + 0.06], [-30, 0]);
  const strike = useTransform(p, [a + 0.07, a + 0.12], [0, 1]);
  const color = useTransform(p, [a + 0.07, a + 0.12], ["#000000", "#a1a1aa"]);
  const iconBg = useTransform(p, [a + 0.07, a + 0.12], ["#2FE37A", "#e4e4e7"]);
  const iconColor = useTransform(p, [a + 0.07, a + 0.12], ["#000000", "#71717a"]);
  return (
    <motion.li style={{ opacity, y, x }} className="flex items-center gap-4 md:gap-6">
      <motion.span
        style={{ backgroundColor: iconBg, color: iconColor }}
        className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl md:h-14 md:w-14"
      >
        <Icon name={l.icon} className="h-5 w-5 md:h-6 md:w-6" strokeWidth={1.7} />
      </motion.span>
      <motion.span
        style={{ color }}
        className="relative inline-block font-heading text-[clamp(1.35rem,3.5vw,2.9rem)] font-medium leading-[1.1] tracking-[-0.025em]"
      >
        {l.text}
        <motion.span
          aria-hidden="true"
          style={{ scaleX: strike }}
          className="absolute left-0 top-[55%] h-[3px] w-full origin-left rounded-full bg-[#2FE37A]"
        />
      </motion.span>
    </motion.li>
  );
}

function FixWord({ w, k, p }) {
  const s = 0.74 + k * 0.0065;
  const y = useTransform(p, [s, s + 0.06], ["105%", "0%"]);
  const o = useTransform(p, [s, s + 0.04], [0, 1]);
  return (
    <span className="inline-block overflow-hidden pb-[0.12em] align-bottom">
      <motion.span style={{ y, opacity: o }} className="inline-block">
        {w}&nbsp;
      </motion.span>
    </span>
  );
}

export default function Problem() {
  const ref = useRef(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });

  const clip = useTransform(p, [0.56, 0.8], ["circle(0% at 50% 62%)", "circle(150% at 50% 62%)"]);
  const headOpacity = useTransform(p, [0.5, 0.6], [1, 0]);
  const imgClip = useTransform(p, [0.72, 0.92], ["inset(100% 0% 0% 0% round 28px)", "inset(0% 0% 0% 0% round 28px)"]);
  const imgScale = useTransform(p, [0.72, 1], [1.4, 1]);

  return (
    <section id="problem" ref={ref} className="relative h-[400vh] bg-white">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        {/* the problem */}
        <div className="absolute inset-0 flex flex-col justify-center px-4 pt-20 md:px-12">
          <motion.div style={{ opacity: headOpacity }} className="mx-auto w-full max-w-[1200px]">
            <p className="tag-pill tag-pill--lime mb-4">
              {VALUE_PROP.eyebrow}
            </p>
            <h2 className="mb-10 max-w-[620px] font-body text-[0.95rem] uppercase leading-snug tracking-[0.01em] text-[#52525b] md:mb-14">
              {VALUE_PROP.title}
            </h2>
            <ul className="space-y-5 md:space-y-8">
              {VALUE_PROP.leaks.map((l, i) => (
                <Leak key={l.text} l={l} i={i} p={p} />
              ))}
            </ul>
          </motion.div>
        </div>

        {/* the fix — blooms out in lime */}
        <motion.div
          style={{ clipPath: clip, WebkitClipPath: clip }}
          className="absolute inset-0 flex items-center bg-[#2FE37A] px-4 text-black md:px-12"
        >
          <div className="mx-auto grid w-full max-w-[1200px] items-center gap-8 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <p className="mb-5 w-fit rounded-full bg-white px-4 py-2 font-body text-[12px] uppercase tracking-[0.08em] text-black">
                The fix
              </p>
              <p className="max-w-[28ch] font-heading text-[clamp(1.4rem,2.7vw,2.4rem)] font-medium leading-[1.12] tracking-[-0.025em]">
                {FIX_WORDS.map((w, k) => (
                  <FixWord key={k} w={w} k={k} p={p} />
                ))}
              </p>
            </div>
            <motion.div
              style={{ clipPath: imgClip, WebkitClipPath: imgClip }}
              className="relative hidden h-[min(56svh,440px)] overflow-hidden lg:block"
            >
              <motion.div style={{ scale: imgScale }} className="absolute inset-0">
                <Photo src={PHOTOS.team} pos="object-[60%_35%]" className="h-full w-full" sizes="35vw" />
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
