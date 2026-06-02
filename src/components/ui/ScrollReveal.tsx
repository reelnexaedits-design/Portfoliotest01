"use client";

import { ReactNode, useRef } from "react";
import { motion, useInView } from "framer-motion";

type Direction = "up" | "down" | "left" | "right" | "scale" | "none";

export function ScrollReveal({
  children,
  className,
  direction = "up",
  delay = 0,
  duration = 0.75,
  distance = 40,
  once = true,
  amount = 0.2,
}: {
  children: ReactNode;
  className?: string;
  direction?: Direction;
  delay?: number;
  duration?: number;
  distance?: number;
  once?: boolean;
  amount?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref as React.RefObject<Element>, { once, amount });

  // Build initial/animate as plain style objects — avoids Variants typing complexity
  const ease = [0.16, 1, 0.3, 1];
  const transition = { duration, delay, ease };

  const hiddenStyles: Record<Direction, object> = {
    up:    { opacity: 0, y: distance },
    down:  { opacity: 0, y: -distance },
    left:  { opacity: 0, x: distance },
    right: { opacity: 0, x: -distance },
    scale: { opacity: 0, scale: 0.88 },
    none:  { opacity: 0 },
  };
  const visibleStyles: Record<Direction, object> = {
    up:    { opacity: 1, y: 0 },
    down:  { opacity: 1, y: 0 },
    left:  { opacity: 1, x: 0 },
    right: { opacity: 1, x: 0 },
    scale: { opacity: 1, scale: 1 },
    none:  { opacity: 1 },
  };

  return (
    <motion.div
      ref={ref}
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      initial={hiddenStyles[direction] as any}
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      animate={inView ? { ...(visibleStyles[direction] as any), transition } : hiddenStyles[direction] as any}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerReveal({
  children,
  className,
  stagger = 0.1,
  delay = 0,
  amount = 0.15,
}: {
  children: ReactNode;
  className?: string;
  stagger?: number;
  delay?: number;
  amount?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref as React.RefObject<Element>, { once: true, amount });
  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: stagger, delayChildren: delay } },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
