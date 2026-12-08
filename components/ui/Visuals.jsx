"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { MousePointer2, ArrowUpRight, Search, Check, LayoutDashboard, FileText, Inbox, ShoppingBag, Star, Settings } from "lucide-react";

/* Dark phone-style frame (the reference's WhatsApp / Instagram device) */
export function Device({ children, className = "" }) {
  return (
    <div
      className={`doodle relative h-[470px] w-[300px] shrink-0 overflow-hidden rounded-[28px] bg-[#000000] ring-1 ring-white/20 shadow-[0_30px_70px_rgba(0,0,0,0.35)] ${className}`}
    >
      {children}
    </div>
  );
}

const E = [0.22, 1, 0.36, 1];
const pop = (d = 0) => ({
  initial: { opacity: 0, scale: 0.85, y: 16 },
  animate: { opacity: 1, scale: 1, y: 0 },
  transition: { delay: d, duration: 0.6, ease: E },
});
const grow = (d = 0) => ({
  initial: { opacity: 0, x: -14 },
  animate: { opacity: 1, x: 0 },
  transition: { delay: d, duration: 0.7, ease: E },
});

/* 1 · Website */
export function SiteVisual() {
  return (
    <Device>
      <div className="flex items-center gap-1.5 px-4 pt-4">
        <span className="h-2 w-2 rounded-full bg-brand-400/70" />
        <span className="h-2 w-2 rounded-full bg-brand-400/40" />
        <motion.span {...grow(0.1)} className="ml-2 flex h-5 flex-1 items-center rounded-full bg-white/10 px-3 text-[0.55rem] text-white/60">
          yourbrand.com
        </motion.span>
      </div>
      <div className="flex items-center justify-between px-5 pt-4 text-[0.6rem] text-white/70">
        <span className="font-semibold text-white">YourBrand</span>
        <span className="flex gap-3">
          <span>Services</span>
          <span>Work</span>
          <span>Contact</span>
        </span>
      </div>
      <div className="space-y-2.5 p-5 pt-4">
        <motion.p {...grow(0.2)} className="text-[1.35rem] font-medium leading-[1.05] tracking-tight text-white">
          Websites that turn visitors into customers.
        </motion.p>
        <motion.p {...grow(0.35)} className="text-[0.62rem] leading-snug text-white/60">
          Fast, beautiful and built to convert — from first scroll to final click.
        </motion.p>
        <motion.div {...pop(0.6)} className="relative h-32 overflow-hidden rounded-2xl bg-brand-800">
          <motion.div
            className="absolute inset-0"
            initial={{ scale: 1.25 }}
            animate={{ scale: 1 }}
            transition={{ duration: 3, ease: E }}
          >
            <Image src="/media/team-laptops.jpg" alt="" fill sizes="300px" className="object-cover" />
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
          <span className="absolute left-3 top-3 rounded-full bg-black/80 px-2.5 py-1 text-[0.55rem] text-white">+128% more enquiries</span>
          <motion.span
            {...pop(1)}
            className="absolute inset-x-0 bottom-3 mx-auto w-fit rounded-full bg-lilac px-5 py-1.5 text-[0.62rem] font-medium text-ink shadow-lg"
          >
            Get a quote
          </motion.span>
        </motion.div>
        <div className="grid grid-cols-3 gap-2">
          {[
            ["98", "Speed score"],
            ["2.1s", "Load time"],
            ["4.9★", "Client rating"],
          ].map(([v, l], i) => (
            <motion.div key={l} {...pop(0.8 + i * 0.1)} className="rounded-xl bg-white/10 px-2 py-2.5 text-center">
              <p className="text-[0.95rem] font-semibold text-lilac">{v}</p>
              <p className="text-[0.5rem] text-white/60">{l}</p>
            </motion.div>
          ))}
        </div>
        <motion.div {...pop(1.1)} className="inline-flex items-center rounded-full bg-lilac px-5 py-2 text-xs font-medium text-ink">
          Get a quote
        </motion.div>
      </div>
      <motion.div
        className="absolute text-white"
        initial={{ x: 40, y: 380, opacity: 0 }}
        animate={{ x: [40, 190, 190], y: [380, 410, 410], opacity: [0, 1, 1] }}
        transition={{ delay: 1.2, duration: 1.4, ease: E }}
      >
        <MousePointer2 size={22} fill="white" />
      </motion.div>
    </Device>
  );
}

