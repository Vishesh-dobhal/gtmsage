"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowUpRight, Globe, MapPin, Bot, Search, Megaphone, MessageCircle, Zap, Star, Compass,
  Eye, Target, ShieldCheck, Languages, Handshake, Layers, Building2, Palette, Quote, Check,
} from "lucide-react";
import { E } from "@/components/services/fx";
import { Btn } from "@/components/pages/Heroes";
import { GUIDE, WHATSAPP_URL } from "@/lib/content";

/* ───────── helpers ───────── */
const view = { once: true, amount: 0.25 };

function Reveal({ children, delay = 0, y = 36, className = "" }) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={view}
      transition={{ duration: 0.9, delay, ease: E }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function Eyebrow({ children, dark = false, center = false }) {
  return (
    <Reveal className={center ? "flex justify-center" : ""}>
      <span className={`tag-pill ${dark ? "!bg-white/10 !text-white !shadow-none ring-1 ring-white/20" : ""}`}>
        <span className="tag-pill__dot" />
        {children}
      </span>
    </Reveal>
  );
}

/** Masked word-by-word rise for section titles. */
function Title({ lines, dark = false, center = false, size = "t-h2", className = "" }) {
  return (
    <motion.h2
      aria-label={lines.join(" ")}
      initial="hidden"
      whileInView="show"
      viewport={view}
      variants={{ hidden: {}, show: { transition: { staggerChildren: 0.09 } } }}
      className={`mt-5 font-heading ${size} ${
        dark ? "text-white" : "text-black"
      } ${center ? "text-center" : ""} ${className}`}
    >
      {lines.map((l, i) => (
        <span key={i} className="block overflow-hidden pb-[0.12em] -mb-[0.12em]" aria-hidden="true">
          <motion.span
            className="block"
            variants={{ hidden: { y: "110%" }, show: { y: "0%", transition: { duration: 1, ease: E } } }}
          >
            {l}
          </motion.span>
        </span>
      ))}
    </motion.h2>
  );
}

const wrap = "mx-auto w-full max-w-[1320px] px-4 md:px-10";

/* ───────── 2. ORIGIN STORY ───────── */
function SearchMock() {
  const results = [
    { n: "Your showroom", r: "4.9", t: "Google Maps · Open now", hot: true },
    { n: "Competitor A", r: "4.1", t: "Google Maps · 2.1 km" },
    { n: "Competitor B", r: "3.8", t: "Sponsored" },
  ];
  return (
    <div className="relative mx-auto w-full max-w-[480px]">
      <motion.span
        aria-hidden="true"
        className="absolute -right-6 -top-6 -z-10 h-24 w-24 rounded-[1.4rem] bg-[#2FE37A]"
        animate={{ rotate: [10, 30, 10], y: [0, -10, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
      <Reveal>
        <div className="rounded-[2rem] bg-white p-6 shadow-[0_30px_80px_rgba(0,0,0,0.12)] ring-1 ring-black/10">
          <div className="flex items-center gap-3 rounded-full bg-black/[0.05] px-4 py-3 font-body text-[16px]">
            <Search size={16} className="text-black/50" />
            <motion.span
              className="overflow-hidden whitespace-nowrap"
              initial={{ width: 0 }}
              whileInView={{ width: "auto" }}
              viewport={view}
              transition={{ duration: 1.6, delay: 0.4, ease: "linear" }}
            >
              best jeweller near me
            </motion.span>
            <motion.span
              className="ml-0.5 h-4 w-px bg-black"
              animate={{ opacity: [1, 0, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
            />
          </div>
          <ul className="mt-4 space-y-2">
            {results.map((x, i) => (
              <motion.li
                key={x.n}
                initial={{ opacity: 0, x: 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={view}
                transition={{ duration: 0.7, delay: 1.2 + i * 0.15, ease: E }}
                className={`flex items-center justify-between rounded-2xl px-4 py-3 font-body ${
                  x.hot ? "bg-[#2FE37A] text-black" : "bg-black/[0.04] text-black/55"
                }`}
              >
                <span>
                  <span className="block text-[16px] font-medium">{x.n}</span>
                  <span className="block text-[12px] uppercase tracking-[0.06em] opacity-70">{x.t}</span>
                </span>
                <span className="flex items-center gap-1 text-[16px] font-medium">
                  <Star size={14} fill="currentColor" /> {x.r}
                </span>
              </motion.li>
            ))}
          </ul>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={view}
            transition={{ duration: 0.8, delay: 1.9, ease: E }}
            className="mt-4 flex items-center gap-3 rounded-2xl bg-black px-4 py-3 font-body text-[14px] text-white"
          >
            <MessageCircle size={18} className="text-[#2FE37A]" />
            <span>“Hi! Can you share today’s gold rate?”</span>
            <span className="ml-auto text-[11px] uppercase tracking-[0.08em] text-[#2FE37A]">Replied in 3s</span>
          </motion.div>
        </div>
      </Reveal>
    </div>
  );
}

export function OriginStory() {
  return (
    <section className="relative overflow-hidden bg-white py-24 md:py-32">
      <div className={`${wrap} grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]`}>
        <div>
          <Eyebrow>Our origin story</Eyebrow>
          <Title lines={["“It started with", "one local search.”"]} />
          <Reveal delay={0.1} className="mt-8">
            <figure className="relative rounded-3xl bg-black p-7 text-white md:p-9">
              <Quote size={34} className="mb-3 text-[#2FE37A]" />
              <blockquote className="font-heading t-lead">
                Across India, the best jewellers, steel and building-material dealers, doctors, builders, and hospitality
                owners are often the ones with the strongest offline word of mouth — yet online, they remain invisible or
                lose buyers to slow follow-ups.
              </blockquote>
            </figure>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="mt-8 max-w-[620px] font-body text-[16px] leading-relaxed text-[#52525b]">
              When a family searches for a trusted showroom, a specialist clinic, a reliable supplier, or a stay in their
              city, they make up their minds in seconds. They check Google Maps ratings, scan websites, ask AI assistants
              like ChatGPT and Gemini for recommendations, and message on WhatsApp or Instagram expecting an immediate
              reply.
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-5 max-w-[620px] font-body text-[16px] leading-relaxed text-[#52525b]">
              We founded <strong className="text-black">GTM Sage (Go-To-Market Sage)</strong> after watching hundreds of
              hardworking Indian business owners struggle with fragmented agencies, confusing software tools, and counter
              friction — where happy customers walked out after billing without leaving a Google review, and warm WhatsApp
              or Instagram inquiries went unanswered for hours. We built GTM Sage to give regional businesses one unified,
              done-for-you Go-To-Market engine.
            </p>
          </Reveal>
        </div>
        <SearchMock />
      </div>
    </section>
  );
}

/* ───────── 3. PHILOSOPHY ───────── */
export function Philosophy() {
  const items = [
    {
      Icon: Zap,
      t: "Technology Should Remove Friction, Not Add Work",
      d: "Busy Indian business owners do not need ten complicated dashboards to manage. We pair smart automation with hands-on execution so your team stays focused on serving customers.",
    },
    {
      Icon: Star,
      t: "Turn Offline Trust Into Online Proof",
      d: "From automated WhatsApp messages sending a direct Google review link the moment billing is completed, to verified local listings, we turn everyday customer satisfaction into compounding 5-star credibility.",
    },
    {
      Icon: Compass,
      t: "Be Found Everywhere Modern Buyers Look",
      d: "Whether a buyer searches on Google Maps, clicks a high-intent ad, asks an AI assistant for the best option in town, or sends a late-night DM, your business shows up with clarity and speed.",
    },
  ];
  return (
    <section className="relative isolate overflow-hidden bg-[#2FE37A] py-24 text-black md:py-32">
      <motion.span
        aria-hidden="true"
        className="absolute -right-24 -top-24 -z-10 h-[420px] w-[420px] rounded-full border-[3px] border-black/15"
        animate={{ rotate: 360 }}
        transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
      />
      <div className={wrap}>
        <Eyebrow>Our core philosophy</Eyebrow>
        <Title lines={["The right visibility & the right message,", "at the exact moment of intent."]} className="max-w-[1000px]" />
        <div className="mt-14 grid gap-4 md:grid-cols-3">
          {items.map(({ Icon, t, d }, i) => (
            <Reveal key={t} delay={i * 0.12}>
              <motion.div
                whileHover={{ y: -8 }}
                transition={{ duration: 0.4, ease: E }}
                className="group relative h-full overflow-hidden rounded-[1.75rem] bg-white p-7 shadow-[0_20px_60px_rgba(0,0,0,0.10)]"
              >
                <span className="absolute right-5 top-4 font-heading text-6xl font-medium text-black/[0.06]">0{i + 1}</span>
                <span className="grid h-12 w-12 place-items-center rounded-full bg-black text-[#2FE37A] transition-transform duration-500 group-hover:rotate-[360deg]">
                  <Icon size={22} strokeWidth={1.8} />
                </span>
                <h3 className="mt-6 font-heading t-h3">{t}</h3>
                <p className="mt-3 font-body text-[16px] leading-relaxed text-[#52525b]">{d}</p>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────── 4. SIX PILLARS ───────── */
const pillars = [
  { Icon: Globe, t: "Website Development", d: "We design and build fast, mobile-first conversion websites tailored for Indian buyers — complete with localized service pages, trust badges, catalog showcases, and instant WhatsApp and call actions." },
  { Icon: MapPin, t: "Google Business Profile (GBP)", d: "We optimize your local map presence, manage review replies, deploy QR review stands, and automate post-billing WhatsApp review links so satisfied customers leave 5-star reviews in one tap without searching or getting confused." },
  { Icon: Bot, t: "SEO & GEO", d: "We engineer technical Search Engine Optimization and Generative Engine Optimization (GEO) so both Google Search and AI engines (ChatGPT, Gemini, Google AI Overviews) cite and recommend your business first." },
  { Icon: Search, t: "SEO Marketing", d: "We run ongoing regional content, local authority building, and festival/seasonal search campaigns that steadily compound organic traffic and high-trust buyer inquiries month after month." },
  { Icon: Megaphone, t: "Lead Generation", d: "We plan, launch, and optimize precision Google Search and Meta (Facebook & Instagram) ad campaigns focused on qualified phone calls, showroom visits, site inspections, and WhatsApp inquiries." },
  { Icon: MessageCircle, t: "Omnichannel Chat Automation", d: "We connect a 24/7 Website Chat Agent with WhatsApp Business, Instagram DMs, and Facebook Messenger — answering FAQs, sharing brochures or price guides, qualifying intent, and routing hot leads straight to your sales team." },
];

export function Pillars() {
  return (
    <section className="relative overflow-hidden bg-white py-24 md:py-32">
      <div className={wrap}>
        <div className="grid items-end gap-6 lg:grid-cols-[1fr_0.7fr]">
          <div>
            <Eyebrow>What we do</Eyebrow>
            <Title lines={["Six unified pillars built for", "Indian regional growth."]} />
          </div>
          <Reveal delay={0.1}>
            <p className="font-body text-[16px] leading-relaxed text-[#52525b]">
              GTM Sage’s end-to-end Go-To-Market architecture — one connected system, from the first search to the closed
              sale.
            </p>
          </Reveal>
        </div>
        <div className="mt-14 grid gap-px overflow-hidden rounded-[2rem] bg-black/10 ring-1 ring-black/10 sm:grid-cols-2 lg:grid-cols-3">
          {pillars.map(({ Icon, t, d }, i) => (
            <motion.article
              key={t}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={view}
              transition={{ duration: 0.8, delay: (i % 3) * 0.1, ease: E }}
              className="group relative bg-white p-7 transition-colors duration-500 hover:bg-black md:p-9"
            >
              <div className="flex items-center justify-between">
                <span className="grid h-12 w-12 place-items-center rounded-full bg-[#2FE37A] text-black transition-transform duration-500 group-hover:scale-110">
                  <Icon size={22} strokeWidth={1.8} />
                </span>
                <span className="font-heading text-[2.2rem] font-medium leading-none text-black/15 transition-colors duration-500 group-hover:text-[#2FE37A]">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <h3 className="mt-8 font-heading transition-colors duration-500 group-hover:text-white t-h3">
                {t}
              </h3>
              <p className="mt-3 font-body text-[16px] leading-relaxed text-[#52525b] transition-colors duration-500 group-hover:text-white/70">
                {d}
              </p>
              <span className="absolute bottom-0 left-0 h-[3px] w-0 bg-[#2FE37A] transition-all duration-700 group-hover:w-full" />
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────── 5. MISSION · VISION · VALUES ───────── */
export function MissionValues() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const glowY = useTransform(scrollYProgress, [0, 1], ["-20%", "40%"]);
  const values = [
    { Icon: ShieldCheck, t: "Trust & Transparency", d: "No vanity metrics or black-box jargon. Every ranking gain, review triggered, lead captured, and conversation automated is visible in plain language." },
    { Icon: Languages, t: "Built for Indian Realities", d: "From WhatsApp-first buyer habits and multilingual audiences to billing-counter workflows and festive demand spikes, our systems are engineered for how India actually buys and sells." },
    { Icon: Handshake, t: "Speed With a Human Touch", d: "Automation handles the busywork in seconds — instant review links, 24/7 FAQ replies, and lead routing — while your team steps in seamlessly to close high-value relationships." },
  ];
  return (
    <section ref={ref} className="relative isolate overflow-hidden bg-black py-24 text-white md:py-32">
      <div className="grid-lines grid-lines-light pointer-events-none absolute inset-0 -z-10 opacity-50 [mask-image:radial-gradient(ellipse_at_50%_20%,black,transparent_75%)]" />
      <motion.div
        aria-hidden="true"
        style={{ y: glowY }}
        className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(47,227,122,0.28),transparent)]"
      />
      <div className={wrap}>
        <Eyebrow dark>Mission, vision & values</Eyebrow>
        <Title dark lines={["Mission, vision & values", "that guide us."]} />
        <div className="mt-14 grid gap-4 lg:grid-cols-2">
          {[
            { Icon: Target, k: "Our Mission", d: "To empower small, medium, and regional businesses across India with enterprise-grade visibility, AI-ready search presence, and instant customer automation — delivered as a transparent, done-for-you growth partnership." },
            { Icon: Eye, k: "Our Vision", d: "To become India’s most trusted Go-To-Market partner for regional category leaders — where every deserving local business is effortless to find, effortless to trust, and effortless to buy from." },
          ].map(({ Icon, k, d }, i) => (
            <Reveal key={k} delay={i * 0.12}>
              <div className="group h-full rounded-[1.75rem] bg-white/[0.05] p-8 ring-1 ring-white/10 transition-colors duration-500 hover:bg-[#2FE37A] hover:text-black md:p-10">
                <span className="grid h-12 w-12 place-items-center rounded-full bg-[#2FE37A] text-black transition-colors duration-500 group-hover:bg-black group-hover:text-[#2FE37A]">
                  <Icon size={22} strokeWidth={1.8} />
                </span>
                <h3 className="mt-6 font-heading t-h3">{k}</h3>
                <p className="mt-3 font-body text-[16px] leading-relaxed text-white/70 transition-colors duration-500 group-hover:text-black/75">{d}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {values.map(({ Icon, t, d }, i) => (
            <Reveal key={t} delay={i * 0.1}>
              <motion.div
                whileHover={{ y: -6 }}
                className="h-full rounded-[1.75rem] bg-white p-7 text-black"
              >
                <p className="font-body text-[12px] uppercase tracking-[0.08em] text-black/45">Value {i + 1}</p>
                <span className="mt-4 grid h-11 w-11 place-items-center rounded-full bg-[#2FE37A]">
                  <Icon size={20} strokeWidth={1.8} />
                </span>
                <h3 className="mt-5 font-heading t-h3">{t}</h3>
                <p className="mt-3 font-body text-[16px] leading-relaxed text-[#52525b]">{d}</p>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────── 6. WHY REGIONAL LEADERS CHOOSE US ───────── */
export const aboutSectors = [
  "Jewellery & retail showrooms",
  "Metals & building-material dealers",
  "Real estate & developers",
  "Clinics & healthcare centers",
  "Hospitality & PGs",
  "Multi-branch SMEs",
];

export const whySectors = [
  "Jewellery & retail showrooms",
  "Metals, steel & building-material dealers",
  "Real estate & developers",
  "Interior designers & home decor",
  "Healthcare & medical",
  "Beauty & wellness",
  "Fitness & sports centers",
  "Restaurants, hotels & travel",
  "Automotive & transport",
  "Agriculture & farming suppliers",
  "Education & coaching institutes",
  "Insurance & finance advisors",
  "Wholesale & distribution",
  "Banquet venues & local contractors",
];

export function WhyChoose({ sectors, intro }) {
  const cards = [
    { Icon: Layers, t: "One Unified Growth Partner", d: "Instead of coordinating separate vendors for your website, Google Maps, SEO, ads, and WhatsApp bots, GTM Sage aligns every channel around one Go-To-Market strategy." },
    { Icon: Building2, t: "Built for High-Trust Sectors", d: intro },
    { Icon: Palette, t: "Optional Studio & Content Support", d: "Beyond core search, leads, and automation, we equip regional brands with clean product visuals, festive creatives, and social calendars that keep every storefront active." },
  ];
  return (
    <section className="relative overflow-hidden bg-white py-24 md:py-32">
      <div className={wrap}>
        <Eyebrow>Why regional leaders choose us</Eyebrow>
        <Title lines={["Why regional leaders", "choose GTM Sage."]} />
        <div className="mt-14 grid gap-4 lg:grid-cols-3">
          {cards.map(({ Icon, t, d }, i) => (
            <Reveal key={t} delay={i * 0.12}>
              <motion.div
                whileHover={{ y: -6 }}
                className="relative h-full overflow-hidden rounded-[1.75rem] p-8 ring-1 ring-black/10 transition-shadow duration-500 hover:shadow-[0_30px_70px_rgba(0,0,0,0.10)]"
              >
                <span className="grid h-12 w-12 place-items-center rounded-full bg-[#2FE37A]">
                  <Icon size={22} strokeWidth={1.8} />
                </span>
                <h3 className="mt-6 font-heading t-h3">{t}</h3>
                <p className="mt-3 font-body text-[16px] leading-relaxed text-[#52525b]">{d}</p>
              </motion.div>
            </Reveal>
          ))}
        </div>
        <motion.ul
          className="mt-10 flex flex-wrap gap-2.5"
          initial="hidden"
          whileInView="show"
          viewport={view}
          variants={{ show: { transition: { staggerChildren: 0.05 } } }}
          aria-label="Sectors we serve"
        >
          {sectors.map((s) => (
            <motion.li
              key={s}
              variants={{ hidden: { opacity: 0, y: 16, scale: 0.95 }, show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.6, ease: E } } }}
              whileHover={{ y: -3 }}
              className="flex cursor-default items-center gap-2 rounded-full bg-black/[0.04] px-4 py-2.5 font-body text-[14px] ring-1 ring-black/10 transition-colors duration-300 hover:bg-[#2FE37A] hover:ring-[#2FE37A]"
            >
              <Check size={14} className="text-black/60" /> {s}
            </motion.li>
          ))}
        </motion.ul>
        <Reveal className="mt-4">
          <p className="font-body text-[14px] text-black/50">Across Tier-1, Tier-2, and Tier-3 India.</p>
        </Reveal>
      </div>
    </section>
  );
}

/* ───────── GUIDANCE ───────── */
const guideTopics = [
  "Not sure where to start online",
  "Customers can’t find you on Google",
  "Enquiries come in, but follow-ups slip",
];

export function Guidance() {
  return (
    <section id="guidance" className="bg-white py-16 md:py-24">
      <div className={wrap}>
        <div className="relative isolate grid gap-10 overflow-hidden rounded-[2rem] bg-black p-7 text-white md:p-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
          <motion.span
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-32 -z-10 h-[440px] w-[440px] rounded-full bg-[radial-gradient(closest-side,rgba(47,227,122,0.35),transparent)]"
            animate={{ scale: [1, 1.15, 1] }}
            transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
          />
          <div>
            <Eyebrow dark>Guidance before you begin</Eyebrow>
            <Title dark lines={["Have questions?", "Get clear guidance."]} />
            <Reveal delay={0.1}>
              <p className="mt-6 max-w-[520px] font-body text-[16px] leading-relaxed text-white/70">
                Want to know more about what would work for your business? Start with a conversation. No jargon, just a
                clear idea of your next step.
              </p>
            </Reveal>
            <ul className="mt-7 space-y-3">
              {guideTopics.map((t, i) => (
                <li key={t}>
                  <Reveal delay={0.15 + i * 0.1} y={18}>
                    <span className="flex items-start gap-3 font-body text-[16px]">
                      <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#2FE37A] text-black">
                        <Check size={14} />
                      </span>
                      {t}
                    </span>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
          <Reveal delay={0.2}>
            <div className="rounded-[1.75rem] bg-white p-7 text-black md:p-8">
              <div className="flex items-center gap-4">
                <span aria-hidden="true" className="grid h-20 w-20 shrink-0 place-items-center rounded-full bg-[#2FE37A] font-heading t-h3">
                  {GUIDE.name.split(" ").map((w) => w[0]).join("")}
                </span>
                <div>
                  <p className="font-body text-[12px] uppercase tracking-[0.08em] text-black/50">Your point of contact</p>
                  <h3 className="mt-1 font-heading t-h3">{GUIDE.name}</h3>
                </div>
              </div>
              <p className="mt-6 font-body text-[16px] leading-relaxed text-[#52525b]">
                Tell us a little about your business and ask anything you’d like to understand better.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 items-center gap-2 rounded-full bg-[#2FE37A] px-6 font-body text-[14px] font-semibold transition-colors duration-300 hover:bg-[#28c96b]"
                >
                  <MessageCircle size={17} /> Ask on WhatsApp
                </a>
                <a
                  href={GUIDE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${GUIDE.name} on LinkedIn`}
                  className="inline-flex h-12 items-center gap-2 rounded-full px-6 font-body text-[14px] font-semibold ring-1 ring-inset ring-black/20 transition-colors duration-300 hover:bg-black hover:text-white"
                >
                  LinkedIn <ArrowUpRight size={16} />
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ───────── CLOSING CTA ───────── */
export function ClosingCTA() {
  return (
    <section className="relative isolate overflow-hidden bg-black px-4 py-24 text-white md:px-10 md:py-36">
      <div className="pointer-events-none absolute inset-0 -z-20" aria-hidden="true">
        <motion.div
          className="absolute inset-0"
          initial={{ scale: 1.15 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 2.5, ease: E }}
        >
          <Image src="/media/team-laptops.jpg" alt="" fill sizes="100vw" quality={80} className="object-cover" />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/65 via-black/50 to-black/80" />
      </div>
      <div className="grid-lines grid-lines-light pointer-events-none absolute inset-0 -z-10 opacity-40 [mask-image:radial-gradient(ellipse_at_50%_30%,black,transparent_70%)]" />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[8%] -z-10 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(47,227,122,0.35),transparent)]"
        animate={{ scale: [1, 1.12, 1], opacity: [0.7, 1, 0.7] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="mx-auto max-w-[1100px] text-center">
        <Eyebrow dark center>Let’s begin</Eyebrow>
        <Title dark center lines={["Ready to make your business", "the first choice in your city?"]} size="t-cta" />
        <Reveal delay={0.2}>
          <p className="mx-auto mt-8 max-w-[640px] font-body text-[18px] leading-relaxed text-white/75">
            Discover how GTM Sage can strengthen your Google Maps ranking, AI search visibility, lead pipeline, and
            WhatsApp customer experience.
          </p>
        </Reveal>
        <Reveal delay={0.3} className="mt-10 flex flex-wrap justify-center gap-3">
          <Btn href="/contact">Get Your Free Visibility Scorecard</Btn>
          <a
            href="/contact"
            className="group inline-flex h-12 items-center gap-2 rounded-full bg-white px-7 font-body text-[14px] font-semibold text-black transition-colors duration-300 hover:bg-white/80"
          >
            Schedule a Strategy Consultation
            <ArrowUpRight size={17} className="transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex h-12 items-center gap-2 rounded-full px-7 font-body text-[14px] font-semibold text-white ring-1 ring-inset ring-white/40 transition-colors duration-300 hover:bg-white/10 hover:ring-white"
          >
            <MessageCircle size={17} /> Chat With Us on WhatsApp
          </a>
        </Reveal>
      </div>
    </section>
  );
}
