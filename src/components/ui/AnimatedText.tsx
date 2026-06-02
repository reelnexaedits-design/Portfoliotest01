"use client";

import { useRef, ElementType, ReactNode } from "react";
import { motion, useInView, Variants } from "framer-motion";
import { cn } from "@/lib/utils";

interface AnimatedTextProps {
  text: string;
  className?: string;
  delay?: number;
  mode?: "words" | "chars";
  once?: boolean;
}

export function AnimatedText({
  text,
  className,
  delay = 0,
  mode = "words",
  once = true,
}: AnimatedTextProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref as React.RefObject<Element>, { once, amount: 0.4 });

  const units = mode === "chars" ? text.split("") : text.split(" ");

  const container: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: mode === "chars" ? 0.03 : 0.08,
        delayChildren: delay,
      },
    },
  };

  const item: Variants = {
    hidden: { y: "110%", opacity: 0 },
    visible: {
      y: "0%",
      opacity: 1,
      transition: { duration: 0.75, ease: [0.16, 1, 0.3, 1] as number[] },
    },
  };

  return (
    <span ref={ref} className={cn("block", className)} aria-label={text}>
      <motion.span
        variants={container}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
        className="inline-flex flex-wrap"
        aria-hidden
      >
        {units.map((unit, i) => (
          <span key={i} className="overflow-hidden inline-block">
            <motion.span variants={item} className="inline-block">
              {unit === " " ? "\u00A0" : unit}
              {mode === "words" && i < units.length - 1 ? "\u00A0" : ""}
            </motion.span>
          </span>
        ))}
      </motion.span>
    </span>
  );
}

export function LineReveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref as React.RefObject<Element>, { once: true, amount: 0.5 });

  return (
    <div ref={ref} className={cn("overflow-hidden", className)}>
      <motion.div
        initial={{ y: "102%" }}
        animate={inView ? { y: "0%" } : { y: "102%" }}
        transition={{ duration: 0.85, delay, ease: [0.16, 1, 0.3, 1] as number[] }}
      >
        {children}
      </motion.div>
    </div>
  );
}
