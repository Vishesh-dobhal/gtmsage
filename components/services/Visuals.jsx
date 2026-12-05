"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  Bell,
  Check,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Search,
  Send,
  Sparkles,
  Star,
  TrendingUp,
} from "lucide-react";
import { E } from "./fx";

/** Existing project photographs — one consistent black / lime treatment. */
export const PHOTOS = {
  team: "/media/team-laptops.jpg",
  desk: "/media/strategy-session.jpg",
  portrait: "/media/portrait-studio.jpg",
};

export function Photo({ src, pos = "object-center", className = "", sizes = "(min-width:1024px) 45vw, 90vw", priority = false }) {
  return (
    <div className={`relative overflow-hidden bg-[#e5e5e5] ${className}`}>
      <Image
        src={src}
        alt=""
        fill
        sizes={sizes}
        quality={80}
        priority={priority}
        className={`object-cover ${pos} grayscale contrast-[1.1] brightness-[0.85]`}
      />
      <span className="absolute inset-0 bg-[#2FE37A] opacity-30 mix-blend-multiply" />
      <span className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/0 to-black/10" />
    </div>
  );
}

const glass =
  "rounded-2xl bg-white/90 text-black ring-1 ring-black/10 backdrop-blur-md shadow-[0_24px_60px_rgba(0,0,0,0.18)]";

