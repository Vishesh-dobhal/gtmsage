"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { Icon } from "./icons";
import { LogoMark } from "../ui/Logo";
import { E } from "./fx";
import { PHOTOS } from "./Visuals";
import { JOURNEY } from "@/lib/services";

const STAGES = JOURNEY.stages;
const N = STAGES.length;

/** The automated reply: quiet beat → typing dots → message. Earlier stages render instantly. */
function Reply({ text, instant }) {
  const [phase, setPhase] = useState(instant ? "done" : "wait");
  useEffect(() => {
    if (instant) return;
    const a = setTimeout(() => setPhase("typing"), 650);
    const b = setTimeout(() => setPhase("done"), 1650);
    return () => {
      clearTimeout(a);
      clearTimeout(b);
    };
  }, [instant]);

  return (
    <div className="flex min-h-[44px] justify-end">
      <AnimatePresence mode="wait" initial={false}>
        {phase === "typing" && (
          <motion.div
            key="typing"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.25 }}
            className="flex items-center gap-1.5 rounded-2xl rounded-br-md bg-[#2FE37A] px-4 py-3.5"
          >
            {[0, 1, 2].map((d) => (
              <motion.span
                key={d}
                className="h-2 w-2 rounded-full bg-black/60"
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 0.8, repeat: Infinity, delay: d * 0.14 }}
              />
            ))}
          </motion.div>
        )}
        {phase === "done" && (
          <motion.p
            key="text"
            initial={instant ? false : { opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.6, ease: E }}
            className="max-w-[88%] rounded-2xl rounded-br-md bg-[#2FE37A] px-4 py-3 font-body text-[0.88rem] leading-snug text-black"
          >
            {text}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

function Group({ s, current }) {
  return (
    <motion.div
      layout="position"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: current ? 1 : 0.45, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      transition={{ duration: 0.7, ease: E }}
      className="space-y-3"
    >
      <div className="flex items-center justify-center gap-2 text-[#52525b]">
        <Icon name={s.icon} size={14} />
        <span className="font-body text-[11px] uppercase tracking-[0.08em]">{s.name}</span>
      </div>
      <motion.div
        initial={{ opacity: 0, x: -24 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, ease: E, delay: 0.1 }}
        className="flex items-end gap-2"
      >
        <span className="relative h-8 w-8 shrink-0 overflow-hidden rounded-full">
          <Image src={PHOTOS.portrait} alt="" fill sizes="32px" className="object-cover object-[50%_20%]" />
        </span>
        <p className="max-w-[84%] rounded-2xl rounded-bl-md bg-white px-4 py-3 font-body text-[0.88rem] leading-snug text-black ring-1 ring-black/10">
          {s.action}
        </p>
      </motion.div>
      <Reply text={s.response} instant={!current} />
    </motion.div>
  );
}

export default function Journey() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const [active, setActive] = useState(0);
  useMotionValueEvent(scrollYProgress, "change", (v) =>
    setActive(Math.min(N - 1, Math.max(0, Math.floor(v * N))))
  );
  const stage = STAGES[active];

  return (
    <section id="journey" ref={ref} className="relative bg-white text-black" style={{ height: `${100 + (N - 1) * 75}vh` }}>
      <div className="sticky top-0 isolate flex h-[100svh] items-center overflow-hidden px-4 pb-6 pt-24 md:px-10">
        <motion.div
          className="pointer-events-none absolute right-[6%] top-1/2 -z-10 h-[480px] w-[480px] -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(47,227,122,0.12),transparent)]"
          animate={{ scale: [1, 1.15, 1], opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />

        <div className="mx-auto grid w-full max-w-[1320px] items-center gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          {/* story */}
          <div>
            <p className="tag-pill tag-pill--lime mb-5">
              {JOURNEY.eyebrow}
            </p>
            <h2 className="mb-5 hidden max-w-[18ch] font-heading text-[clamp(1.9rem,3.4vw,2.9rem)] font-medium leading-[1.06] tracking-[-0.03em] lg:block">
              {JOURNEY.title}
            </h2>

            <div className="h-[2.2em] overflow-hidden text-[clamp(1.7rem,3.2vw,2.6rem)] leading-[1.1]">
              <AnimatePresence mode="wait" initial={false}>
                <motion.p
                  key={active}
                  initial={{ y: "108%" }}
                  animate={{ y: "0%" }}
                  exit={{ y: "-108%" }}
                  transition={{ duration: 0.55, ease: E }}
                  className="font-heading font-medium tracking-[-0.025em] text-black"
                >
                  {stage.name}
                </motion.p>
              </AnimatePresence>
            </div>

            <ul className="mt-6 hidden gap-3 sm:flex lg:flex-col" aria-label="Journey stages">
              {STAGES.map((s, i) => (
                <li key={s.name} className="flex items-center gap-3">
                  <span
                    className={`h-[3px] rounded-full transition-all duration-700 ease-[var(--ease-out)] ${
                      i === active ? "w-14 bg-[#2FE37A]" : i < active ? "w-6 bg-[#2FE37A]/70" : "w-6 bg-black/15"
                    }`}
                  />
                  <span
                    className={`font-body text-[12px] uppercase tracking-[0.08em] transition-colors duration-500 ${
                      i === active ? "text-black" : "text-black/35"
                    }`}
                  >
                    {s.name}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* the conversation */}
          <div className="mx-auto w-full max-w-[500px] overflow-hidden rounded-[2rem] bg-[#f4f4f5] ring-1 ring-black/10">
            <div className="flex items-center gap-3 border-b border-black/10 p-4">
              <span className="grid h-11 w-11 place-items-center rounded-full bg-[#2FE37A]">
                <LogoMark className="h-6 w-6 text-black" />
              </span>
              <div className="leading-tight">
                <p className="font-body text-[0.95rem] font-medium">GTM Sage Assistant</p>
                <p className="flex items-center gap-1.5 font-body text-[0.75rem] text-[#52525b]">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#2FE37A] opacity-70" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-[#2FE37A]" />
                  </span>
                  Online · replies in seconds
                </p>
              </div>
            </div>

            <div className="flex h-[min(52svh,470px)] flex-col justify-end gap-6 overflow-hidden px-4 pb-5 pt-10 [mask-image:linear-gradient(to_bottom,transparent,black_26%)] md:h-[min(60svh,520px)]">
              <AnimatePresence initial={false}>
                {STAGES.slice(0, active + 1).map((s, i) => (
                  <Group key={s.name} s={s} current={i === active} />
                ))}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
