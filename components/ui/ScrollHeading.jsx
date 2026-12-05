"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

function Word({ word, i, total, progress }) {
  // Each word darkens in sequence as the heading scrolls into the reading zone.
  const start = (i / total) * 0.6;
  const end = start + 0.4;
  const color = useTransform(progress, [start, end], ["#c9c9cf", "#000000"]);
  return (
    <motion.span style={{ color }} className="inline-block whitespace-pre">
      {word}{" "}
    </motion.span>
  );
}

/**
 * Reference behaviour: section headings start washed-out and "develop" to full
 * ink as you scroll, with a small illustration popping in above.
 */
export default function ScrollHeading({
  title,
  sub,
  icon,
  size = "t-xl",
  dark = false,
  className = "",
}) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 92%", "start 38%"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [48, 0]);
  const iconScale = useTransform(scrollYProgress, [0, 0.6], [0.4, 1]);
  const iconRotate = useTransform(scrollYProgress, [0, 1], [-25, 0]);
  const subOpacity = useTransform(scrollYProgress, [0.4, 1], [0, 1]);
  const words = title.split(" ");

  return (
    <div ref={ref} className={`mx-auto flex max-w-[1100px] flex-col items-center px-5 text-center ${className}`}>
      {icon && (
        <motion.div style={{ scale: iconScale, rotate: iconRotate }} className="mb-5 text-black">
          {icon}
        </motion.div>
      )}
      <motion.h2 style={{ y }} className={`h-display ${size} ${dark ? "text-white" : ""}`}>
        {dark ? title : words.map((w, i) => <Word key={i} word={w} i={i} total={words.length} progress={scrollYProgress} />)}
      </motion.h2>
      {sub && (
        <motion.p
          style={{ opacity: subOpacity }}
          className={`sub mx-auto mt-6 max-w-[560px] ${dark ? "text-white/80" : ""}`}
        >
          {sub}
        </motion.p>
      )}
    </div>
  );
}
