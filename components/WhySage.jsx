"use client";

import { useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { Check, Eye, MousePointer2, Rocket, X } from "lucide-react";
import ScrollHeading from "./ui/ScrollHeading";
import Button from "./ui/Button";
import { LogoMark } from "./ui/Logo";
import { STEPS, WHY } from "@/lib/content";

const E = [0.22, 1, 0.36, 1];

function Rows({ rows, tone }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const dark = tone === "dark";
  return (
    <ul ref={ref} className="mt-auto">
      {rows.map((r, i) => (
        <motion.li
          key={r}
          initial={{ opacity: 0, x: dark ? 24 : -24 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ delay: i * 0.12, duration: 0.7, ease: E }}
          className={`flex items-center justify-between gap-4 border-b py-4 font-body text-[0.82rem] uppercase leading-tight last:border-0 sm:text-[0.9rem] ${
            dark ? "border-white/20" : "border-ink/10"
          }`}
        >
          <span>{r}</span>
          <motion.span
            initial={{ scale: 0 }}
            animate={inView ? { scale: 1 } : {}}
            transition={{ delay: 0.3 + i * 0.12, type: "spring", stiffness: 420, damping: 14 }}
            className={`grid h-6 w-6 shrink-0 place-items-center rounded-md ${dark ? "bg-[#2FE37A] text-black" : "bg-ink text-white"}`}
          >
            {dark ? <Check size={14} strokeWidth={3} /> : <X size={14} strokeWidth={3} />}
          </motion.span>
        </motion.li>
      ))}
    </ul>
  );
}

function Squiggle() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.8 });
  return (
    <svg
      ref={ref}
      viewBox="0 0 400 200"
      className="pointer-events-none absolute left-1/2 top-[34%] w-[118%] max-w-[560px] -translate-x-1/2 -translate-y-1/2 overflow-visible"
      aria-hidden="true"
    >
      <motion.path
        d="M300 10 C380 20 400 70 340 95 C290 118 150 130 80 150 C20 168 40 195 160 185 C250 178 360 150 330 105"
        fill="none"
        stroke="#2FE37A"
        strokeWidth="3"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={inView ? { pathLength: 1 } : {}}
        transition={{ duration: 1.8, delay: 0.4, ease: E }}
      />
    </svg>
  );
}

function BeforeAfter() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const rightY = useTransform(scrollYProgress, [0, 0.5], [90, 0]);
  const leftY = useTransform(scrollYProgress, [0, 0.5], [30, 0]);
  const rightScale = useTransform(scrollYProgress, [0.1, 0.5], [0.94, 1]);
  const leftRot = useTransform(scrollYProgress, [0, 0.5], [-2, 0]);

  return (
    <div ref={ref} className="mx-auto grid max-w-[1260px] gap-5 px-4 md:grid-cols-2 md:px-6">
      <motion.article
        style={{ y: leftY, rotate: leftRot }}
        className="flex min-h-[560px] flex-col rounded-[28px] bg-brand-50 p-6 sm:p-8 md:min-h-[640px]"
      >
        <p className="text-center font-brand text-[0.9rem] font-extrabold uppercase tracking-[-0.01em]">{WHY.before.eyebrow}</p>
        <h3 className="h-display t-lg mt-5 whitespace-pre-line text-center text-ink">{WHY.before.title}</h3>
        <div className="mt-10 flex flex-1 flex-col">
          <Rows rows={WHY.before.rows} tone="light" />
          <div className="mt-6">
            <Button href="#contact" variant="dark" size="block">
              Let&apos;s Build Something
            </Button>
          </div>
        </div>
      </motion.article>

      <motion.article
        style={{ y: rightY, scale: rightScale }}
        className="relative flex min-h-[560px] flex-col rounded-[28px] bg-black p-6 text-white sm:p-8 md:min-h-[640px]"
      >
        <p className="text-center font-brand text-[0.9rem] font-extrabold uppercase tracking-[-0.01em]">{WHY.after.eyebrow}</p>
        <div className="relative">
          <h3 className="h-display t-lg mt-5 whitespace-pre-line text-center">{WHY.after.title}</h3>
          <Squiggle />
        </div>
        <div className="mt-10 flex flex-1 flex-col">
          <Rows rows={WHY.after.rows} tone="dark" />
          <div className="mt-6">
            <Button href="#contact" variant="white" size="block">
              Let&apos;s Build Something
            </Button>
          </div>
        </div>
      </motion.article>
    </div>
  );
}

