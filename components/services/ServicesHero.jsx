"use client";

import { useRef } from "react";
import { motion, useMotionTemplate, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight, MapPin, MessageCircle } from "lucide-react";
import { Magnetic, SplitLines, E } from "./fx";
import { Photo, PHOTOS } from "./Visuals";
import { SERVICES_HERO, PILLARS } from "@/lib/services";

const LIME = "#2FE37A";

function PillBtn({ href, children, solid }) {
  return (
    <motion.a
      href={href}
      whileTap={{ scale: 0.96 }}
      className={`group relative inline-flex h-12 items-center gap-2 overflow-hidden rounded-full px-7 font-body text-[15px] font-medium transition-colors duration-300 ${
        solid ? "bg-[#2FE37A] text-black hover:bg-black hover:text-white" : "text-black ring-1 ring-inset ring-black/30 hover:bg-black/5 hover:ring-black"
      }`}
    >
      {children}
      <ArrowUpRight size={17} className="transition-transform duration-500 ease-[var(--ease-out)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
    </motion.a>
  );
}

/** Photo that wipes in from the bottom while its content settles from an over-scale. */
function RevealFrame({ children, className, delay = 0, style }) {
  return (
    <motion.div
      style={style}
      initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
      animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
      transition={{ duration: 1.3, ease: E, delay }}
      className={`absolute overflow-hidden ${className}`}
    >
      <motion.div
        className="absolute inset-[-8%]"
        initial={{ scale: 1.35 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.8, ease: E, delay }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

/** Rotating circular text badge. */
function Badge() {
  return (
    <div className="relative h-[104px] w-[104px] md:h-[124px] md:w-[124px]">
      <motion.svg
        viewBox="0 0 120 120"
        className="absolute inset-0"
        animate={{ rotate: 360 }}
        transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
        aria-hidden="true"
      >
        <defs>
          <path id="badgeCircle" d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0" />
        </defs>
        <circle cx="60" cy="60" r="60" fill={LIME} />
        <text fill="#000" fontSize="11.5" fontWeight="600" letterSpacing="2.4" fontFamily="ManyChatGravity, sans-serif">
          <textPath href="#badgeCircle">GET FOUND • GET TRUSTED • GET CHOSEN •</textPath>
        </text>
      </motion.svg>
      <span className="absolute inset-0 grid place-items-center text-black">
        <ArrowUpRight size={30} strokeWidth={1.8} />
      </span>
    </div>
  );
}

export default function ServicesHero() {
  const section = useRef(null);
  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end start"] });
  const yBack = useTransform(scrollYProgress, [0, 1], [0, 110]);
  const yFront = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const yCopy = useTransform(scrollYProgress, [0, 1], [0, 70]);
  const fade = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  // pointer: soft lime glow + spring-driven depth for the floating chips
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const sx = useSpring(px, { stiffness: 60, damping: 18 });
  const sy = useSpring(py, { stiffness: 60, damping: 18 });
  const glow = useMotionTemplate`radial-gradient(520px circle at ${useTransform(sx, (v) => v * 100)}% ${useTransform(sy, (v) => v * 100)}%, rgba(47,227,122,0.22), transparent 70%)`;
  const chipX = useTransform(sx, [0, 1], [-18, 18]);
  const chipY = useTransform(sy, [0, 1], [-14, 14]);
  const onMove = (e) => {
    if (e.pointerType === "touch") return;
    const r = section.current.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width);
    py.set((e.clientY - r.top) / r.height);
  };

  return (
    <section
      id="top"
      ref={section}
      onPointerMove={onMove}
      className="relative isolate flex min-h-[100svh] flex-col justify-between overflow-hidden bg-white pt-28 text-black md:pt-32"
    >
      {/* animated background: drifting lime blobs on white */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-20 overflow-hidden">
        <motion.span
          className="absolute -left-[10%] top-[-10%] h-[520px] w-[520px] rounded-full will-change-transform bg-[radial-gradient(closest-side,rgba(47,227,122,0.30),transparent)]"
          animate={{ x: [0, 160, 40, 0], y: [0, 80, 180, 0], scale: [1, 1.15, 0.95, 1] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.span
          className="absolute right-[-8%] top-[20%] h-[460px] w-[460px] rounded-full will-change-transform bg-[radial-gradient(closest-side,rgba(47,227,122,0.25),transparent)]"
          animate={{ x: [0, -140, -30, 0], y: [0, 120, -60, 0], scale: [1, 0.9, 1.15, 1] }}
          transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.span
          className="absolute bottom-[-15%] left-[30%] h-[420px] w-[420px] rounded-full will-change-transform bg-[radial-gradient(closest-side,rgba(47,227,122,0.20),transparent)]"
          animate={{ x: [0, 120, -100, 0], y: [0, -90, 20, 0] }}
          transition={{ duration: 26, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>
      <motion.div className="pointer-events-none absolute inset-0 -z-10" style={{ background: glow }} />
      <div
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.07]"
        style={{
          backgroundImage: "linear-gradient(#000 1px,transparent 1px),linear-gradient(90deg,#000 1px,transparent 1px)",
          backgroundSize: "88px 88px",
          maskImage: "radial-gradient(ellipse at 30% 40%, black, transparent 72%)",
          WebkitMaskImage: "radial-gradient(ellipse at 30% 40%, black, transparent 72%)",
        }}
      />

      <div className="mx-auto grid w-full max-w-[1320px] flex-1 items-center gap-10 px-4 pb-10 md:px-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-6">
        {/* copy */}
        <motion.div style={{ y: yCopy, opacity: fade }}>
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: E }}
            className="tag-pill mb-6"
          >
            <span className="tag-pill__dot animate-pulse" />
            <span className="truncate">{SERVICES_HERO.eyebrow}</span>
          </motion.p>

          <h1
            className="font-heading text-[clamp(2.1rem,4.6vw,3.9rem)] font-medium leading-[1.04] tracking-[-0.03em]"
            aria-label={SERVICES_HERO.lines.join(" ")}
          >
            <SplitLines lines={SERVICES_HERO.lines} delay={0.2} stagger={0.02} />
          </h1>
          <motion.span
            aria-hidden="true"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.1, delay: 1.0, ease: E }}
            className="mt-4 block h-[3px] w-24 origin-left rounded-full bg-[#2FE37A]"
          />

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.95, ease: E }}
            className="mt-6 max-w-[520px] font-body text-[1.02rem] leading-relaxed text-[#52525b]"
          >
            {SERVICES_HERO.sub}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 1.1, ease: E }}
            className="mt-8 flex flex-wrap gap-3"
          >
            <Magnetic strength={0.25}>
              <PillBtn href="#contact" solid>
                Book a discovery call
              </PillBtn>
            </Magnetic>
            <Magnetic strength={0.25}>
              <PillBtn href="#pillars">Explore the pillars</PillBtn>
            </Magnetic>
          </motion.div>
        </motion.div>

        {/* layered image composition */}
        <div className="relative mx-auto h-[420px] w-full max-w-[560px] sm:h-[520px] lg:h-[min(66svh,600px)]">
          <motion.div style={{ y: yBack }} className="absolute inset-0">
            <RevealFrame className="right-0 top-0 h-[90%] w-[64%] rounded-t-[999px] rounded-b-[1.75rem]" delay={0.25}>
              <Photo src={PHOTOS.portrait} pos="object-[50%_18%]" className="h-full w-full" priority sizes="(min-width:1024px) 30vw, 60vw" />
            </RevealFrame>
          </motion.div>

          <motion.div style={{ y: yFront }} className="absolute inset-0">
            <RevealFrame className="bottom-0 left-0 h-[44%] w-[58%] rounded-[1.5rem] ring-[6px] ring-white" delay={0.55}>
              <Photo src={PHOTOS.team} pos="object-[55%_35%]" className="h-full w-full" sizes="(min-width:1024px) 30vw, 60vw" />
            </RevealFrame>
          </motion.div>

          <motion.div
            className="absolute left-[2%] top-[4%] z-10"
            initial={{ opacity: 0, scale: 0.4, rotate: -40 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1.1, delay: 1.2, ease: E }}
          >
            <Badge />
          </motion.div>

          <motion.div style={{ x: chipX, y: chipY }} className="absolute right-0 top-[40%] z-10 hidden sm:block">
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.9, delay: 1.5, ease: E }}
              className="flex items-center gap-2 rounded-2xl bg-white/90 px-3.5 py-2.5 ring-1 ring-black/10 shadow-[0_18px_40px_rgba(0,0,0,0.12)] backdrop-blur-md"
            >
              <span className="grid h-7 w-7 place-items-center rounded-full bg-[#2FE37A] text-black">
                <MapPin size={14} />
              </span>
              <span className="font-body text-[12px] font-medium">Top of the map pack</span>
            </motion.div>
          </motion.div>

          <motion.div style={{ x: chipX, y: chipY }} className="absolute bottom-[8%] right-[2%] z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 1.7, ease: E }}
              className="flex items-center gap-2 rounded-2xl bg-[#2FE37A] px-3.5 py-2.5 text-black"
            >
              <MessageCircle size={16} />
              <span className="font-body text-[12px] font-medium">New lead on WhatsApp</span>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* ticker */}
      <div className="marquee border-y border-black/10 py-4">
        <div className="marquee-track" style={{ "--marquee-speed": "55s" }}>
          {[0, 1].map((k) => (
            <div key={k} className="flex shrink-0 items-center" aria-hidden={k === 1}>
              {PILLARS.map((p) => (
                <span key={p.id} className="flex items-center">
                  <span className="px-6 font-body text-[12px] uppercase tracking-[0.08em] text-black/70">{p.short}</span>
                  <span className="h-1.5 w-1.5 rotate-45 bg-[#2FE37A]" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
