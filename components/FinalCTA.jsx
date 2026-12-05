"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const E = [0.22, 1, 0.36, 1];

/** Giant conversion pill — the reference's footer CTA. Light follows the cursor. */
function MegaPill({ children }) {
  const ref = useRef(null);
  const move = (e) => {
    const r = ref.current.getBoundingClientRect();
    ref.current.style.setProperty("--x", `${e.clientX - r.left}px`);
    ref.current.style.setProperty("--y", `${e.clientY - r.top}px`);
  };
  return (
    <motion.a
      ref={ref}
      href="mailto:hello@gtmsage.com"
      onPointerMove={move}
      whileTap={{ scale: 0.985 }}
      className="group relative mx-auto flex h-[56px] w-full max-w-[340px] items-center justify-center overflow-hidden rounded-full bg-lilac font-body text-base font-medium text-ink sm:h-[64px] sm:max-w-[380px] sm:text-lg"
      style={{ "--x": "50%", "--y": "50%" }}
    >
      <span
        className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{ background: "radial-gradient(420px circle at var(--x) var(--y), #ffffff, transparent 70%)" }}
      />
      <span className="relative flex items-center gap-3">
        {children}
        <ArrowUpRight className="transition-transform duration-500 ease-[var(--ease-out)] group-hover:translate-x-1 group-hover:-translate-y-1" />
      </span>
    </motion.a>
  );
}

export default function FinalCTA() {
  return (
    <section
      id="contact"
      className="relative isolate overflow-hidden bg-brand-950 px-4 pb-16 pt-28 text-white md:px-10 md:pb-24 md:pt-44"
    >
      <div className="pointer-events-none absolute inset-0 -z-20" aria-hidden="true">
        <Image
          src="/media/strategy-session.jpg"
          alt=""
          fill
          sizes="100vw"
          quality={80}
          className="object-cover"
        />
        {/* neutral dark scrim so the white headline stays readable */}
        <div className="absolute inset-0 bg-black/65" />
      </div>
      <div className="grid-lines grid-lines-light pointer-events-none absolute inset-0 -z-10 opacity-60 [mask-image:radial-gradient(ellipse_at_50%_30%,black,transparent_70%)]" />
      <motion.div
        className="pointer-events-none absolute left-1/2 top-[8%] -z-10 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(47,227,122,0.35),transparent)]"
        animate={{ scale: [1, 1.12, 1], opacity: [0.7, 1, 0.7] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="mx-auto max-w-[1400px] text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: E }}
          className="eyebrow mx-auto mb-8 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2"
        >
          <span className="h-2 w-2 animate-pulse rounded-full bg-lilac" /> Taking on new projects
        </motion.p>

        <motion.h2
          className="h-display mx-auto max-w-[14ch] text-[clamp(2.8rem,8.4vw,7.4rem)]"
          aria-label="Ready to grow beyond the ordinary?"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.1 } } }}
        >
          {["Ready to grow", "beyond the", "ordinary?"].map((l) => (
            <span key={l} className="block overflow-hidden pb-[0.08em]" aria-hidden="true">
              <motion.span
                className="block"
                variants={{
                  hidden: { y: "110%" },
                  show: { y: "0%", transition: { duration: 1, ease: E } },
                }}
              >
                {l}
              </motion.span>
            </span>
          ))}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3, ease: E }}
          className="sub mx-auto mb-12 mt-8 max-w-[520px] text-white/80"
        >
          Let&apos;s turn your next idea into something people remember.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.4, ease: E }}
        >
          <MegaPill>Let&apos;s Talk</MegaPill>
        </motion.div>
      </div>
    </section>
  );
}
