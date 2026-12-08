"use client";

import { useState, useEffect } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { Menu, X } from "lucide-react";
import { LogoMark } from "./ui/Logo";
import Button from "./ui/Button";
import { NAV_LINKS } from "@/lib/content";

/**
 * Behaviour copied from the reference:
 *  - fixed to the top; transparent + white over the hero, wordmark visible
 *  - after the hero it becomes an inset frosted pill with the compact glyph
 */
export default function Navbar({ onLight = false }) {
  const { scrollY } = useScroll();
  const [pill, setPill] = useState(false);
  const [open, setOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (v) => {
    const threshold = (typeof window !== "undefined" ? window.innerHeight : 800) * 0.8;
    setPill(v > threshold);
  });

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const light = false; // same dark-on-white navbar on every page (home hero is a dark video, so the bar is a frosted white pill)

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50">
        {/* Same geometry as the reference: 22px inset left/right, 20px from top,
            ~90px tall, 12px corners, 22px inner padding, 3-column grid so the
            links sit dead-centre. */}
        <div
          className={`mx-3 mt-3 grid h-[60px] grid-cols-[1fr_auto] items-center rounded-xl px-4 transition-[background-color,box-shadow,backdrop-filter] duration-500 ease-[var(--ease-out)] md:mx-[22px] md:mt-4 md:h-[72px] md:px-[22px] lg:grid-cols-[1fr_auto_1fr] ${
            pill
              ? "bg-white/45 shadow-[0_8px_30px_rgba(0,0,0,0.08)] backdrop-blur-xl"
              : "bg-white/75 shadow-[0_8px_30px_rgba(0,0,0,0.06)] backdrop-blur-xl"
          } ${light ? "text-white" : "text-ink"}`}
        >
          {/* left: logo + language */}
          <div className="flex min-w-0 items-center gap-6">
            <a href="/" aria-label="GTM Sage home" className="relative flex h-9 items-center gap-0.5 overflow-hidden">
              <LogoMark className="h-8 w-8 shrink-0" />
              {/* the mark IS the "G" of GTM Sage, so the wordmark is just "TM Sage"; it slides left (behind the G) and vanishes once the hero is scrolled past, leaving only the G */}
              <span
                aria-hidden="true"
                className={`font-brand text-[1.65rem] font-extrabold leading-none tracking-[-0.04em] whitespace-nowrap transition-all duration-500 ease-[var(--ease-out)] ${
                  pill ? "-ml-1 max-w-0 -translate-x-8 opacity-0" : "max-w-[160px] translate-x-0 opacity-100"
                }`}
              >
                TM Sage
              </span>
            </a>
          </div>

          {/* centre: links */}
          <nav className="hidden items-center gap-5 xl:gap-10 lg:flex" aria-label="Primary">
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="group relative whitespace-nowrap font-body text-[14px] font-medium uppercase tracking-[0.01em]"
              >
                {l.label}
                <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-current transition-transform duration-300 group-hover:scale-x-100" />
              </a>
            ))}
          </nav>

          {/* right: log in + CTA */}
          <div className="flex items-center justify-end gap-5 xl:gap-9">
            <a href="#contact" className="hidden whitespace-nowrap font-body text-[14px] font-medium uppercase sm:block">
              Log in
            </a>
            <span className="hidden sm:block">
              <Button href="/contact" size="nav" variant={light ? "white" : "dark"}>
                Let&apos;s Talk
              </Button>
            </span>
            <button
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen((o) => !o)}
              className={`grid h-11 w-11 place-items-center rounded-full lg:hidden ${
                light ? "bg-white/15" : "bg-ink/5"
              } ${open ? "text-white" : ""}`}
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            key="menu"
            initial={{ clipPath: "circle(0% at 92% 6%)" }}
            animate={{ clipPath: "circle(150% at 92% 6%)" }}
            exit={{ clipPath: "circle(0% at 92% 6%)" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-center bg-brand-950 px-8 text-white lg:hidden"
          >
            <nav className="flex flex-col gap-2">
              {NAV_LINKS.map((l, i) => (
                <motion.a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  initial={{ y: 40, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.2 + i * 0.06, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  className="h-display text-[2.6rem]"
                >
                  {l.label}
                </motion.a>
              ))}
            </nav>
            <motion.div
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="mt-10"
            >
              <Button href="/contact" variant="lilac" size="block" onClick={() => setOpen(false)}>
                Let&apos;s Talk
              </Button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