/* ── Process: three illustrated steps ──────────────────────────── */
function StepOne() {
  return (
    <div className="grid-lines relative grid h-full place-items-center overflow-hidden bg-lilac">
      <motion.span
        animate={{ scale: [1, 1, 0.94, 1], boxShadow: ["0 0 0 0 rgba(47,227,122,0)", "0 0 0 0 rgba(47,227,122,0)", "0 0 0 14px rgba(47,227,122,0.18)", "0 0 0 0 rgba(47,227,122,0)"] }}
        transition={{ duration: 3.4, repeat: Infinity, times: [0, 0.55, 0.7, 1] }}
        className="rounded-full bg-brand-600 px-9 py-4 font-body text-[0.95rem] uppercase tracking-[0.12em] text-black"
      >
        Let&apos;s talk
      </motion.span>
      <motion.span
        className="absolute text-ink"
        animate={{ x: [-120, 10, 10, -120], y: [90, 22, 22, 90] }}
        transition={{ duration: 3.4, repeat: Infinity, times: [0, 0.5, 0.75, 1], ease: "easeInOut" }}
      >
        <MousePointer2 size={34} fill="currentColor" />
      </motion.span>
    </div>
  );
}

function StepTwo() {
  const tones = ["bg-brand-200", "bg-brand-50", "bg-brand-200", "bg-brand-50", "bg-brand-50", "bg-brand-200", "bg-brand-50", "bg-brand-200"];
  return (
    <div className="relative grid h-full grid-cols-4 grid-rows-2 overflow-hidden bg-brand-50">
      {tones.map((t, i) => (
        <motion.div
          key={i}
          className={t}
          animate={{ opacity: [1, 0.55, 1] }}
          transition={{ duration: 3, repeat: Infinity, delay: (i % 4) * 0.25 + Math.floor(i / 4) * 0.25 }}
        />
      ))}
      <div className="absolute inset-0 grid place-items-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
          className="grid h-24 w-24 place-items-center rounded-full bg-white shadow-[0_10px_30px_rgba(0,0,0,0.12)]"
        >
          <LogoMark className="h-12 w-12 text-black" />
        </motion.div>
      </div>
    </div>
  );
}

function StepThree() {
  const ref = useRef(null);
  const inView = useInView(ref, { amount: 0.5 });
  const items = ["Strategy", "Design", "Development", "Launch"];
  return (
    <div ref={ref} className="grid h-full place-items-center bg-white p-5">
      <div className="w-full max-w-[300px] space-y-2.5 rounded-2xl bg-brand-50 p-3">
        {items.map((t, i) => (
          <div key={t} className="flex items-center justify-between rounded-xl bg-white px-4 py-3 text-[0.9rem]">
            {t}
            <motion.span
              initial={{ backgroundColor: "#f4f4f5", color: "#2FE37A" }}
              animate={inView ? { backgroundColor: "#2FE37A", color: "#ffffff" } : {}}
              transition={{ delay: 0.4 + i * 0.5, duration: 0.4 }}
              className="rounded-md px-3 py-1 text-[0.7rem] font-medium uppercase tracking-wide"
            >
              {i === 3 ? "Live" : "Done"}
            </motion.span>
          </div>
        ))}
      </div>
    </div>
  );
}

const STEP_VISUALS = [StepOne, StepTwo, StepThree];

function Steps() {
  return (
    <div className="mx-auto mt-32 max-w-[1260px] px-4 md:mt-44 md:px-6">
      <ScrollHeading
        title="From idea to launch in 3 simple steps"
        sub="A clear process, honest timelines, and zero jargon."
        icon={<Rocket size={44} strokeWidth={1.5} />}
        className="mb-14 md:mb-20"
      />
      <div className="grid gap-8 md:grid-cols-3 md:gap-5">
        {STEPS.map((s, i) => {
          const V = STEP_VISUALS[i];
          return (
            <motion.article
              key={s.n}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.9, delay: i * 0.12, ease: E }}
            >
              <div className="aspect-[1.45/1] overflow-hidden">
                <V />
              </div>
              <h3 className="mt-5 font-brand text-[1.5rem] font-extrabold uppercase leading-none tracking-[-0.03em] sm:text-[1.7rem]">
                Step {s.n}: {s.title}
              </h3>
              <p className="sub mt-2 !text-[0.95rem]">{s.text}</p>
            </motion.article>
          );
        })}
      </div>
      <div className="mt-12 flex flex-wrap items-center justify-center gap-3">
        <Button href="#contact" variant="dark" size="md">
          Let&apos;s Build Something
        </Button>
        <Button href="#services" variant="outlineDark" size="md">
          Explore What We Do
        </Button>
      </div>
    </div>
  );
}

export default function WhySage() {
  return (
    <section id="why" className="bg-white pb-28 pt-28 md:pb-44 md:pt-44">
      <ScrollHeading
        title={WHY.heading}
        sub={WHY.sub}
        icon={<Eye size={44} strokeWidth={1.5} />}
        className="mb-14 md:mb-24"
      />
      <BeforeAfter />
      <Steps />
    </section>
  );
}
