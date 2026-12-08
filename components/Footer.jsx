"use client";

import { motion } from "framer-motion";
import Logo, { LogoMark } from "./ui/Logo";
import { FOOTER } from "@/lib/content";

/* Minimal inline social glyphs (placeholders — link targets are "#") */
const SOCIAL_ICONS = {
  LinkedIn: (
    <path d="M6.5 9.5v8M6.5 6.5v.01M10.5 17.5v-8m0 3.2c0-1.8 1.2-3.2 3-3.2s2.5 1.2 2.5 3.2v4.8" />
  ),
  Instagram: (
    <>
      <rect x="4" y="4" width="16" height="16" rx="4.5" />
      <circle cx="12" cy="12" r="3.6" />
      <path d="M16.8 7.2v.01" />
    </>
  ),
  X: <path d="M5 5l14 14M19 5L5 19" />,
  YouTube: (
    <>
      <rect x="3" y="6" width="18" height="12" rx="3.5" />
      <path d="M10.5 9.5l4 2.5-4 2.5z" />
    </>
  ),
};

function Col({ title, children }) {
  return (
    <div>
      <h4 className="font-body text-[0.9rem] uppercase text-white/55">{title}</h4>
      <ul className="mt-5 space-y-3">{children}</ul>
    </div>
  );
}

const link =
  "group relative inline-block font-body text-[0.92rem] uppercase leading-tight text-white transition-colors hover:text-lilac";

export default function Footer() {
  return (
    <footer className="bg-brand-950 px-4 pb-10 text-white md:px-10">
      <div className="mx-auto max-w-[1400px] border-t border-white/10 pt-14 md:pt-16">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <Logo markClass="h-10 w-10" className="[&>span:last-child]:text-[2.4rem]" />
            <p className="mt-6 max-w-[430px] font-body text-[0.95rem] leading-snug text-white/70">{FOOTER.blurb}</p>

            <div className="mt-10 grid grid-cols-2 gap-8 sm:max-w-[560px]">
              <Col title="Services">
                {FOOTER.services.map((s) => (
                  <li key={s.label}>
                    <a href={s.href} className={link}>{s.label}</a>
                  </li>
                ))}
              </Col>
              <Col title="Contact">
                {FOOTER.contact.map((c) => (
                  <li key={c.label}>
                    <a href={c.href} className={link}>{c.label}</a>
                  </li>
                ))}
                <li className="flex gap-2 pt-2">
                  {FOOTER.socials.map((s) => (
                    <a
                      key={s}
                      href="#"
                      aria-label={`${s} (placeholder)`}
                      className="grid h-10 w-10 place-items-center rounded-full bg-white/10 text-white transition-all duration-300 hover:-translate-y-1 hover:bg-lilac hover:text-ink"
                    >
                      <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                        {SOCIAL_ICONS[s]}
                      </svg>
                    </a>
                  ))}
                </li>
              </Col>
            </div>
          </div>

          {/* feature tile (the reference's "1M+ creators" video tile) */}
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.012 }}
            transition={{ type: "spring", stiffness: 260, damping: 22 }}
            className="relative isolate flex min-h-[260px] flex-col justify-between overflow-hidden rounded-3xl bg-lilac p-6 text-ink sm:p-8 lg:min-h-[330px]"
          >
            <div className="grid-lines absolute inset-0 -z-10 opacity-70" />
            <motion.div
              className="absolute -right-10 -top-10 -z-10 text-brand-600/25"
              animate={{ rotate: 360 }}
              transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
            >
              <LogoMark className="h-72 w-72" />
            </motion.div>
            <span className="eyebrow">Your move</span>
            <div>
              <p className="h-display text-[clamp(2.6rem,6vw,5rem)]">
                Let&apos;s build
                <br />
                what&apos;s next.
              </p>
              <span className="mt-5 inline-flex items-center gap-2 border-b border-ink/70 pb-px font-body text-[0.95rem]">
                Start a project →
              </span>
            </div>
          </motion.a>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-[0.85rem] text-white/55 sm:flex-row sm:items-center">
          <span>© 2026 GTM Sage. All rights reserved.</span>
          <span className="flex gap-6">
            <a href="/privacy-policy" className="transition-colors hover:text-white">Privacy</a>
            <a href="#" className="transition-colors hover:text-white">Terms</a>
          </span>
        </div>
      </div>
    </footer>
  );
}
