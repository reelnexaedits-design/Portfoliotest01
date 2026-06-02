"use client";

import { useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export function CustomCursor() {
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const dotX = useMotionValue(-100);
  const dotY = useMotionValue(-100);

  const springX = useSpring(cursorX, { stiffness: 150, damping: 28, mass: 0.5 });
  const springY = useSpring(cursorY, { stiffness: 150, damping: 28, mass: 0.5 });
  const dotSpringX = useSpring(dotX, { stiffness: 500, damping: 35 });
  const dotSpringY = useSpring(dotY, { stiffness: 500, damping: 35 });

  const isHoveringRef = useRef(false);
  const cursorRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const move = (e: MouseEvent) => {
      cursorX.set(e.clientX - 20);
      cursorY.set(e.clientY - 20);
      dotX.set(e.clientX - 4);
      dotY.set(e.clientY - 4);
    };

    const handleEnter = () => {
      isHoveringRef.current = true;
      cursorRef.current?.classList.add("scale-150", "bg-orange-500/10", "border-orange-500/60");
      dotRef.current?.classList.add("opacity-0");
    };

    const handleLeave = () => {
      isHoveringRef.current = false;
      cursorRef.current?.classList.remove("scale-150", "bg-orange-500/10", "border-orange-500/60");
      dotRef.current?.classList.remove("opacity-0");
    };

    const interactives = document.querySelectorAll("a, button, [data-cursor='hover'], input, textarea, select");
    interactives.forEach((el) => {
      el.addEventListener("mouseenter", handleEnter);
      el.addEventListener("mouseleave", handleLeave);
    });

    window.addEventListener("mousemove", move);
    return () => {
      window.removeEventListener("mousemove", move);
      interactives.forEach((el) => {
        el.removeEventListener("mouseenter", handleEnter);
        el.removeEventListener("mouseleave", handleLeave);
      });
    };
  }, [cursorX, cursorY, dotX, dotY]);

  return (
    <>
      <motion.div
        ref={cursorRef}
        className="fixed top-0 left-0 w-10 h-10 rounded-full border border-white/20 pointer-events-none z-[9999] transition-[background,border-color,transform] duration-200 mix-blend-difference"
        style={{ x: springX, y: springY }}
      />
      <motion.div
        ref={dotRef}
        className="fixed top-0 left-0 w-2 h-2 rounded-full bg-orange-500 pointer-events-none z-[9999] transition-opacity duration-200"
        style={{ x: dotSpringX, y: dotSpringY }}
      />
    </>
  );
}
