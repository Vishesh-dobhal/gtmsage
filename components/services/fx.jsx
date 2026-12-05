"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export const E = [0.22, 1, 0.36, 1];

/** matchMedia as state (false on the server / first paint). */
export function useMedia(query) {
  const [m, setM] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const f = () => setM(mq.matches);
    f();
    mq.addEventListener("change", f);
    return () => mq.removeEventListener("change", f);
  }, [query]);
  return m;
}

/** Element that leans toward the cursor with a springy pull. */
export function Magnetic({ children, strength = 0.35, className = "" }) {
  const ref = useRef(null);
  const x = useSpring(useMotionValue(0), { stiffness: 180, damping: 14, mass: 0.4 });
  const y = useSpring(useMotionValue(0), { stiffness: 180, damping: 14, mass: 0.4 });
  const move = (e) => {
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * strength);
    y.set((e.clientY - (r.top + r.height / 2)) * strength);
  };
  const leave = () => {
    x.set(0);
    y.set(0);
  };
  return (
    <motion.div
      ref={ref}
      onPointerMove={move}
      onPointerLeave={leave}
      style={{ x, y }}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.div>
  );
}

/**
 * Masked character rise. Each line is its own mask; characters climb out of it
 * with a tiny rotation and a staggered, line-aware delay.
 */
export function SplitLines({ lines, lineClass = "", delay = 0, stagger = 0.022, view = false }) {
  return (
    <>
      {lines.map((line, li) => (
        <span key={li} className={`block overflow-hidden pb-[0.14em] -mb-[0.14em] ${lineClass}`} aria-hidden="true">
          {line.split(" ").map((w, wi, arr) => (
            <span key={wi} className="inline-block whitespace-nowrap">
              {[...w].map((c, ci) => (
                <motion.span
                  key={ci}
                  className="inline-block"
                  initial={{ y: "118%", rotate: 7 }}
                  {...(view
                    ? { whileInView: { y: "0%", rotate: 0 }, viewport: { once: true, amount: 0.8 } }
                    : { animate: { y: "0%", rotate: 0 } })}
                  transition={{ duration: 1, ease: E, delay: delay + (li * 6 + wi * 2 + ci) * stagger }}
                >
                  {c}
                </motion.span>
              ))}
              {wi < arr.length - 1 ? " " : ""}
            </span>
          ))}
        </span>
      ))}
    </>
  );
}
