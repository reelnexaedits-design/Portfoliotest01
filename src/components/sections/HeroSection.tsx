"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";

const HERO_IMAGE = "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=900&q=90";

export function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);

  const { scrollY } = useScroll();
  const imgY = useTransform(scrollY, [0, 600], [0, -60]);
  const nameY = useTransform(scrollY, [0, 600], [0, 40]);
  const taglineY = useTransform(scrollY, [0, 600], [0, -20]);

  useEffect(() => {
    setMounted(true);
  }, []);

  const letterVariants = {
    hidden: { opacity: 0, y: 80, rotateX: -30 },
    visible: (i: number) => ({
      opacity: 1, y: 0, rotateX: 0,
      transition: { duration: 0.9, delay: 0.8 + i * 0.07, ease: [0.16, 1, 0.3, 1] },
    }),
  };

  const NAME = "ALEX".split("");

  return (
    <section ref={containerRef} className="relative min-h-screen bg-[#0a0a0a] overflow-hidden flex flex-col">
      {/* Subtle vignette overlay */}
      <div className="absolute inset-0 bg-gradient-radial from-transparent via-transparent to-[#080808]/80 z-10 pointer-events-none" />

      {/* Top-left badge + headline */}
      <div className="relative z-20 pt-28 px-6 md:px-10 lg:px-14 flex flex-col gap-6 max-w-lg">
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="badge-available w-fit"
        >
          Available for Work
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="hero-tagline text-white"
        >
          Brand & UI/UX<br />
          Designer based<br />
          <span className="text-gradient">in the Cloud</span>
        </motion.h1>
      </div>

      {/* Center photo — bleed-through effect */}
      <motion.div
        style={{ y: imgY }}
        className="absolute inset-0 z-0"
      >
        <div className="absolute inset-0">
          <Image
            src={HERO_IMAGE}
            alt="Alex Rivera"
            fill
            className="object-cover object-[center_20%] opacity-70"
            priority
            sizes="100vw"
          />
          {/* Dark vignette sides */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a] via-transparent to-[#0a0a0a]/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-transparent to-[#0a0a0a]/60" />
        </div>
      </motion.div>

      {/* Right side bio + CTA */}
      <motion.div
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.9, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
        className="absolute right-6 md:right-10 lg:right-16 top-1/2 -translate-y-1/2 z-20 max-w-[240px] md:max-w-[280px]"
      >
        <p className="text-white/75 text-sm md:text-[15px] leading-relaxed mb-7">
          Hi, I&apos;m Alex Rivera — a Brand & UI/UX designer passionate about creating seamless digital experiences that connect and convert.
        </p>
        <Link href="/portfolio" className="btn-orange group">
          <span className="w-7 h-7 rounded-full bg-white/20 flex items-center justify-center shrink-0">
            <ArrowRight size={13} className="group-hover:translate-x-0.5 transition-transform" />
          </span>
          See my works
        </Link>
      </motion.div>

      {/* Giant name — behind photo, in front of bg */}
      <motion.div
        style={{ y: nameY }}
        className="relative z-[5] mt-auto pb-0 px-2 md:px-4 select-none pointer-events-none"
      >
        <div className="flex items-end overflow-hidden" style={{ perspective: "800px" }}>
          {NAME.map((letter, i) => (
            <motion.span
              key={i}
              custom={i}
              variants={letterVariants}
              initial="hidden"
              animate="visible"
              className="hero-name leading-none"
              style={{ display: "inline-block" }}
            >
              {letter}
            </motion.span>
          ))}
          <motion.span
            custom={NAME.length}
            variants={letterVariants}
            initial="hidden"
            animate="visible"
            className="hero-name leading-none text-white/90"
            style={{ display: "inline-block" }}
          >
            &nbsp;RIVERA
          </motion.span>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2"
      >
        <div className="w-px h-10 bg-gradient-to-b from-white/30 to-transparent" />
        <span className="text-white/25 text-[10px] tracking-widest uppercase">Scroll</span>
      </motion.div>
    </section>
  );
}
