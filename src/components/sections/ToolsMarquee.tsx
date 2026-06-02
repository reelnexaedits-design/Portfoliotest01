"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const TOOLS_ROW_1 = [
  "Figma", "Framer", "Adobe XD", "Illustrator", "Photoshop",
  "After Effects", "Principle", "Sketch", "InVision", "Zeplin",
  "Figma", "Framer", "Adobe XD", "Illustrator", "Photoshop",
  "After Effects", "Principle", "Sketch", "InVision", "Zeplin",
];

const TOOLS_ROW_2 = [
  "Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion",
  "GSAP", "Three.js", "Firebase", "Stripe", "Vercel",
  "Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion",
  "GSAP", "Three.js", "Firebase", "Stripe", "Vercel",
];

function MarqueeRow({ items, reverse = false }: { items: string[]; reverse?: boolean }) {
  return (
    <div className={`flex items-center gap-3 ${reverse ? "animate-[marquee_35s_linear_infinite_reverse]" : "animate-[marquee_35s_linear_infinite]"}`}
      style={{ width: "max-content" }}
    >
      {items.map((item, i) => (
        <div
          key={i}
          className="flex items-center gap-2 px-4 py-2 glass rounded-full border border-white/07 shrink-0 hover:border-orange-500/30 transition-all duration-300 group"
        >
          <div className="w-1.5 h-1.5 rounded-full bg-orange-500/50 group-hover:bg-orange-500 transition-colors" />
          <span className="text-white/45 text-[13px] font-medium group-hover:text-white/70 transition-colors whitespace-nowrap">
            {item}
          </span>
        </div>
      ))}
    </div>
  );
}

export function ToolsMarquee() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start end", "end start"] });
  const opacity = useTransform(scrollYProgress, [0, 0.15, 0.85, 1], [0, 1, 1, 0]);

  return (
    <motion.section
      ref={containerRef}
      style={{ opacity }}
      className="py-16 overflow-hidden relative"
    >
      {/* Fade edges */}
      <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-[#080808] to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[#080808] to-transparent z-10 pointer-events-none" />

      {/* Label */}
      <div className="text-center mb-10">
        <p className="text-white/25 text-xs font-semibold tracking-[0.2em] uppercase">Tools & Technologies</p>
      </div>

      <div className="space-y-3">
        <div className="overflow-hidden">
          <MarqueeRow items={TOOLS_ROW_1} />
        </div>
        <div className="overflow-hidden">
          <MarqueeRow items={TOOLS_ROW_2} reverse />
        </div>
      </div>
    </motion.section>
  );
}
