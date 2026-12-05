"use client";

import { useEffect, useRef } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { Check, Globe, Palette, TrendingUp } from "lucide-react";
import Button from "./ui/Button";
import { LogoMark } from "./ui/Logo";
import BrowserWindow, { PageSkeleton } from "./ui/BrowserWindow";
import { HERO } from "@/lib/content";

const EASE = [0.22, 1, 0.36, 1];

/** A layer that drifts with the pointer (depth px) and with scroll (speed). */
function Layer({ mx, my, depth = 20, speed = 0, scrollY, className = "", style, children }) {
  const x = useTransform(mx, [-0.5, 0.5], [-depth, depth]);
  const yPointer = useTransform(my, [-0.5, 0.5], [-depth, depth]);
  const yScroll = useTransform(scrollY, [0, 900], [0, speed * 900]);
  return (
    <motion.div style={{ x, y: yPointer, ...style }} className={className}>
      <motion.div style={{ y: yScroll }}>{children}</motion.div>
    </motion.div>
  );
}

function Float({ children, amp = 12, dur = 6, rot = 0, delay = 0 }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      animate={reduce ? undefined : { y: [0, -amp, 0], rotate: [rot, rot + 1.4, rot] }}
      transition={{ duration: dur, repeat: Infinity, ease: "easeInOut", delay }}
      style={{ rotate: rot }}
    >
      {children}
    </motion.div>
  );
}

