"use client";

import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone, Users, Workflow, Target, Layers, Rocket, TrendingUp, Check, X } from "lucide-react";
import { SplitLines, E } from "@/components/services/fx";
import ContactForm from "@/components/pages/ContactForm";

function Pill({ children }) {
  return (
    <motion.p
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.1, ease: E }}
      className="tag-pill mb-6"
    >
      <span className="tag-pill__dot animate-pulse" />
      {children}
    </motion.p>
  );
}

export function Btn({ href, children, tone = "lime" }) {
  const tones = {
    lime: "bg-[#2FE37A] text-black hover:bg-black hover:text-white",
    black: "bg-black text-white hover:bg-white hover:text-black",
    ghost: "text-black ring-1 ring-inset ring-black/30 hover:bg-black/5 hover:ring-black",
  };
  return (
    <motion.a
      href={href}
      whileTap={{ scale: 0.96 }}
      className={`group inline-flex h-12 items-center gap-2 rounded-full px-7 font-body text-[15px] font-medium transition-colors duration-300 ${tones[tone]}`}
    >
      {children}
      <ArrowUpRight size={17} className="transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
    </motion.a>
  );
}

function AboutCard() {
  const rows = [
    { Icon: MapPin, t: "Discovered on Google", d: "Maps, Search and a verified local presence." },
    { Icon: Users, t: "Chosen by buyers", d: "5-star proof and a website built to convert." },
    { Icon: Workflow, t: "Recommended by AI", d: "ChatGPT, Gemini and AI Overviews cite you first." },
  ];
  const flow = ["Website", "Google", "SEO & GEO", "WhatsApp"];
  return (
    <div className="relative mx-auto w-full max-w-[520px]">
      <motion.span
        aria-hidden="true"
        className="absolute -right-6 -top-8 -z-10 h-28 w-28 rounded-[1.5rem] bg-[#2FE37A]"
        animate={{ rotate: [12, 32, 12], y: [0, -12, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.span
        aria-hidden="true"
        className="absolute -bottom-8 -left-8 -z-10 h-40 w-40 rounded-full border-[3px] border-[#2FE37A]"
        animate={{ rotate: 360 }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
      />
      <motion.div
        initial={{ opacity: 0, y: 40, rotate: -2 }}
        animate={{ opacity: 1, y: 0, rotate: 0 }}
        transition={{ duration: 1, delay: 0.5, ease: E }}
        className="rounded-[2rem] bg-white p-6 shadow-[0_30px_80px_rgba(0,0,0,0.12)] ring-1 ring-black/10 md:p-7"
      >
        <div className="flex items-center justify-between">
          <span className="tag-pill"><span className="tag-pill__dot" />Our promise</span>
          <span className="font-body text-[12px] uppercase tracking-[0.08em] text-black/40">GTM Sage</span>
        </div>
        <ul className="mt-5 divide-y divide-black/10">
          {rows.map(({ Icon, t, d }, i) => (
            <motion.li
              key={t}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.9 + i * 0.12, ease: E }}
              className="flex items-start gap-4 py-4"
            >
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#2FE37A] text-black">
                <Icon size={20} strokeWidth={1.8} />
              </span>
              <span>
                <span className="block font-heading text-[1.05rem] font-medium leading-tight">{t}</span>
                <span className="mt-1 block font-body text-[0.9rem] leading-snug text-[#52525b]">{d}</span>
              </span>
            </motion.li>
          ))}
        </ul>
        <div className="mt-2 flex flex-wrap items-center gap-2 rounded-2xl bg-black px-4 py-3 font-body text-[12px] uppercase tracking-[0.08em] text-white">
          {flow.map((f) => (
            <span key={f} className="flex items-center gap-2">
              {f}
              <span className="text-[#2FE37A]">→</span>
            </span>
          ))}
          <span className="flex items-center gap-1.5 rounded-full bg-[#2FE37A] px-3 py-1 text-black">
            <Target size={13} /> Leads
          </span>
        </div>
      </motion.div>
    </div>
  );
}

/* ───────── 1. ABOUT — dark, cursor spotlight, scrolling marquee ───────── */
export function AboutHero() {
  const x = useMotionValue(0.5);
  const y = useMotionValue(0.4);
  const sx = useSpring(x, { stiffness: 70, damping: 20 });
  const sy = useSpring(y, { stiffness: 70, damping: 20 });
  const spot = useMotionTemplate`radial-gradient(420px circle at ${useTransform(sx, (v) => v * 100)}% ${useTransform(sy, (v) => v * 100)}%, rgba(47,227,122,0.35), transparent 70%)`;
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - r.left) / r.width);
    y.set((e.clientY - r.top) / r.height);
  };
  const words = ["Google Maps", "ChatGPT", "Gemini", "WhatsApp", "Instagram", "AI Overviews", "Local SEO"];
  return (
    <section
      onPointerMove={onMove}
      className="relative isolate flex min-h-[100svh] flex-col justify-between overflow-hidden bg-white pt-32 text-black"
    >
      <motion.div className="pointer-events-none absolute inset-0 -z-10" style={{ background: spot }} />
      <div
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.10]"
        style={{ backgroundImage: "radial-gradient(#000 1px, transparent 1px)", backgroundSize: "28px 28px" }}
      />
      <div className="mx-auto grid w-full max-w-[1320px] flex-1 items-center gap-12 px-4 md:px-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
       <div>
        <Pill>About GTM Sage (Go-To-Market Sage)</Pill>
        <h1
          className="font-heading text-[clamp(1.55rem,6.4vw,2.2rem)] md:text-[clamp(1.9rem,3.7vw,3.3rem)] font-medium leading-[1.06] tracking-[-0.03em]"
          aria-label="Helping India's most trusted regional businesses get discovered, chosen, and recommended — automatically."
        >
          <SplitLines lines={["Helping India’s most trusted", "regional businesses get", "discovered, chosen, and", "recommended — automatically."]} delay={0.2} stagger={0.012} />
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
          transition={{ duration: 0.9, delay: 1, ease: E }}
          className="mt-8 max-w-[600px] font-body text-[1rem] leading-relaxed text-[#52525b]"
        >
          Great local businesses are built on decades of reputation, craftsmanship, and personal relationships. Yet online,
          noisy competitors often win simply because they show up first on Google, reply faster on WhatsApp, or get
          recommended by AI. GTM Sage bridges that gap with done-for-you visibility, lead generation, and customer
          automation built specifically for Indian SMEs and regional leaders.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.15, ease: E }}
          className="mt-8 flex flex-wrap gap-3 pb-12"
        >
          <Btn href="/contact">Get Free Local &amp; AI Visibility Audit</Btn>
          <Btn href="/contact" tone="ghost">Talk to Our Growth Team</Btn>
        </motion.div>
       </div>
       <div className="hidden pb-12 lg:block">
        <AboutCard />
       </div>
      </div>
      <div className="overflow-hidden border-t border-black/10 py-5" aria-hidden="true">
        <motion.div
          className="flex w-max gap-12 whitespace-nowrap font-heading text-2xl uppercase text-black/35"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
        >
          {[...words, ...words, ...words, ...words].map((w, i) => (
            <span key={i} className="flex items-center gap-12">
              {w}
              <span className="h-2 w-2 rotate-45 bg-[#2FE37A]" />
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function WhyCard() {
  const reasons = [
    { Icon: Layers, t: "One unified growth partner", d: "Website, Maps, SEO, ads and chat on one strategy." },
    { Icon: MapPin, t: "Built for Indian realities", d: "WhatsApp-first, multilingual, festive-season ready." },
    { Icon: TrendingUp, t: "Plain-language reporting", d: "No vanity metrics, no black-box jargon." },
    { Icon: Rocket, t: "Speed with a human touch", d: "Automation in seconds, your team closes the deal." },
  ];
  return (
    <div className="relative mx-auto w-full max-w-[520px]">
      <motion.div
        initial={{ opacity: 0, y: 40, rotate: 2 }}
        animate={{ opacity: 1, y: 0, rotate: 0 }}
        transition={{ duration: 1, delay: 0.5, ease: E }}
        className="rounded-[2rem] bg-white p-6 shadow-[0_30px_80px_rgba(0,0,0,0.12)] ring-1 ring-black/10 md:p-7"
      >
        <div className="flex items-center justify-between">
          <span className="tag-pill"><span className="tag-pill__dot" />Why regional leaders choose us</span>
        </div>
        <ul className="mt-5 divide-y divide-black/10">
          {reasons.map(({ Icon, t, d }, i) => (
            <motion.li
              key={t}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.9 + i * 0.12, ease: E }}
              className="flex items-start gap-4 py-3.5"
            >
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#2FE37A] text-black">
                <Icon size={20} strokeWidth={1.8} />
              </span>
              <span>
                <span className="block font-heading text-[1.05rem] font-medium leading-tight">{t}</span>
                <span className="mt-1 block font-body text-[0.9rem] leading-snug text-[#52525b]">{d}</span>
              </span>
            </motion.li>
          ))}
        </ul>
        <div className="mt-2 grid grid-cols-2 gap-2 font-body text-[12px] uppercase tracking-[0.08em]">
          <div className="flex items-center gap-2 rounded-2xl bg-black/[0.05] px-4 py-3 text-black/55">
            <X size={14} /> Scattered agencies
          </div>
          <div className="flex items-center gap-2 rounded-2xl bg-black px-4 py-3 text-white">
            <Check size={14} className="text-[#2FE37A]" /> One GTM Sage team
          </div>
        </div>
      </motion.div>
    </div>
  );
}

/* ───────── 2. WHY — full lime, giant stats, floating shapes ───────── */
export function WhyHero() {
  const stats = [
    { v: "6", l: "Unified growth pillars" },
    { v: "24/7", l: "Chat & lead capture" },
    { v: "14+", l: "Regional sectors served" },
  ];
  return (
    <section className="relative isolate flex min-h-[100svh] flex-col justify-between overflow-hidden bg-white pt-32 text-black">
      <motion.span
        aria-hidden="true"
        className="absolute -right-20 top-24 -z-10 h-[200px] w-[200px] rounded-full border-[3px] border-[#2FE37A] sm:h-[300px] sm:w-[300px] md:-right-24 md:h-[420px] md:w-[420px]"
        animate={{ rotate: 360, scale: [1, 1.08, 1] }}
        transition={{ rotate: { duration: 40, repeat: Infinity, ease: "linear" }, scale: { duration: 8, repeat: Infinity } }}
      />
      <motion.span
        aria-hidden="true"
        className="absolute -right-10 top-44 -z-10 h-[110px] w-[110px] rounded-[1.25rem] bg-[#2FE37A] sm:h-[170px] sm:w-[170px] md:-right-4 md:top-48 md:h-[260px] md:w-[260px] md:rounded-[2rem] lg:hidden"
        animate={{ rotate: [45, 135, 45], y: [0, -24, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.span
        aria-hidden="true"
        className="absolute -left-20 bottom-10 -z-10 h-[300px] w-[300px] rounded-full bg-[radial-gradient(closest-side,rgba(47,227,122,0.45),transparent)]"
        animate={{ x: [0, 60, 0], y: [0, -40, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="mx-auto grid w-full max-w-[1320px] flex-1 items-center gap-12 px-4 md:px-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
       <div>
        <Pill>Why GTM Sage · Your Go-To-Market Guru</Pill>
        <h1
          className="max-w-[900px] font-heading text-[clamp(1.3rem,5.6vw,1.9rem)] md:text-[clamp(1.7rem,3vw,2.7rem)] font-medium leading-[1.08] tracking-[-0.03em]"
          aria-label="Building conversion-ready, SEO & GEO-engineered websites that help India's most trusted regional businesses get discovered, chosen, and recommended — automatically."
        >
          <SplitLines lines={["Building conversion-ready,", "SEO & GEO-engineered websites", "that help India’s most trusted", "regional businesses get", "discovered, chosen, and", "recommended — automatically."]} delay={0.2} stagger={0.01} />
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
          transition={{ duration: 0.9, delay: 0.9, ease: E }}
          className="mt-6 max-w-[600px] font-body text-[1rem] leading-relaxed text-[#52525b]"
        >
          Great local businesses are built on decades of reputation, craftsmanship, and personal relationships. Yet online,
          noisy competitors often win simply because they show up first on Google, reply faster on WhatsApp, or get
          recommended by AI. GTM Sage bridges that gap with done-for-you visibility, lead generation, and customer
          automation built specifically for Indian SMEs and regional leaders.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.05, ease: E }}
          className="mt-8 flex flex-wrap gap-3"
        >
          <Btn href="/contact">Get Free Local &amp; AI Visibility Audit</Btn>
          <Btn href="/contact" tone="ghost">Talk to Our Growth Team</Btn>
        </motion.div>
       </div>
       <div className="hidden lg:block">
        <WhyCard />
       </div>
      </div>
      <div className="mx-auto mt-12 grid w-full max-w-[1320px] grid-cols-3 gap-px border-t border-black/20 px-4 md:px-10">
        {stats.map((s, i) => (
          <motion.div
            key={s.l}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.1 + i * 0.12, ease: E }}
            className="py-6 pr-4"
          >
            <p className="font-heading text-[clamp(2rem,5vw,4.5rem)] font-medium leading-none tracking-[-0.04em]">{s.v}</p>
            <p className="mt-2 font-body text-[12px] uppercase tracking-[0.08em] text-[#52525b]">{s.l}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

/* ───────── 3. CONTACT — white, concentric pulsing rings, contact cards ───────── */
export function ContactHero() {
  const cards = [
    { Icon: Mail, t: "Email", v: "hello@gtmsage.com", href: "mailto:hello@gtmsage.com" },
    { Icon: MessageCircle, t: "WhatsApp", v: "Chat with us", href: "https://wa.me/910000000000" },
    { Icon: Phone, t: "Call", v: "Book a discovery call", href: "mailto:hello@gtmsage.com?subject=Discovery%20call" },
  ];
  return (
    <section className="relative isolate flex min-h-[100svh] flex-col items-center justify-center overflow-hidden bg-white px-4 pb-16 pt-32 text-center text-black">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        {[0, 1, 2, 3].map((i) => (
          <motion.span
            key={i}
            className="absolute left-1/2 top-[42%] rounded-full border border-[#2FE37A]"
            style={{ width: 260 + i * 220, height: 260 + i * 220, x: "-50%", y: "-50%" }}
            animate={{ opacity: [0.9 - i * 0.18, 0.15, 0.9 - i * 0.18], scale: [1, 1.06, 1] }}
            transition={{ duration: 6, delay: i * 0.8, repeat: Infinity, ease: "easeInOut" }}
          />
        ))}
        <motion.span
          className="absolute left-1/2 top-[42%] h-[220px] w-[220px] rounded-full bg-[radial-gradient(closest-side,rgba(47,227,122,0.45),transparent)]"
          style={{ x: "-50%", y: "-50%" }}
          animate={{ scale: [1, 1.3, 1] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>
      <Pill>Contact</Pill>
      <h1
        className="max-w-[900px] font-heading text-[clamp(2.1rem,4.6vw,3.9rem)] font-medium leading-[1.04] tracking-[-0.03em]"
        aria-label="Let's grow your business together."
      >
        <SplitLines lines={["Let’s grow your", "business together."]} delay={0.2} stagger={0.02} />
      </h1>
        <motion.span
          aria-hidden="true"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1.1, delay: 1.0, ease: E }}
          className="mx-auto mt-4 block h-[3px] w-24 origin-left rounded-full bg-[#2FE37A]"
        />
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.9, ease: E }}
        className="mt-6 max-w-[460px] font-body text-[1.02rem] leading-relaxed text-[#52525b]"
      >
        Tell us about your business and we’ll reply within one working day with a clear plan.
      </motion.p>
      <div className="mt-10 grid w-full max-w-[820px] gap-3 sm:grid-cols-3">
        {cards.map(({ Icon, t, v, href }, i) => (
          <motion.a
            key={t}
            href={href}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.05 + i * 0.1, ease: E }}
            whileHover={{ y: -4 }}
            className="group rounded-2xl bg-white/80 p-5 text-left ring-1 ring-black/10 backdrop-blur transition-colors hover:bg-[#2FE37A]"
          >
            <span className="grid h-10 w-10 place-items-center rounded-full bg-[#2FE37A] text-black transition-colors group-hover:bg-black group-hover:text-[#2FE37A]">
              <Icon size={18} />
            </span>
            <p className="mt-4 font-body text-[12px] uppercase tracking-[0.08em] text-[#52525b] group-hover:text-black">{t}</p>
            <p className="mt-1 font-body text-[0.95rem] font-medium">{v}</p>
          </motion.a>
        ))}
      </div>
      <ContactForm />
    </section>
  );
}
