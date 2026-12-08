"use client";

import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "framer-motion";
import { Check, Sparkles } from "lucide-react";
import ScrollHeading from "./ui/ScrollHeading";
import Button from "./ui/Button";
import { VISUALS } from "./ui/Visuals";
import { SERVICES } from "@/lib/content";

const N = SERVICES.length;
const E = [0.22, 1, 0.36, 1];
const clamp = (v) => Math.min(1, Math.max(0, v));

/* Floating feature chips + "ready" badge around the device (per service) */
const FEATURES = {
  site: { badge: "Your website is ready", chips: ["Mobile-optimized", "Call tracking", "Lead forms", "Review widgets"] },
  admin: { badge: "Your admin panel is live", chips: ["Edit pages", "Unified inbox", "Offers & blogs", "No code needed"] },
  app: { badge: "Your app is ready", chips: ["Live dashboards", "Role-based access", "Custom workflows", "Smart reports"] },
  marketing: { badge: "Your campaign is live", chips: ["SEO ranking", "Google & Meta ads", "Festive campaigns", "Lead tracking"] },
  brand: { badge: "Your brand kit is ready", chips: ["Logo & identity", "UI / UX design", "Brand guidelines", "Social creatives"] },
  growth: { badge: "Your growth plan is ready", chips: ["Data-led roadmap", "Monthly reports", "Clear KPIs", "One growth engine"] },
};
const CHIP_POS = [
  "left-[-118px] top-[16%]",
  "left-[-96px] top-[62%]",
  "right-[-112px] top-[34%]",
  "right-[-100px] top-[78%]",
];

function Chip({ text, pos, i }) {
  return (
    <motion.span
      initial={{ opacity: 0, scale: 0.7, y: 14 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ delay: 0.5 + i * 0.15, type: "spring", stiffness: 260, damping: 18 }}
      className={`absolute z-10 hidden whitespace-nowrap lg:block ${pos}`}
    >
      <motion.span
        animate={{ y: [0, i % 2 ? 7 : -7, 0] }}
        transition={{ duration: 4 + i * 0.6, repeat: Infinity, ease: "easeInOut" }}
        className="flex items-center gap-2 rounded-full bg-white px-3.5 py-2 text-[0.8rem] font-medium text-black shadow-[0_12px_30px_rgba(0,0,0,0.45)]"
      >
        <span className="grid h-5 w-5 place-items-center rounded-full bg-[#2FE37A]">
          <Check size={12} strokeWidth={3} />
        </span>
        {text}
      </motion.span>
    </motion.span>
  );
}

function Badge({ text }) {
  return (
    <motion.span
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3, duration: 0.6, ease: E }}
      className="absolute inset-x-0 -top-11 z-10 mx-auto flex w-fit items-center gap-2 rounded-full bg-white px-4 py-2 text-[0.82rem] font-medium text-black shadow-[0_12px_30px_rgba(0,0,0,0.45)]"
    >
      <span className="grid h-5 w-5 place-items-center rounded-full bg-[#2FE37A]">
        <Check size={12} strokeWidth={3} />
      </span>
      {text}
    </motion.span>
  );
}

function Segment({ i, progress, active }) {
  const fill = useTransform(progress, (v) => clamp(v * N - i));
  return (
    <span className="relative h-[5px] w-8 overflow-hidden rounded-full bg-white/20 sm:w-12">
      <motion.span
        style={{ scaleX: fill, transformOrigin: "left" }}
        className={`absolute inset-0 rounded-full ${active >= i ? "bg-[#2FE37A]" : "bg-transparent"}`}
      />
    </span>
  );
}

function TagBar({ progress, index, label }) {
  const fill = useTransform(progress, (v) => clamp(v * N - index));
  return (
    <div className="relative w-[300px] overflow-hidden bg-brand-600 px-[18px] pb-[14px] pt-[16px] text-black">
      <div className="flex items-center justify-between text-[0.95rem] font-medium">
        <span>{label}</span>
        <span className="tabular-nums">
          {index + 1}/{N}
        </span>
      </div>
      <motion.span
        style={{ scaleX: fill, transformOrigin: "left" }}
        className="absolute bottom-0 left-0 h-[3px] w-full bg-black"
      />
    </div>
  );
}

function useFitScale(mobileShare = 0.44, desktopOffset = 150, designH = 530) {
  const [s, setS] = useState(1);
  useEffect(() => {
    const calc = () => {
      const h = window.innerHeight;
      const mobile = window.innerWidth < 768;
      const avail = mobile ? h * mobileShare : h - desktopOffset;
      setS(Math.max(0.55, Math.min(1, avail / designH)));
    };
    calc();
    window.addEventListener("resize", calc);
    return () => window.removeEventListener("resize", calc);
  }, [mobileShare, desktopOffset, designH]);
  return s;
}