export default function Hero() {
  const ref = useRef(null);
  const video = useRef(null);
  const { scrollY } = useScroll();

  // Decode the video only while the hero is on screen (same look, far less work while scrolling).
  useEffect(() => {
    const v = video.current;
    const el = ref.current;
    if (!v || !el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.05 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const mx = useSpring(useMotionValue(0), { stiffness: 60, damping: 18 });
  const my = useSpring(useMotionValue(0), { stiffness: 60, damping: 18 });

  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };

  const copyY = useTransform(scrollY, [0, 700], [0, -60]);

  return (
    <section
      id="top"
      ref={ref}
      onPointerMove={onMove}
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-white text-black"
    >
      {/* ── HD video backdrop — natural colours, no tint ── */}
      <div className="pointer-events-none absolute inset-0 -z-20 overflow-hidden" aria-hidden="true">
        <video
          ref={video}
          className="h-full w-full object-cover motion-reduce:hidden"
          src="/media/hero-team.mp4"
          poster="/media/team-laptops.jpg"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
        />
        {/* light wash so the black headline stays readable over the video */}
        <div className="absolute inset-0 bg-gradient-to-r from-white/85 via-white/55 to-transparent max-lg:from-white/80 max-lg:via-white/65 max-lg:to-white/55" />
        <div className="absolute inset-0 bg-[#2FE37A]/[0.06]" />
      </div>

      {/* ── copy ─────────────────────────────────────────────────────── */}
      <motion.div
        style={{ y: copyY }}
        className="relative z-10 mx-auto flex w-full max-w-[1500px] flex-1 flex-col justify-center px-5 pb-8 pt-32 md:px-10 md:pt-36 lg:pt-32"
      >
        <h1 className="shrink-0 font-heading text-[clamp(2.1rem,4.6vw,3.9rem)] font-medium leading-[1.04] tracking-[-0.03em]" aria-label={HERO.lines.join(" ")}>
          {HERO.lines.map((line, i) => (
            <span key={i} className="block overflow-hidden whitespace-nowrap pb-[0.07em]" aria-hidden="true">
              <span className="hero-rise block" style={{ "--d": `${0.1 + i * 0.08}s` }}>
                {line}
              </span>
            </span>
          ))}
        </h1>

        <p
          style={{ "--d": "0.5s" }}
          className="hero-fade mt-6 max-w-[540px] shrink-0 font-body text-[1.02rem] leading-relaxed text-[#3f3f46] lg:mt-5"
        >
          {HERO.sub}
        </p>

        <div
          style={{ "--d": "0.65s" }}
          className="hero-fade mt-7 flex shrink-0 flex-wrap items-center gap-3 lg:mt-6"
        >
          <Button href="#contact" variant="lilac" size="md" arrow>
            {HERO.primary}
          </Button>
          <Button href="#services" variant="outlineDark" size="md">
            {HERO.secondary}
          </Button>
        </div>
      </motion.div>

      {/* ── floating composition (right) ─────────────────────────────── */}
      <div className="pointer-events-none absolute inset-0 hidden lg:block" aria-hidden="true">
        {/* ring-light analogue */}
        <Layer mx={mx} my={my} depth={10} speed={0.05} scrollY={scrollY} className="absolute right-[9%] top-[9%]">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1, rotate: 360 }}
            transition={{ opacity: { duration: 1.2, delay: 0.4 }, scale: { duration: 1.4, delay: 0.4, ease: EASE }, rotate: { duration: 90, repeat: Infinity, ease: "linear" } }}
            className="h-[320px] w-[320px] rounded-full border-[14px] border-[#2FE37A]/25"
            style={{ borderTopColor: "rgba(47,227,122,0.7)" }}
          />
        </Layer>

        {/* main window */}
        <Layer mx={mx} my={my} depth={22} speed={-0.08} scrollY={scrollY} className="absolute right-[5%] top-[19%] w-[min(30vw,420px)]">
          <motion.div
            initial={{ opacity: 0, y: 80, rotate: -2 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.3, delay: 0.5, ease: EASE }}
          >
            <Float amp={10} dur={7} rot={-3}>
              <BrowserWindow url="gtmsage.com/your-next-launch">
                <PageSkeleton delay={1.1} />
              </BrowserWindow>
            </Float>
          </motion.div>
        </Layer>

        {/* checklist window */}
        <Layer mx={mx} my={my} depth={40} speed={-0.16} scrollY={scrollY} className="absolute bottom-[12%] right-[27%] w-[200px]">
          <motion.div
            initial={{ opacity: 0, x: -50, y: 40 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ duration: 1.2, delay: 1.1, ease: EASE }}
          >
            <Float amp={14} dur={8} rot={4} delay={0.6}>
              <div className="rounded-2xl bg-white p-4 text-ink shadow-[0_24px_60px_rgba(0,0,0,0.35)]">
                <p className="eyebrow mb-3 text-black">Project status</p>
                {["Strategy", "Design", "Development", "Launch"].map((t, i) => (
                  <motion.div
                    key={t}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 1.8 + i * 0.25 }}
                    className="flex items-center gap-2.5 border-t border-brand-100 py-2 text-[0.8rem] first:border-0"
                  >
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 2.0 + i * 0.25, type: "spring", stiffness: 400, damping: 14 }}
                      className="grid h-5 w-5 place-items-center rounded-full bg-brand-600 text-black"
                    >
                      <Check size={12} strokeWidth={3} />
                    </motion.span>
                    {t}
                  </motion.div>
                ))}
              </div>
            </Float>
          </motion.div>
        </Layer>

        {/* chat-bubble pair (mirrors the reference's floating widget) */}
        <Layer mx={mx} my={my} depth={14} speed={-0.03} scrollY={scrollY} className="absolute bottom-[7%] right-[8%] w-[240px]">
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 2.2, type: "spring", stiffness: 180, damping: 18 }}
            className="mb-3 flex items-end gap-2"
          >
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-lilac text-black">
              <LogoMark className="h-5 w-5" />
            </span>
            <span className="rounded-[22px] rounded-bl-md bg-brand-950/80 px-4 py-3 text-[0.9rem] text-white leading-snug backdrop-blur-md">
              Got an idea you want to see online?
            </span>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 3, type: "spring", stiffness: 180, damping: 18 }}
            className="ml-11 rounded-[22px] rounded-bl-md bg-brand-600 p-3 text-black"
          >
            <p className="px-1 pb-2.5 pt-0.5 text-[0.95rem]">Let&apos;s build it together!</p>
            <span className="block rounded-xl bg-brand-400/50 py-2.5 text-center text-[0.9rem] font-medium">
              Let&apos;s go!
            </span>
          </motion.div>
        </Layer>
      </div>

      {/* ── mobile composition ───────────────────────────────────────── */}
      <div className="relative z-10 w-full max-w-[600px] px-5 pb-6 md:px-10 lg:hidden" aria-hidden="true">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1, ease: EASE }}
        >
          <Float amp={8} dur={7} rot={-2}>
            <BrowserWindow url="gtmsage.com">
              <PageSkeleton delay={1.5} />
            </BrowserWindow>
          </Float>
        </motion.div>
      </div>

      {/* ── proof badges ─────────────────────────────────────────────── */}
      <motion.ul
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.3, duration: 0.8 }}
        className="relative z-10 mx-auto flex w-full max-w-[1500px] flex-wrap items-center gap-x-10 gap-y-4 px-5 pb-8 md:px-10"
      >
        {[
          [Globe, "Web & apps"],
          [Palette, "Design & brand"],
          [TrendingUp, "SEO & growth"],
        ].map(([Icon, label]) => (
          <li key={label} className="flex items-center gap-2.5 font-body text-[0.85rem] uppercase tracking-wide text-[#52525b]">
            <Icon size={20} strokeWidth={1.6} />
            {label}
          </li>
        ))}
      </motion.ul>
    </section>
  );
}
