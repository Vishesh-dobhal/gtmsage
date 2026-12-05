"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  AppWindow,
  ArrowLeft,
  ArrowRight,
  Cpu,
  Gem,
  Globe,
  Megaphone,
  PenTool,
  Search,
  Target,
  TrendingUp,
  Workflow,
} from "lucide-react";
import BrowserWindow from "./ui/BrowserWindow";
import { EXPERIENCE_CARDS } from "@/lib/content";

const ICONS = {
  palette: PenTool,
  code: Globe,
  compass: Target,
  globe: Globe,
  app: AppWindow,
  pen: PenTool,
  gem: Gem,
  megaphone: Megaphone,
  trend: TrendingUp,
  search: Search,
  target: Target,
  workflow: Workflow,
  cpu: Cpu,
};
const FULL = "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)";
const SLIVER = "polygon(42% 0%, 58% 0%, 52.5% 100%, 47.5% 100%)";

/** The photograph that shows through the giant letters — HD photo, duotoned to violet. */
function Scene() {
  return (
    <div className="absolute inset-0 overflow-hidden bg-brand-700">
      <Image
        src="/media/portrait-studio.jpg"
        alt=""
        fill
        sizes="100vw"
        quality={85}
        className="object-cover object-[50%_20%] grayscale contrast-[1.1] brightness-90"
      />
      <span className="absolute inset-0 bg-brand-600 opacity-35 mix-blend-multiply" />
    </div>
  );
}

function Card({ icon, title, text }) {
  const Icon = ICONS[icon];
  return (
    <motion.a
      href="#capabilities"
      whileHover={{ y: -8 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="group flex h-[190px] w-[264px] shrink-0 snap-start flex-col justify-between bg-white p-5 text-left shadow-[0_1px_0_rgba(0,0,0,0.06)] sm:h-[200px] sm:w-[304px]"
    >
      <div>
        <div className="flex items-center gap-3">
          <Icon size={26} strokeWidth={1.6} className="text-black transition-transform duration-500 group-hover:rotate-[-8deg] group-hover:scale-110" />
          <h3 className="font-brand text-[1.2rem] font-extrabold uppercase leading-[1.02] tracking-[-0.03em] sm:text-[1.4rem]">{title}</h3>
        </div>
        <p className="sub mt-3 !text-[0.88rem] !leading-[1.3] text-ink/85">{text}</p>
      </div>
      <span className="inline-flex w-fit items-center gap-1.5 border-b border-ink/60 pb-px text-[0.9rem] transition-colors group-hover:border-black group-hover:text-black">
        Learn more <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
      </span>
    </motion.a>
  );
}

export default function Experiences() {
  const ref = useRef(null);
  const scroller = useRef(null);
  const [edge, setEdge] = useState({ start: true, end: false });
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });

  const clipPath = useTransform(p, [0, 0.4], [FULL, SLIVER]);
  const wordScale = useTransform(p, [0, 0.4], [1, 0.3]);
  const wordOpacity = useTransform(p, [0.22, 0.42], [1, 0]);
  const contentOpacity = useTransform(p, [0.3, 0.5], [0, 1]);
  const contentY = useTransform(p, [0.3, 0.5], [70, 0]);
  const winLeftY = useTransform(p, [0.3, 1], [120, -70]);
  const winRightY = useTransform(p, [0.3, 1], [-40, 110]);
  const winLeftR = useTransform(p, [0.3, 1], [-12, -4]);
  const winRightR = useTransform(p, [0.3, 1], [10, 3]);

  const onScroll = () => {
    const el = scroller.current;
    if (!el) return;
    setEdge({ start: el.scrollLeft < 4, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 4 });
  };
  const scrollBy = (dir) => scroller.current?.scrollBy({ left: dir * 324, behavior: "smooth" });

  return (
    <section id="experiences" ref={ref} className="relative h-[300vh]">
      <div className="sticky top-0 h-[100svh] overflow-hidden bg-lilac">
        <div className="grid-lines absolute inset-0" />

        {/* scene that narrows to a V-shaped sliver */}
        <motion.div style={{ clipPath }} className="absolute inset-0">
          <Scene />
        </motion.div>

        {/* giant lilac letters sitting on top of the scene */}
        <motion.div
          style={{ scale: wordScale, opacity: wordOpacity }}
          className="pointer-events-none absolute inset-0 grid place-items-center"
          aria-hidden="true"
        >
          <span className="whitespace-nowrap font-brand text-[14vw] font-extrabold leading-none tracking-[-0.06em] text-white">
            experiences
          </span>
        </motion.div>

        {/* floating browser windows — layered parallax */}
        <motion.div
          style={{ y: winLeftY, rotate: winLeftR, opacity: contentOpacity }}
          className="absolute left-[2.5%] top-[48%] hidden w-[220px] xl:block"
          aria-hidden="true"
        >
          <BrowserWindow tone="light" url="brand.studio">
            <div className="space-y-2">
              <div className="h-3 w-3/4 rounded-full bg-brand-300" />
              <div className="h-2 w-full rounded-full bg-brand-100" />
              <div className="h-16 rounded-lg bg-gradient-to-br from-brand-400 to-brand-600" />
            </div>
          </BrowserWindow>
        </motion.div>
        <motion.div
          style={{ y: winRightY, rotate: winRightR, opacity: contentOpacity }}
          className="absolute right-[2.5%] top-[12%] hidden w-[200px] xl:block"
          aria-hidden="true"
        >
          <BrowserWindow tone="light" url="app.yourbrand.com">
            <div className="flex h-24 items-end gap-1.5">
              {[40, 65, 50, 85, 60, 95].map((h, i) => (
                <span key={i} className="flex-1 rounded-t bg-brand-500" style={{ height: `${h}%`, opacity: 0.45 + i * 0.1 }} />
              ))}
            </div>
          </BrowserWindow>
        </motion.div>

        {/* content */}
        <motion.div
          style={{ opacity: contentOpacity, y: contentY }}
          className="relative z-10 mx-auto flex h-full max-w-[1100px] flex-col items-center justify-center px-4 pt-20 text-center"
        >
          <h2 className="h-display text-[clamp(1.9rem,min(4.6vw,6.6vh),3.5rem)] leading-[0.95] text-white">
            More than just websites.
            <br />
            We build digital experiences.
          </h2>
          <p className="sub mx-auto mt-5 hidden max-w-[600px] text-white md:block">
            From the first idea to the final launch, we bring design, technology, and strategy together to build digital
            experiences that help businesses stand out.
          </p>

          <div
            ref={scroller}
            onScroll={onScroll}
            className="no-scrollbar mt-8 flex w-full snap-x snap-mandatory gap-5 overflow-x-auto px-1 md:mt-9 md:max-w-[960px]"
          >
            {EXPERIENCE_CARDS.map((c) => (
              <Card key={c.title} {...c} />
            ))}
          </div>

          <div className="mt-7 flex items-center gap-3">
            {[
              [-1, ArrowLeft, edge.start, "Previous"],
              [1, ArrowRight, edge.end, "Next"],
            ].map(([dir, Icon, disabled, label]) => (
              <button
                key={label}
                type="button"
                aria-label={label}
                disabled={disabled}
                onClick={() => scrollBy(dir)}
                className="grid h-[54px] w-[54px] place-items-center rounded-full bg-lilac ring-1 ring-inset ring-ink transition-all duration-300 hover:bg-ink hover:text-white disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-lilac disabled:hover:text-current"
              >
                <Icon size={22} />
              </button>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
