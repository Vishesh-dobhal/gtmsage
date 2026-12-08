"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const VARIANTS = {
  dark: "bg-[#000000] text-white hover:bg-brand-600 hover:text-black",
  lilac: "bg-lilac text-ink hover:bg-white",
  white: "bg-white text-ink hover:bg-lilac",
  brand: "bg-brand-600 text-black hover:bg-brand-700",
  outline:
    "bg-transparent text-current ring-1 ring-inset ring-current/40 hover:ring-current hover:bg-white/10",
  outlineDark:
    "bg-transparent text-ink ring-1 ring-inset ring-ink/35 hover:ring-ink hover:bg-ink/5",
};

const SIZES = {
  sm: "h-11 px-6 text-[14px]",
  nav: "h-12 px-8 text-[14px]",
  md: "h-[3.6rem] px-8 text-[14px]",
  lg: "h-[4.2rem] px-10 text-[16px]",
  block: "!flex mx-auto h-12 w-full max-w-[260px] text-[14px]",
};

/**
 * Pill button. Micro-interactions: label rolls up on hover, arrow slides in,
 * gentle press-scale. Renders an <a> so it works with in-page anchors.
 */
export default function Button({
  href = "#contact",
  variant = "dark",
  size = "md",
  arrow = false,
  className = "",
  children,
  ...rest
}) {
  return (
    <motion.a
      href={href}
      whileTap={{ scale: 0.97 }}
      className={`group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full font-body font-semibold transition-colors duration-300 ${VARIANTS[variant]} ${SIZES[size]} ${className}`}
      {...rest}
    >
      <span className="relative block h-[1.25em] overflow-hidden leading-[1.25]">
        <span className="block transition-transform duration-500 ease-[var(--ease-out)] group-hover:-translate-y-full">
          {children}
        </span>
        <span
          aria-hidden="true"
          className="absolute left-0 top-full block transition-transform duration-500 ease-[var(--ease-out)] group-hover:-translate-y-full"
        >
          {children}
        </span>
      </span>
      {arrow && (
        <ArrowRight
          size={18}
          className="-ml-1 w-0 opacity-0 transition-all duration-300 group-hover:ml-0 group-hover:w-[18px] group-hover:opacity-100"
        />
      )}
    </motion.a>
  );
}
