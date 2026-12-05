"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check } from "lucide-react";
import { Icon } from "./icons";
import PillarVisual from "./Visuals";
import { SplitLines, useMedia, E } from "./fx";
import { PILLARS } from "@/lib/services";

/** Everything inside an opened pillar. */
function Detail({ p }) {
  return (
    <motion.div
      initial="hidden"
      animate="show"
      exit="hidden"
      variants={{ hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.06, delayChildren: 0.2 } } }}
      className="pb-7 pr-2 pt-1"
    >
      <motion.p
        variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: E } } }}
        className="max-w-[58ch] font-body text-[0.95rem] leading-relaxed text-[#52525b]"
      >
        {p.intro}
      </motion.p>

      {p.tags && (
        <div className="mt-3 flex flex-wrap gap-2">
          {p.tags.map((t) => (
            <motion.span
              key={t}
              variants={{ hidden: { opacity: 0, scale: 0.85 }, show: { opacity: 1, scale: 1 } }}
              className="rounded-full bg-black/[0.06] px-3 py-1 font-body text-[11px] uppercase tracking-[0.06em] text-black"
            >
              {t}
            </motion.span>
          ))}
        </div>
      )}

      <ul className="mt-5 grid gap-x-8 gap-y-5 sm:grid-cols-2">
        {p.features.map((f, i) => (
          <motion.li
            key={f.title}
            variants={{ hidden: { opacity: 0, y: 22 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: E } } }}
            className={`group flex gap-3 ${p.features.length % 2 === 1 && i === p.features.length - 1 ? "sm:col-span-2" : ""}`}
          >
            <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-black/[0.06] text-black transition-colors duration-300 group-hover:bg-[#2FE37A] group-hover:text-black">
              <Icon name={f.icon} size={17} strokeWidth={1.7} />
            </span>
            <div>
              <h4 className="font-body text-[0.95rem] font-medium leading-tight text-black">{f.title}</h4>
              <p className="mt-1.5 font-body text-[0.84rem] leading-snug text-[#52525b]">{f.text}</p>
            </div>
          </motion.li>
        ))}
      </ul>

      <motion.div
        variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: E } } }}
        className="mt-6 flex items-start gap-3 rounded-2xl bg-[#2FE37A] p-4 text-black"
      >
        <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-white text-black">
          <Check size={14} strokeWidth={3} />
        </span>
        <p className="font-body text-[0.9rem] font-medium leading-snug">{p.outcome}</p>
      </motion.div>
    </motion.div>
  );
}

function Row({ p, open, onToggle, lg }) {
  return (
    <div id={p.id} className="scroll-mt-28 border-t border-black/10">
      <button
        type="button"
        aria-expanded={open}
        onClick={onToggle}
        className="group relative flex w-full items-center gap-4 py-5 text-left"
      >
        {/* lime progress line that fills the top border while open */}
        <motion.span
          aria-hidden="true"
          className="absolute -top-px left-0 h-px w-full origin-left bg-[#2FE37A]"
          initial={false}
          animate={{ scaleX: open ? 1 : 0 }}
          transition={{ duration: 0.8, ease: E }}
        />
        <span
          className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl transition-colors duration-500 ${
            open ? "bg-[#2FE37A] text-black" : "bg-black/[0.06] text-black group-hover:bg-black/10"
          }`}
        >
          <Icon name={p.icon} size={20} strokeWidth={1.6} />
        </span>
        <span
          className={`flex-1 font-heading text-[clamp(1.35rem,2.1vw,1.9rem)] font-medium leading-tight tracking-[-0.02em] transition-all duration-500 ${
            open ? "translate-x-1 text-black" : "text-black/45 group-hover:translate-x-1 group-hover:text-black"
          }`}
        >
          {p.title}
        </span>
        <motion.span
          animate={{ rotate: open ? 45 : 0 }}
          transition={{ duration: 0.4, ease: E }}
          className={open ? "text-black" : "text-black/40"}
        >
          <ArrowUpRight size={22} />
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="d"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.7, ease: E }}
            className="overflow-hidden"
          >
            {!lg && (
              <div className="relative mb-5 h-[340px] overflow-hidden rounded-3xl">
                <PillarVisual id={p.id} active />
              </div>
            )}
            <Detail p={p} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Pillars() {
  const lg = useMedia("(min-width: 1024px)");
  const [active, setActive] = useState(0);

  // deep links from the footer open the matching pillar
  useEffect(() => {
    const sync = () => {
      const i = PILLARS.findIndex((p) => `#${p.id}` === window.location.hash);
      if (i >= 0) setActive(i);
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  return (
    <section id="pillars" className="relative overflow-hidden bg-white px-4 py-24 md:px-10 md:py-32">
      <div className="mx-auto max-w-[1320px]">
        <div className="mb-12 flex flex-col justify-between gap-6 md:mb-16 md:flex-row md:items-end">
          <div>
            <p className="mb-5 w-fit rounded-full bg-[#2FE37A] px-4 py-2 font-body text-[12px] uppercase tracking-[0.08em] text-black">
              Solution pillars
            </p>
            <h2 className="font-heading text-[clamp(1.9rem,3.4vw,2.9rem)] font-medium leading-[1.06] tracking-[-0.03em]" aria-label="Every pillar. One system.">
              <SplitLines lines={["Every pillar.", "One system."]} view stagger={0.02} />
            </h2>
          </div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.2, ease: E }}
            className="max-w-[400px] font-body text-[1rem] leading-relaxed text-[#52525b]"
          >
            Each one stands alone and plugs into the next — so visibility turns into inquiries, and inquiries into customers.
          </motion.p>
        </div>

        <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div className="border-b border-black/10">
            {PILLARS.map((p, i) => (
              <Row key={p.id} p={p} lg={lg} open={active === i} onToggle={() => setActive(active === i && !lg ? -1 : i)} />
            ))}
          </div>

          {/* live preview — every pillar has its own composition, wiped in as you switch */}
          {lg && (
            <div className="relative">
              <div className="sticky top-28 h-[min(78svh,660px)]">
                {PILLARS.map((p, i) => {
                  const on = active === i;
                  return (
                    <motion.div
                      key={p.id}
                      aria-hidden={!on}
                      className="absolute inset-0"
                      style={{ zIndex: on ? 2 : 1 }}
                      initial={false}
                      animate={{
                        clipPath: on ? "inset(0% 0% 0% 0% round 32px)" : "inset(0% 0% 100% 0% round 32px)",
                      }}
                      transition={{ duration: 0.9, ease: E }}
                    >
                      <PillarVisual id={p.id} active={on} />
                    </motion.div>
                  );
                })}
                <div className="pointer-events-none absolute inset-0 z-10 rounded-[2rem] ring-1 ring-inset ring-black/10" />
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