function Pinned() {
  const ref = useRef(null);
  const { scrollYProgress: raw } = useScroll({ target: ref, offset: ["start start", "end end"] });
  // Map so that at service i's resting position its segment is exactly full and the next is empty.
  const scrollYProgress = useTransform(raw, (v) => (v * (N - 1) + 1) / N);
  const [active, setActive] = useState(0);
  const scale = useFitScale();

  useMotionValueEvent(raw, "change", (v) => {
    setActive(Math.min(N - 1, Math.max(0, Math.round(v * (N - 1)))));
  });

  // One wheel notch = one service. While the section is pinned, step to the next/previous
  // service instead of scrolling freely; release at both ends so the page continues normally.
  useEffect(() => {
    let lock = false;
    const onWheel = (e) => {
      const el = ref.current;
      if (!el || e.ctrlKey || Math.abs(e.deltaY) < 2) return;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      if (r.top > 2 || r.bottom < vh - 2) return; // not pinned
      const dir = e.deltaY > 0 ? 1 : -1;
      const travel = r.height - vh;
      const cur = Math.round((-r.top / travel) * (N - 1));
      const next = cur + dir;
      if (next < 0 || next > N - 1) return; // at an end → let the page scroll on
      e.preventDefault();
      if (lock) return;
      lock = true;
      const top = window.scrollY + r.top + (next / (N - 1)) * travel;
      window.scrollTo({ top, behavior: "smooth" });
      setTimeout(() => (lock = false), 750);
    };
    window.addEventListener("wheel", onWheel, { passive: false });
    return () => window.removeEventListener("wheel", onWheel);
  }, []);

  const s = SERVICES[active];
  const Visual = VISUALS[s.key];

  return (
    <div ref={ref} className="relative" style={{ height: `${100 + (N - 1) * 70}vh` }}>
      <div className="sticky top-0 grid h-[100svh] grid-rows-[1fr_auto] overflow-hidden bg-black text-white md:grid-cols-2 md:grid-rows-1">
        {/* LEFT — copy */}
        <div className="relative flex flex-col px-4 pb-4 pt-[96px] md:pt-[110px]">
          <div className="flex justify-center gap-2" aria-hidden="true">
            {SERVICES.map((_, i) => (
              <Segment key={i} i={i} progress={scrollYProgress} active={active} />
            ))}
          </div>

          <div className="flex flex-1 items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={s.key}
                initial={{ opacity: 0, y: 36, filter: "blur(8px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -36, filter: "blur(8px)" }}
                transition={{ duration: 0.5, ease: E }}
                className="mx-auto max-w-[620px] text-center"
              >
                <h3 className="h-display text-[clamp(2rem,4.3vw,3.5rem)] leading-[0.95]">{s.title}</h3>
                <p className="sub mx-auto mt-5 max-w-[500px]">{s.text}</p>
              </motion.div>
            </AnimatePresence>
          </div>

          <Button href="#contact" variant="lilac" size="block" className="max-md:!h-12">
            Let&apos;s Build Something
          </Button>
        </div>

        {/* RIGHT — device */}
        <div className="grid-lines grid-lines-light relative flex items-center justify-center border-l border-white/10 pt-4 md:pt-[56px]">
          <div style={{ width: 300 * scale, height: 526 * scale }}>
            <div style={{ transform: `scale(${scale})`, transformOrigin: "top left", width: 300 }}>
              <AnimatePresence mode="wait">
                <motion.div
                  key={s.key}
                  initial={{ opacity: 0, y: 50, rotate: 2 }}
                  animate={{ opacity: 1, y: 0, rotate: 0 }}
                  exit={{ opacity: 0, y: -40, rotate: -2 }}
                  transition={{ duration: 0.5, ease: E }}
                  className="relative"
                >
                  {FEATURES[s.key] && <Badge text={FEATURES[s.key].badge} />}
                  {FEATURES[s.key]?.chips.map((c, i) => (
                    <Chip key={c} text={c} pos={CHIP_POS[i]} i={i} />
                  ))}
                  <Visual />
                  <TagBar progress={scrollYProgress} index={active} label={s.label} />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function WhatWeDo() {
  return (
    <section id="services" className="scroll-mt-0">
      <div className="bg-white pb-28 pt-24 md:pb-44 md:pt-40">
        <ScrollHeading
          title="Everything your brand needs to grow"
          sub="Websites, apps, design and marketing — powerful work for every way you show up online."
          icon={<Sparkles size={44} strokeWidth={1.5} />}
        />
      </div>
      <Pinned />
    </section>
  );
}
