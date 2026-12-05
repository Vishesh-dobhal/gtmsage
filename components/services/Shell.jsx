"use client";

import { MotionConfig } from "framer-motion";

/** Honours reduced-motion for every animation on the page; page canvas is pure black. */
export default function Shell({ children }) {
  return (
    <MotionConfig reducedMotion="user">
      <div className="bg-white text-black">{children}</div>
    </MotionConfig>
  );
}