/* 1b · Your own admin panel */
export function AdminVisual() {
  const nav = [LayoutDashboard, FileText, Inbox, ShoppingBag, Star, Settings];
  const leads = [
    ["Priya · WhatsApp", "New lead"],
    ["Rahul · Website form", "Call back"],
    ["Anita · Google", "Quote sent"],
  ];
  return (
    <Device>
      <div className="flex h-full">
        <div className="flex w-12 flex-col items-center gap-3 border-r border-white/10 py-5">
          {nav.map((Icon, i) => (
            <motion.span
              key={i}
              {...pop(0.1 + i * 0.07)}
              className={`grid h-7 w-7 place-items-center rounded-lg ${i === 1 ? "bg-lilac text-ink" : "bg-white/12 text-white/70"}`}
            >
              <Icon size={14} />
            </motion.span>
          ))}
        </div>
        <div className="flex-1 space-y-2.5 p-4">
          <motion.div {...grow(0.1)} className="flex items-center justify-between">
            <p className="text-[0.85rem] font-medium text-white">Your admin panel</p>
            <span className="rounded-full bg-lilac px-2 py-0.5 text-[0.5rem] font-medium text-ink">Live</span>
          </motion.div>
          <motion.div {...pop(0.3)} className="rounded-xl bg-white/10 p-3">
            <p className="text-[0.5rem] uppercase tracking-wide text-white/50">Edit · Home headline</p>
            <div className="mt-1.5 flex items-center overflow-hidden text-[0.72rem] text-white">
              <motion.span
                className="overflow-hidden whitespace-nowrap"
                initial={{ width: 0 }}
                animate={{ width: "auto" }}
                transition={{ delay: 0.7, duration: 1.4, ease: "linear" }}
              >
                Festive offer: 20% off this Diwali
              </motion.span>
              <motion.span className="ml-0.5 h-3 w-px bg-lilac" animate={{ opacity: [1, 0, 1] }} transition={{ duration: 1, repeat: Infinity }} />
            </div>
            <motion.div {...pop(2.1)} className="mt-2.5 flex items-center justify-between">
              <span className="flex items-center gap-1 text-[0.5rem] text-white/60">
                <Check size={10} className="text-lilac" /> No code · no waiting
              </span>
              <span className="rounded-full bg-lilac px-3 py-1 text-[0.55rem] font-medium text-ink">Publish</span>
            </motion.div>
          </motion.div>
          <div className="grid grid-cols-3 gap-2">
            {[
              ["24", "New leads"],
              ["12", "Reviews"],
              ["3", "Offers live"],
            ].map(([v, l], i) => (
              <motion.div key={l} {...pop(0.5 + i * 0.1)} className="rounded-xl bg-white/10 px-2 py-2 text-center">
                <p className="text-[0.95rem] font-semibold text-lilac">{v}</p>
                <p className="text-[0.48rem] text-white/60">{l}</p>
              </motion.div>
            ))}
          </div>
          <p className="pt-1 text-[0.5rem] uppercase tracking-wide text-white/50">Unified inbox</p>
          {leads.map(([n, st], i) => (
            <motion.div key={n} {...pop(1.0 + i * 0.12)} className="flex items-center gap-2 rounded-xl bg-white/8 p-2.5 text-[0.6rem] text-white">
              <span className="h-5 w-5 rounded-full bg-brand-500/70" />
              <span className="flex-1">{n}</span>
              <span className={`rounded-full px-2 py-0.5 ${i === 0 ? "bg-lilac text-ink" : "bg-white/20"}`}>{st}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </Device>
  );
}

/* 2 · Web application dashboard */
export function AppVisual() {
  const bars = [38, 62, 48, 80, 58, 92, 70];
  const rows = [
    ["Order #1042", "Shipped", true],
    ["Order #1043", "Packing", false],
    ["Order #1044", "New", false],
  ];
  return (
    <Device>
      <div className="flex h-full">
        <div className="flex w-12 flex-col items-center gap-3 border-r border-white/10 py-5">
          {[0, 1, 2, 3].map((i) => (
            <motion.span key={i} {...pop(0.1 + i * 0.08)} className={`h-7 w-7 rounded-lg ${i === 0 ? "bg-lilac" : "bg-white/12"}`} />
          ))}
        </div>
        <div className="flex-1 space-y-3 p-4">
          <motion.p {...grow(0.1)} className="text-[0.85rem] font-medium text-white">
            Dashboard
          </motion.p>
          <div className="grid grid-cols-2 gap-2.5">
            {[
              ["Revenue", "$48.2k"],
              ["Active users", "1,284"],
            ].map(([l, v], i) => (
              <motion.div key={l} {...pop(0.25 + i * 0.1)} className="rounded-xl bg-white/10 p-3">
                <p className="text-[0.55rem] text-white/60">{l}</p>
                <p className="mt-1 text-[1rem] font-semibold text-lilac">{v}</p>
              </motion.div>
            ))}
          </div>
          <motion.div {...pop(0.45)} className="rounded-xl bg-white/10 p-3">
            <p className="mb-2 text-[0.55rem] text-white/60">Weekly sales</p>
            <div className="flex h-20 items-end gap-1.5">
              {bars.map((h, i) => (
                <motion.span
                  key={i}
                  initial={{ height: 0 }}
                  animate={{ height: `${h}%` }}
                  transition={{ delay: 0.7 + i * 0.07, duration: 0.8, ease: E }}
                  className={`flex-1 rounded-t-md ${i === 5 ? "bg-lilac" : "bg-brand-400/70"}`}
                />
              ))}
            </div>
          </motion.div>
          {rows.map(([n, st, ok], i) => (
            <motion.div key={n} {...pop(1.1 + i * 0.1)} className="flex items-center gap-2 rounded-xl bg-white/8 p-2.5 text-[0.6rem] text-white">
              <span className="h-5 w-5 rounded-full bg-brand-500/70" />
              <span className="flex-1">{n}</span>
              <span className={`rounded-full px-2 py-0.5 ${ok ? "bg-lilac text-ink" : "bg-white/20"}`}>{st}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </Device>
  );
}

/* 3 · Marketing funnel */
export function MarketingVisual() {
  const stages = [
    ["Reach", "24.5k visitors", 100],
    ["Engage", "8.2k leads", 80],
    ["Convert", "1.1k customers", 60],
    ["Retain", "640 repeat", 44],
  ];
  return (
    <Device>
      <div className="space-y-3 p-5 pt-8">
        <motion.p {...pop(0)} className="eyebrow text-lilac">Audience engine</motion.p>
        <motion.p {...pop(0.05)} className="text-[0.65rem] leading-snug text-white/60">
          SEO, performance and content marketing — last 30 days
        </motion.p>
        {stages.map(([name, stat, w], i) => (
          <motion.div
            key={name}
            initial={{ opacity: 0, scaleX: 0.3 }}
            animate={{ opacity: 1, scaleX: 1 }}
            transition={{ delay: 0.2 + i * 0.15, duration: 0.8, ease: E }}
            className="mx-auto flex h-12 items-center justify-between gap-2 overflow-hidden whitespace-nowrap rounded-xl px-3 text-[0.65rem] text-black"
            style={{ width: `${w}%`, background: ["#5CF09A", "#5CF09A", "#22C766", "#2FE37A"][i] }}
          >
            <span className="font-semibold">{name}</span>
            <span className="flex items-center gap-1">
              {stat} <ArrowUpRight size={13} />
            </span>
          </motion.div>
        ))}
        <motion.svg viewBox="0 0 240 70" className="mt-4 w-full" {...pop(1)}>
          <motion.path
            d="M0 60 C30 55 40 40 70 42 S110 20 140 24 S190 8 240 4"
            fill="none"
            stroke="#2FE37A"
            strokeWidth="3"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ delay: 1.1, duration: 1.4, ease: E }}
          />
        </motion.svg>
      </div>
    </Device>
  );
}

/* 4 · Brand / design */
export function BrandVisual() {
  const swatches = ["#2FE37A", "#5CF09A", "#5CF09A", "#22C766", "#1a1a1a"];
  return (
    <Device>
      <div className="p-5 pt-8">
        <p className="mb-2 text-[0.65rem] uppercase tracking-wide text-lilac">Brand identity</p>
        <div className="flex gap-2">
          {swatches.map((c, i) => (
            <motion.span
              key={`${c}-${i}`}
              initial={{ scale: 0, rotate: -40 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: 0.15 + i * 0.1, type: "spring", stiffness: 300, damping: 16 }}
              className="h-11 flex-1 rounded-full ring-1 ring-white/10"
              style={{ background: c }}
            />
          ))}
        </div>
        <motion.div {...pop(0.7)} className="mt-5 flex items-end justify-between rounded-2xl bg-white/8 p-5">
          <div>
            <span className="font-heading text-[4.2rem] leading-[0.8] tracking-tight text-white">Aa</span>
            <p className="mt-2 text-[0.55rem] text-white/60">Heading font</p>
          </div>
          <div className="pb-1 text-right">
            <p className="text-[0.55rem] text-white/60">Body</p>
            <p className="text-[0.75rem] text-white">Inter Tight</p>
          </div>
        </motion.div>
        <div className="mt-4 grid grid-cols-2 gap-3">
          <motion.div {...pop(0.95)} className="grid h-24 place-items-center rounded-2xl bg-lilac">
            <motion.svg
              viewBox="0 0 40 40"
              className="h-12 w-12 text-brand-700"
              animate={{ rotate: [0, 12, 0, -12, 0] }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            >
              <path
                fill="currentColor"
                d="M20 3C10.6 3 3 10.6 3 20s7.6 17 17 17c8.3 0 15.2-5.9 16.7-13.7a1.7 1.7 0 0 0-1.7-2H22.5a1.7 1.7 0 0 0-1.7 1.7v1.2c0 .9.8 1.7 1.7 1.7h6.2C27.3 30 24 32 20 32c-6.6 0-12-5.4-12-12S13.4 8 20 8c3.3 0 6.3 1.4 8.5 3.5.7.7 1.8.7 2.5 0l1.6-1.6c.7-.7.7-1.8 0-2.5A16.9 16.9 0 0 0 20 3Z"
              />
            </motion.svg>
          </motion.div>
          <motion.div {...pop(1.05)} className="relative flex h-24 items-end overflow-hidden rounded-2xl bg-brand-800 p-3">
            <Image src="/media/portrait-studio.jpg" alt="" fill sizes="150px" className="object-cover object-[50%_20%]" />
            <span className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
            <p className="relative text-[0.7rem] font-medium leading-tight text-white">Logo & brand kit</p>
          </motion.div>
        </div>
        <motion.div {...pop(1.2)} className="mt-4 flex items-center gap-2 rounded-full bg-white/10 px-4 py-2.5">
          <span className="h-2 w-2 rounded-full bg-lilac" />
          <span className="flex-1 text-[0.62rem] text-white/70">Brand voice: clear, bold, human</span>
        </motion.div>
      </div>
    </Device>
  );
}

/* 5 · Growth */
export function GrowthVisual() {
  const d = "M10 200 C50 190 70 150 110 155 S160 100 190 105 S240 50 290 25";
  return (
    <Device>
      <div className="p-5 pt-8">
        <motion.div {...pop(0)} className="flex items-center justify-between">
          <span className="eyebrow text-lilac">Growth roadmap</span>
          <span className="flex items-center gap-1 rounded-full bg-lilac px-2.5 py-1 text-[0.7rem] font-medium text-ink">
            <ArrowUpRight size={12} /> Q3 plan
          </span>
        </motion.div>
        <svg viewBox="0 0 300 220" className="mt-3 w-full overflow-visible">
          <defs>
            <linearGradient id="gArea" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#2FE37A" stopOpacity=".35" />
              <stop offset="1" stopColor="#2FE37A" stopOpacity="0" />
            </linearGradient>
          </defs>
          {[50, 100, 150, 200].map((y) => (
            <line key={y} x1="0" x2="300" y1={y} y2={y} stroke="white" strokeOpacity=".08" />
          ))}
          <motion.path d={`${d} L290 220 L10 220 Z`} fill="url(#gArea)" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2, duration: 1 }} />
          <motion.path
            d={d}
            fill="none"
            stroke="#2FE37A"
            strokeWidth="4"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ delay: 0.2, duration: 1.6, ease: E }}
          />
          {[
            [110, 155],
            [190, 105],
            [290, 25],
          ].map(([x, y], i) => (
            <motion.circle
              key={i}
              cx={x}
              cy={y}
              r="7"
              fill="#000000"
              stroke="#2FE37A"
              strokeWidth="3"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.8 + i * 0.35, type: "spring", stiffness: 300, damping: 14 }}
            />
          ))}
        </svg>
        <div className="mt-3 grid grid-cols-3 gap-2.5">
          {[
            ["+42%", "Traffic"],
            ["+31%", "Leads"],
            ["+18%", "Sales"],
          ].map(([v, l], i) => (
            <motion.div key={l} {...pop(1.4 + i * 0.1)} className="rounded-xl bg-white/10 px-2 py-2.5 text-center text-white/85">
              <span className="block text-[0.95rem] font-semibold text-lilac">{v}</span>
              <span className="text-[0.55rem]">{l}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </Device>
  );
}

/* 6 · UI / UX wireframe → components */
export function UXVisual() {
  return (
    <Device>
      <div className="space-y-3 p-5 pt-8">
        <motion.div {...pop(0)} className="eyebrow text-lilac">Wireframe → UI</motion.div>
        <motion.div {...pop(0.15)} className="rounded-2xl border border-dashed border-white/30 p-3">
          <p className="text-[0.62rem] text-white/70">Checkout flow</p>
          <div className="mt-3 grid grid-cols-2 gap-2.5">
            <div className="grid h-20 place-items-center rounded-xl border border-dashed border-white/25 text-[0.55rem] text-white/50">Cart summary</div>
            <div className="grid h-20 place-items-center rounded-xl border border-dashed border-white/25 text-[0.55rem] text-white/50">Payment form</div>
          </div>
        </motion.div>
        <div className="grid grid-cols-2 gap-2.5">
          <motion.div {...pop(0.5)} className="h-24 rounded-2xl bg-brand-500/80 p-3 text-ink">
            <p className="text-[0.7rem] font-medium">Card</p>
            <p className="mt-1 text-[0.55rem] opacity-80">Reusable component</p>
          </motion.div>
          <motion.div {...pop(0.65)} className="h-24 rounded-2xl bg-lilac p-3 text-ink">
            <p className="text-[0.7rem] font-medium">Avatar</p>
            <div className="mt-2 h-6 w-6 rounded-full bg-brand-700" />
          </motion.div>
        </div>
        <motion.div {...pop(0.85)} className="flex gap-2">
          {["Primary", "Ghost"].map((t, i) => (
            <span key={t} className={`flex-1 rounded-full py-2.5 text-center text-xs ${i ? "text-white ring-1 ring-white/40" : "bg-white text-ink"}`}>
              {t}
            </span>
          ))}
        </motion.div>
        <motion.div {...pop(1)} className="flex items-center gap-3 rounded-2xl bg-white/10 p-3">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-brand-600 text-black">
            <Check size={16} />
          </span>
          <div>
            <p className="text-[0.7rem] text-white">Design system ready</p>
            <p className="text-[0.55rem] text-white/50">24 components · 6 tokens</p>
          </div>
        </motion.div>
      </div>
      <motion.div
        className="absolute text-white"
        initial={{ x: 220, y: 320, opacity: 0 }}
        animate={{ x: [220, 60, 120], y: [320, 150, 260], opacity: [0, 1, 1] }}
        transition={{ delay: 0.4, duration: 2.2, ease: E }}
      >
        <MousePointer2 size={22} fill="white" />
      </motion.div>
    </Device>
  );
}

/* 7 · SEO / search */
export function SearchVisual() {
  const rows = [
    ["Your brand — Trusted local experts", true],
    ["Other agency — Our services", false],
    ["Directory — Top 10 in your city", false],
    ["Blog — How to choose a provider", false],
  ];
  return (
    <Device>
      <div className="space-y-3 p-5 pt-8">
        <motion.div {...pop(0)} className="flex items-center gap-2 rounded-full bg-white px-4 py-3 text-xs text-ink">
          <Search size={15} />
          <motion.span
            initial={{ width: 0 }}
            animate={{ width: "auto" }}
            transition={{ delay: 0.4, duration: 1.2, ease: "linear" }}
            className="overflow-hidden whitespace-nowrap"
          >
            best partner for my business
          </motion.span>
        </motion.div>
        {rows.map(([name, hit], i) => (
          <motion.div
            key={name}
            initial={{ opacity: 0, y: hit ? 70 : 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2 + i * 0.12, duration: 0.9, ease: E }}
            className={`flex items-center gap-3 rounded-2xl p-3 ${hit ? "bg-lilac text-ink" : "bg-white/10 text-white/80"}`}
            style={{ order: hit ? -1 : i }}
          >
            <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full text-xs font-medium ${hit ? "bg-brand-700 text-black" : "bg-white/15"}`}>
              {hit ? "#1" : i + 1}
            </span>
            <div className="flex-1">
              <div className="text-[0.7rem] font-medium">{name}</div>
              <div className={`mt-0.5 text-[0.55rem] ${hit ? "text-ink/70" : "text-white/50"}`}>
                {hit ? "★ 4.9 · Open now · Book online" : "www.example.com"}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </Device>
  );
}

/* 8 · Automation flow */
export function FlowVisual() {
  const nodes = ["New lead from website", "AI qualifies the enquiry", "Team gets a WhatsApp alert", "Follow-up email sent"];
  return (
    <Device>
      <div className="relative p-5 pt-8">
        <motion.div {...pop(0)} className="eyebrow mb-5 text-lilac">Automation</motion.div>
        <div className="absolute bottom-10 left-1/2 top-24 w-px -translate-x-1/2 bg-white/20" />
        <motion.span
          className="absolute left-1/2 top-24 h-3 w-3 -translate-x-1/2 rounded-full bg-lilac shadow-[0_0_20px_#2FE37A]"
          animate={{ y: [0, 290], opacity: [0, 1, 1, 0] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        />
        <div className="relative space-y-6">
          {nodes.map((n, i) => (
            <motion.div
              key={n}
              {...pop(0.2 + i * 0.18)}
              className={`mx-auto flex w-[82%] items-center justify-center gap-2 rounded-2xl px-2 py-3 text-center text-[0.72rem] ${
                i === 0 ? "bg-lilac text-ink" : "bg-brand-600 text-black"
              }`}
            >
              {n}
            </motion.div>
          ))}
        </div>
      </div>
    </Device>
  );
}

export const VISUALS = {
  site: SiteVisual,
  admin: AdminVisual,
  app: AppVisual,
  marketing: MarketingVisual,
  brand: BrandVisual,
  growth: GrowthVisual,
  uiux: UXVisual,
  search: SearchVisual,
  flow: FlowVisual,
};
