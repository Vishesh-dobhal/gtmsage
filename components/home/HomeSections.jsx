"use client";

import { useEffect, useRef } from "react";
import { animate, motion, useInView, useScroll, useTransform } from "framer-motion";
import { Check } from "lucide-react";
import { HOME } from "@/lib/content";

const E = [0.22, 1, 0.36, 1];
const wrap = "mx-auto w-full max-w-[1320px] px-5 md:px-10";

/* ───────── Section 2 — core solution ───────── */
function Word({ word, i, total, progress }) {
  const start = (i / total) * 0.7;
  const color = useTransform(progress, [start, start + 0.3], ["#d4d4d8", "#000000"]);
  return (
    <motion.span style={{ color }} className="inline-block whitespace-pre">
      {word}{" "}
    </motion.span>
  );
}

export function Solution() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 55%"] });
  const words = HOME.solution.split(" ");
  return (
    <section className="relative overflow-hidden bg-white py-24 md:py-36">
      <motion.span
        aria-hidden="true"
        className="absolute -right-24 top-10 h-[360px] w-[360px] rounded-full border-[3px] border-[#2FE37A]/50"
        animate={{ rotate: 360 }}
        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
      />
      <div className={wrap}>
        <motion.span
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: E }}
          className="tag-pill"
        >
          <span className="tag-pill__dot" />
          What we do
        </motion.span>
        <p
          ref={ref}
          aria-label={HOME.solution}
          className="mt-8 max-w-[1100px] font-heading text-[clamp(1.6rem,3.6vw,3.2rem)] font-medium leading-[1.15] tracking-[-0.025em]"
        >
          {words.map((w, i) => (
            <Word key={i} word={w} i={i} total={words.length} progress={scrollYProgress} />
          ))}
        </p>
      </div>
    </section>
  );
}

/* ───────── Section 4 — animated stat ───────── */
function Counter({ value, suffix }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  useEffect(() => {
    if (!inView || !ref.current) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const node = ref.current;
    const c = animate(0, value, {
      duration: 1.8,
      ease: E,
      onUpdate: (v) => {
        node.textContent = `${Math.round(v)}${suffix}`;
      },
    });
    return () => c.stop();
  }, [inView, value, suffix]);
  return (
    <span ref={ref}>
      {value}
      {suffix}
    </span>
  );
}

/* ───────── Sections 3 + 4 — industry positioning, benefits, stats ───────── */
export function BenefitsStats() {
  return (
    <section id="stats" className="relative isolate overflow-hidden bg-black py-24 text-white md:py-32">
      <div className="grid-lines grid-lines-light pointer-events-none absolute inset-0 -z-10 opacity-40 [mask-image:radial-gradient(ellipse_at_50%_20%,black,transparent_75%)]" />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(47,227,122,0.25),transparent)]"
        animate={{ scale: [1, 1.1, 1], opacity: [0.7, 1, 0.7] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className={wrap}>
        <motion.h2
          aria-label={HOME.industry}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.4 }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.1 } } }}
          className="mx-auto max-w-[900px] text-center font-heading text-[clamp(2rem,4.6vw,3.9rem)] font-medium leading-[1.06] tracking-[-0.03em]"
        >
          {["Whatever your industry,", "GTMSAGE works for you"].map((l) => (
            <span key={l} className="block overflow-hidden pb-[0.12em] -mb-[0.12em]" aria-hidden="true">
              <motion.span
                className="block"
                variants={{ hidden: { y: "110%" }, show: { y: "0%", transition: { duration: 1, ease: E } } }}
              >
                {l}
              </motion.span>
            </span>
          ))}
        </motion.h2>

        <ul className="mt-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {HOME.benefits.map((b, i) => (
            <motion.li
              key={b}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.8, delay: i * 0.1, ease: E }}
              whileHover={{ y: -6 }}
              className="group flex items-center gap-4 rounded-2xl bg-white/[0.06] p-5 ring-1 ring-white/10 transition-colors duration-500 hover:bg-white hover:text-black"
            >
              <motion.span
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + i * 0.1, type: "spring", stiffness: 400, damping: 14 }}
                className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#2FE37A] text-black"
              >
                <Check size={18} strokeWidth={3} />
              </motion.span>
              <span className="font-heading text-[1.1rem] font-medium leading-tight">{b}</span>
            </motion.li>
          ))}
        </ul>

        <div className="mt-6 grid gap-px overflow-hidden rounded-[2rem] bg-black/20 sm:grid-cols-2 lg:grid-cols-4">
          {HOME.stats.map((s, i) => (
            <motion.div
              key={s.text}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.9, delay: i * 0.12, ease: E }}
              className="group relative bg-[#2FE37A] p-8 text-black transition-colors duration-500 hover:bg-white md:p-10"
            >
              <p className="font-heading text-[clamp(3.4rem,7vw,5.6rem)] font-medium leading-none tracking-[-0.05em]">
                <Counter value={s.value} suffix={s.suffix} />
              </p>
              <span className="mt-5 block h-[3px] w-12 bg-black transition-all duration-500 group-hover:w-24" />
              <p className="mt-4 font-body text-[1rem] leading-snug text-black/80">{s.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
