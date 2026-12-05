"use client";

import { motion } from "framer-motion";

/** Decorative browser window used in the hero and the experiences section. */
export default function BrowserWindow({ tone = "dark", url = "yourbrand.com", className = "", children }) {
  const dark = tone === "dark";
  return (
    <div
      className={`overflow-hidden rounded-2xl shadow-[0_30px_80px_rgba(0,0,0,0.35)] ring-1 ${
        dark ? "bg-brand-800/80 ring-white/15 backdrop-blur-md" : "bg-white ring-brand-900/10"
      } ${className}`}
    >
      <div className={`flex items-center gap-2 px-4 py-3 ${dark ? "bg-white/5" : "bg-brand-50"}`}>
        <span className="h-2.5 w-2.5 rounded-full bg-brand-400/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-brand-400/50" />
        <span className="h-2.5 w-2.5 rounded-full bg-brand-400/30" />
        <span
          className={`ml-3 flex-1 truncate rounded-full px-3 py-1 text-[0.7rem] ${
            dark ? "bg-white/10 text-white/70" : "bg-white text-black"
          }`}
        >
          {url}
        </span>
      </div>
      <div className="p-4">{children}</div>
    </div>
  );
}

/** A page that "builds itself": bars grow in sequence, image block rises, CTA pulses. */
export function PageSkeleton({ tone = "dark", delay = 0 }) {
  const dark = tone === "dark";
  const bar = dark ? "bg-white/25" : "bg-brand-300";
  const bar2 = dark ? "bg-white/12" : "bg-brand-100";
  const grow = (d, w) => ({
    initial: { scaleX: 0 },
    animate: { scaleX: 1 },
    transition: { delay: delay + d, duration: 0.8, ease: [0.22, 1, 0.36, 1] },
    style: { transformOrigin: "left", width: w },
  });
  return (
    <div className="space-y-3">
      <motion.div {...grow(0.1, "70%")} className={`h-4 rounded-full ${bar}`} />
      <motion.div {...grow(0.2, "52%")} className={`h-4 rounded-full ${bar}`} />
      <motion.div {...grow(0.3, "84%")} className={`h-2.5 rounded-full ${bar2}`} />
      <motion.div {...grow(0.4, "62%")} className={`h-2.5 rounded-full ${bar2}`} />
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ delay: delay + 0.5, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="relative h-28 overflow-hidden rounded-xl bg-gradient-to-br from-brand-400 via-brand-500 to-brand-600"
      >
        <motion.div
          className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-lilac/70"
          animate={{ scale: [1, 1.12, 1] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        />
        <div className="absolute bottom-0 left-0 right-0 h-10 rounded-t-[60%] bg-brand-700/50" />
      </motion.div>
      <div className="grid grid-cols-3 gap-2.5">
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: delay + 0.8 + i * 0.1, duration: 0.6 }}
            className={`h-14 rounded-lg ${dark ? "bg-white/10" : "bg-brand-100"}`}
          />
        ))}
      </div>
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: delay + 1.2, type: "spring", stiffness: 260, damping: 18 }}
        className="inline-block rounded-full bg-lilac px-4 py-1.5 text-[0.7rem] font-medium text-ink"
      >
        Let&apos;s build it
      </motion.div>
    </div>
  );
}