/** Pops in when its pillar becomes active, then drifts. */
function Float({ children, className, active, delay = 0, amp = 7 }) {
  return (
    <motion.div
      className={`absolute ${className}`}
      initial={false}
      animate={{ opacity: active ? 1 : 0, y: active ? 0 : 36, scale: active ? 1 : 0.94 }}
      transition={{ duration: 0.8, ease: E, delay: active ? 0.45 + delay : 0 }}
    >
      <motion.div
        animate={active ? { y: [0, -amp, 0] } : { y: 0 }}
        transition={{ duration: 6 + delay * 3, repeat: Infinity, ease: "easeInOut" }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

function Chip({ icon: Icon, children }) {
  return (
    <div className={`${glass} flex items-center gap-2 px-3.5 py-2.5`}>
      <span className="grid h-7 w-7 place-items-center rounded-full bg-[#2FE37A] text-black">
        <Icon size={14} strokeWidth={2.2} />
      </span>
      <span className="font-body text-[12px] font-medium">{children}</span>
    </div>
  );
}

/* ── mockups ──────────────────────────────────────────────────── */
function MapCard() {
  return (
    <div className={`${glass} w-[220px] overflow-hidden sm:w-[250px]`}>
      <div
        className="relative h-20 bg-[#f4f4f5]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(47,227,122,0.12) 1px,transparent 1px),linear-gradient(90deg,rgba(47,227,122,0.12) 1px,transparent 1px)",
          backgroundSize: "22px 22px",
        }}
      >
        <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
          <span className="absolute inset-0 -m-3 animate-ping rounded-full bg-[#2FE37A]/40" />
          <MapPin className="relative text-[#2FE37A]" size={26} fill="#2FE37A" stroke="#000" />
        </span>
      </div>
      <div className="p-3.5">
        <p className="font-body text-[13px] font-medium">Your Business</p>
        <div className="mt-1 flex gap-0.5 text-[#2FE37A]">
          {[0, 1, 2, 3, 4].map((i) => (
            <Star key={i} size={12} fill="currentColor" />
          ))}
        </div>
        <p className="mt-1 font-body text-[11px] text-[#52525b]">Open now · Top rated nearby</p>
        <div className="mt-3 flex gap-2">
          <span className="flex items-center gap-1.5 rounded-full bg-[#2FE37A] px-3 py-1.5 font-body text-[11px] font-medium text-black">
            <Phone size={11} /> Call
          </span>
          <span className="flex items-center gap-1.5 rounded-full bg-black/[0.06] px-3 py-1.5 font-body text-[11px]">
            <Navigation size={11} /> Directions
          </span>
        </div>
      </div>
    </div>
  );
}

function BrowserMock() {
  return (
    <div className={`${glass} w-[270px] overflow-hidden sm:w-[320px]`}>
      <div className="flex items-center gap-1.5 border-b border-black/10 px-3 py-2">
        {[0, 1, 2].map((i) => (
          <span key={i} className="h-2 w-2 rounded-full bg-black/20" />
        ))}
        <span className="ml-2 h-4 flex-1 rounded-full bg-black/[0.06]" />
      </div>
      <div className="p-4">
        <span className="block h-3 w-3/4 rounded bg-black/80" />
        <span className="mt-2 block h-3 w-1/2 rounded bg-black/80" />
        <span className="mt-3 block h-2 w-full rounded bg-black/10" />
        <span className="mt-1.5 block h-2 w-5/6 rounded bg-black/10" />
        <div className="mt-4 flex gap-2">
          <span className="rounded-full bg-[#2FE37A] px-4 py-1.5 font-body text-[11px] font-medium text-black">Book now</span>
          <span className="rounded-full bg-black/[0.06] px-4 py-1.5 font-body text-[11px]">Call us</span>
        </div>
        <div className="mt-4 grid grid-cols-3 gap-2">
          {[0, 1, 2].map((i) => (
            <span key={i} className="h-10 rounded-lg bg-black/[0.06]" />
          ))}
        </div>
      </div>
    </div>
  );
}

function AIAnswer() {
  return (
    <div className={`${glass} w-[250px] p-3.5 sm:w-[290px]`}>
      <div className="flex items-center gap-2 rounded-full bg-black/[0.06] px-3 py-2 font-body text-[11px] text-[#52525b]">
        <Search size={12} /> Best provider near me?
      </div>
      <div className="mt-3 flex items-start gap-2">
        <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#2FE37A] text-black">
          <Sparkles size={12} />
        </span>
        <p className="font-body text-[12px] leading-snug">
          <span className="text-[#2FE37A]">Your Business</span> is a trusted local choice — highly rated, fast to respond and easy to book.
        </p>
      </div>
      <div className="mt-3 flex flex-wrap gap-1.5">
        {["Gemini", "ChatGPT", "Perplexity"].map((s) => (
          <span key={s} className="rounded-full bg-black/[0.06] px-2.5 py-1 font-body text-[10px] text-[#52525b]">
            {s}
          </span>
        ))}
      </div>
    </div>
  );
}

function TrafficMock({ active }) {
  return (
    <div className={`${glass} w-[250px] p-3.5 sm:w-[290px]`}>
      <div className="flex items-center justify-between font-body text-[11px]">
        <span className="text-[#52525b]">Organic inquiries</span>
        <span className="flex items-center gap-1 text-[#2FE37A]">
          <TrendingUp size={12} /> Growing
        </span>
      </div>
      <svg viewBox="0 0 200 80" className="mt-2 h-20 w-full overflow-visible">
        <defs>
          <linearGradient id="trafficFill" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#2FE37A" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#2FE37A" stopOpacity="0" />
          </linearGradient>
        </defs>
        <motion.path
          d="M0 70 C30 66 50 52 80 46 S130 34 160 18 S190 8 200 4 L200 80 L0 80 Z"
          fill="url(#trafficFill)"
          initial={false}
          animate={{ opacity: active ? 1 : 0 }}
          transition={{ duration: 1, delay: active ? 1 : 0 }}
        />
        <motion.path
          d="M0 70 C30 66 50 52 80 46 S130 34 160 18 S190 8 200 4"
          fill="none"
          stroke="#2FE37A"
          strokeWidth="2.5"
          strokeLinecap="round"
          initial={false}
          animate={{ pathLength: active ? 1 : 0 }}
          transition={{ duration: 1.4, ease: E, delay: active ? 0.6 : 0 }}
        />
      </svg>
      <div className="mt-2 flex items-end gap-1.5">
        {[28, 38, 34, 50, 46, 64, 78].map((h, i) => (
          <motion.span
            key={i}
            className="flex-1 rounded-sm bg-black/15 first:bg-black/10 last:bg-[#2FE37A]"
            initial={false}
            animate={{ height: active ? h * 0.4 : 2 }}
            transition={{ duration: 0.8, ease: E, delay: active ? 0.7 + i * 0.06 : 0 }}
          />
        ))}
      </div>
    </div>
  );
}

function AdMock() {
  return (
    <div className={`${glass} w-[230px] overflow-hidden sm:w-[260px]`}>
      <div className="flex items-center gap-2 px-3 pt-3">
        <span className="h-7 w-7 rounded-full bg-[#2FE37A]" />
        <div className="leading-tight">
          <p className="font-body text-[12px] font-medium">Your Business</p>
          <p className="font-body text-[10px] text-[#52525b]">Sponsored · Near you</p>
        </div>
      </div>
      <Photo src={PHOTOS.team} pos="object-[30%_40%]" className="mx-3 mt-3 h-24 rounded-xl" sizes="260px" />
      <div className="flex items-center justify-between p-3">
        <span className="font-body text-[11px] text-[#52525b]">Chat with us instantly</span>
        <span className="flex items-center gap-1 rounded-full bg-[#2FE37A] px-3 py-1.5 font-body text-[11px] font-medium text-black">
          <MessageCircle size={11} /> WhatsApp
        </span>
      </div>
    </div>
  );
}

function ChatMock() {
  return (
    <div className={`${glass} w-[240px] space-y-2 p-3.5 sm:w-[270px]`}>
      <p className="max-w-[80%] rounded-2xl rounded-bl-md bg-black/[0.06] px-3 py-2 font-body text-[11.5px]">Hi! Are you open today?</p>
      <p className="ml-auto max-w-[85%] rounded-2xl rounded-br-md bg-[#2FE37A] px-3 py-2 font-body text-[11.5px] text-black">
        Yes, until evening. Want to book a visit?
      </p>
      <div className="flex items-center gap-2 rounded-full bg-black/[0.06] py-1.5 pl-3 pr-1.5">
        <span className="flex-1 font-body text-[11px] text-[#52525b]">Type a message…</span>
        <span className="grid h-6 w-6 place-items-center rounded-full bg-[#2FE37A] text-black">
          <Send size={11} />
        </span>
      </div>
    </div>
  );
}

/* ── one composition per pillar ───────────────────────────────── */
export default function PillarVisual({ id, active }) {
  const cfg = {
    "google-business-profile": {
      photo: [PHOTOS.team, "object-[72%_30%]"],
      main: <MapCard />,
      mainPos: "bottom-[7%] left-[6%]",
      chip: [MapPin, "Top of the map pack"],
      chipPos: "right-[6%] top-[8%]",
    },
    "website-development": {
      photo: [PHOTOS.desk, "object-[22%_40%]"],
      main: <BrowserMock />,
      mainPos: "bottom-[7%] left-[6%]",
      chip: [Phone, "Click-to-call ready"],
      chipPos: "right-[6%] top-[8%]",
    },
    "seo-geo": {
      photo: [PHOTOS.desk, "object-[92%_50%]"],
      main: <AIAnswer />,
      mainPos: "bottom-[7%] left-[6%]",
      chip: [Sparkles, "Cited by AI answers"],
      chipPos: "right-[6%] top-[8%]",
    },
    "seo-marketing": {
      photo: [PHOTOS.desk, "object-[8%_50%]"],
      main: <TrafficMock active={active} />,
      mainPos: "bottom-[7%] right-[6%]",
      chip: [TrendingUp, "Compounding traffic"],
      chipPos: "left-[6%] top-[8%]",
    },
    "lead-generation": {
      photo: [PHOTOS.team, "object-[14%_40%]"],
      main: <AdMock />,
      mainPos: "bottom-[7%] right-[6%]",
      chip: [Bell, "New lead just arrived"],
      chipPos: "left-[6%] top-[8%]",
    },
    "chat-automation": {
      photo: [PHOTOS.portrait, "object-[50%_22%]"],
      main: <ChatMock />,
      mainPos: "bottom-[7%] left-[6%]",
      chip: [Check, "Replied in seconds"],
      chipPos: "right-[6%] top-[8%]",
    },
  }[id];

  return (
    <div className="absolute inset-0">
      <motion.div
        className="absolute inset-0"
        initial={false}
        animate={{ scale: active ? 1 : 1.18 }}
        transition={{ duration: 1.6, ease: E }}
      >
        <Photo src={cfg.photo[0]} pos={cfg.photo[1]} className="h-full w-full" />
      </motion.div>
      <Float active={active} className={cfg.mainPos}>
        {cfg.main}
      </Float>
      <Float active={active} className={cfg.chipPos} delay={0.25} amp={10}>
        <Chip icon={cfg.chip[0]}>{cfg.chip[1]}</Chip>
      </Float>
    </div>
  );
}
