"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Magnetic, SplitLines, E } from "./fx";
import { Photo, PHOTOS } from "./Visuals";
import { PILLARS } from "@/lib/services";

function Row({ reverse }) {
  const list = reverse ? [...PILLARS].reverse() : PILLARS;
  return (
    <div className="marquee overflow-hidden">
      <div
        className="marquee-track"
        style={{ "--marquee-speed": reverse ? "70s" : "60s", animationDirection: reverse ? "reverse" : "normal" }}
      >
        {[0, 1].map((k) => (
          <div key={k} className="flex shrink-0 items-center" aria-hidden="true">
            {list.map((p) => (
              <span key={p.id} className="flex items-center">
                <span className="px-8 font-heading text-[clamp(1.8rem,4.4vw,3.6rem)] font-medium leading-[1.2] tracking-[-0.03em] text-black/10 transition-colors duration-500 hover:text-black">
                  {p.short}
                </span>
                <span className="h-2.5 w-2.5 rotate-45 bg-[#2FE37A]" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

function Orb() {
  const ref = useRef(null);
  const move = (e) => {
    const r = ref.current.getBoundingClientRect();
    ref.current.style.setProperty("--x", `${e.clientX - r.left}px`);
    ref.current.style.setProperty("--y", `${e.clientY - r.top}px`);
  };
  return (
    <Magnetic strength={0.4}>
      <div className="relative">
        <motion.span
          aria-hidden="true"
          className="absolute -inset-5 rounded-full border border-dashed border-black/25"
          animate={{ rotate: 360 }}
          transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
        />
        <motion.a
          ref={ref}
          href="mailto:hello@gtmsage.com"
          onPointerMove={move}
          whileTap={{ scale: 0.96 }}
          style={{ "--x": "50%", "--y": "50%" }}
          className="group relative grid h-[170px] w-[170px] place-items-center overflow-hidden rounded-full bg-[#2FE37A] font-body font-medium text-black md:h-[200px] md:w-[200px]"
        >
          <span
            className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            style={{ background: "radial-gradient(260px circle at var(--x) var(--y), #ffffff, transparent 70%)" }}
          />
          <span className="relative flex flex-col items-center gap-2 text-lg md:text-xl">
            Let&apos;s talk
            <ArrowUpRight className="transition-transform duration-500 ease-[var(--ease-out)] group-hover:-translate-y-1.5 group-hover:translate-x-1.5" />
          </span>
        </motion.a>
      </div>
    </Magnetic>
  );
}

export default function ServicesCTA() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    <section id="contact" ref={ref} className="relative isolate overflow-hidden bg-white py-20 text-black md:py-28">
      <motion.div style={{ y: bgY }} className="absolute inset-x-0 -inset-y-[10%] -z-10 opacity-35">
        <Photo src={PHOTOS.desk} pos="object-[50%_40%]" className="h-full w-full" sizes="100vw" />
      </motion.div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-white via-white/70 to-white" />

      <Row />

      <div className="mx-auto my-12 flex max-w-[1100px] flex-col items-center gap-8 px-4 text-center md:my-20">
        <h2
          className="font-heading text-[clamp(1.9rem,4vw,3.4rem)] font-medium leading-[1.05] tracking-[-0.03em]"
          aria-label="Let's build your growth system."
        >
          <SplitLines lines={["Let's build your", "growth system."]} view stagger={0.02} />
        </h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.3, ease: E }}
          className="max-w-[460px] font-body text-[1rem] leading-relaxed text-[#52525b]"
        >
          Get discovered, build local trust, capture qualified leads and convert them automatically.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, scale: 0.7 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.4, ease: E }}
          className="py-4"
        >
          <Orb />
        </motion.div>
        <a href="mailto:hello@gtmsage.com" className="font-body text-[12px] uppercase tracking-[0.08em] text-[#52525b] transition-colors hover:text-black">
          hello@gtmsage.com
        </a>
      </div>

      <Row reverse />
    </section>
  );
}
