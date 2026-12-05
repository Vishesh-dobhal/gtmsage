"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { ArrowRight, Layers } from "lucide-react";
import ScrollHeading from "./ui/ScrollHeading";
import Button from "./ui/Button";
import { VISUALS } from "./ui/Visuals";
import { CAPABILITIES } from "@/lib/content";

const E = [0.22, 1, 0.36, 1];
const CYCLE_MS = 6000;

export default function Capabilities() {
  const panel = useRef(null);
  const inView = useInView(panel, { amount: 0.35 });
  const [active, setActive] = useState(0);
  const [tick, setTick] = useState(0); // bump to restart the auto-advance timer

  useEffect(() => {
    if (!inView) return;
    const id = setTimeout(() => setActive((a) => (a + 1) % CAPABILITIES.length), CYCLE_MS);
    return () => clearTimeout(id);
  }, [inView, active, tick]);

  const select = (i) => {
    setActive(i);
    setTick((t) => t + 1);
  };

  const cap = CAPABILITIES[active];
  const Visual = VISUALS[cap.key];

  return (
    <section id="capabilities" className="bg-white pb-24 pt-24 md:pb-36 md:pt-44">
      <ScrollHeading
        title="From first idea to final launch"
        sub="Six core capabilities, one team — so nothing gets lost between design, code and marketing."
        size="t-xl"
        icon={<Layers size={44} strokeWidth={1.5} />}
        className="mb-14 md:mb-20"
      />

      <div className="mx-auto max-w-[1300px] px-0 md:px-6">
        <div
          ref={panel}
          className="grid-lines relative overflow-hidden bg-brand-600 px-4 py-5 md:px-5 lg:grid lg:grid-cols-[300px_1fr_260px] lg:gap-6"
        >
          {/* left: capability list */}
          <div className="flex flex-col rounded-2xl bg-white p-3 shadow-[0_20px_60px_rgba(0,0,0,0.25)] sm:p-4">
            <h3 className="h-display px-2 pb-3 pt-2 text-[1.9rem] text-ink/40">Explore what we do…</h3>
            <ul className="flex-1 space-y-1">
              {CAPABILITIES.map((c, i) => {
                const on = i === active;
                return (
                  <li key={c.key}>
                    <button
                      type="button"
                      onClick={() => select(i)}
                      aria-pressed={on}
                      className={`relative block w-full overflow-hidden rounded-xl px-3 py-3 text-left transition-colors duration-300 ${
                        on ? "bg-brand-50" : "hover:bg-brand-50/60"
                      }`}
                    >
                      <span className={`block font-body text-[0.95rem] uppercase leading-tight ${on ? "text-ink" : "text-ink/75"}`}>
                        {c.title}
                      </span>
                      <span className="mt-1 flex items-center gap-1.5 text-[0.72rem] uppercase tracking-wide text-ink/45">
                        Check it out <ArrowRight size={12} className={`transition-transform ${on ? "translate-x-1" : ""}`} />
                      </span>
                      <AnimatePresence initial={false}>
                        {on && (
                          <motion.span
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.4, ease: E }}
                            className="block overflow-hidden text-[0.85rem] normal-case leading-snug text-ink/70 lg:hidden"
                          >
                            <span className="block pt-2">{c.text}</span>
                          </motion.span>
                        )}
                      </AnimatePresence>
                      {on && inView && (
                        <motion.span
                          key={`${active}-${tick}`}
                          initial={{ scaleX: 0 }}
                          animate={{ scaleX: 1 }}
                          transition={{ duration: CYCLE_MS / 1000, ease: "linear" }}
                          style={{ transformOrigin: "left" }}
                          className="absolute bottom-0 left-0 h-[3px] w-full bg-brand-600"
                        />
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>
            <div className="pt-3">
              <Button href="#contact" variant="dark" size="block">
                Let&apos;s Talk
              </Button>
            </div>
          </div>

          {/* center: device */}
          <div className="flex items-center justify-center py-10 lg:py-0">
            <div className="origin-center max-sm:scale-[0.92]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={cap.key}
                  initial={{ opacity: 0, y: 40, rotate: 1.5 }}
                  animate={{ opacity: 1, y: 0, rotate: 0 }}
                  exit={{ opacity: 0, y: -30, rotate: -1.5 }}
                  transition={{ duration: 0.5, ease: E }}
                >
                  <Visual />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* right: blurb */}
          <div className="hidden lg:flex lg:items-start">
            <AnimatePresence mode="wait">
              <motion.p
                key={cap.key}
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -24 }}
                transition={{ duration: 0.45, ease: E }}
                className="mt-6 border-l border-black/70 pl-3 font-body text-[1.1rem] uppercase leading-[1.25] text-black"
              >
                {cap.text}
              </motion.p>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
