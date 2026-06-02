"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowRight } from "lucide-react";
import { ARC_IMAGES } from "@/lib/data";

const ARC_POSITIONS = [
  { angle: -80, radius: 160, scale: 0.75, zIndex: 1 },
  { angle: -55, radius: 175, scale: 0.85, zIndex: 2 },
  { angle: -30, radius: 185, scale: 0.9, zIndex: 3 },
  { angle: -5, radius: 190, scale: 1, zIndex: 4 },
  { angle: 20, radius: 185, scale: 0.9, zIndex: 3 },
  { angle: 45, radius: 175, scale: 0.85, zIndex: 2 },
  { angle: 70, radius: 160, scale: 0.75, zIndex: 1 },
];

export function CTASection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [40, -40]);

  return (
    <section ref={ref} className="relative py-28 md:py-40 bg-[#0a0a0a] overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-orange-500/06 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: copy */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="text-orange-400 text-xs font-semibold tracking-[0.2em] uppercase mb-5">Let's Collaborate</p>
            <h2 className="section-title text-white mb-6">
              Let&apos;s Create Something{" "}
              <span className="text-gradient">Exceptional</span>
            </h2>
            <p className="text-white/45 text-[15px] leading-relaxed mb-10 max-w-md">
              Let&apos;s collaborate to create a bold brand or seamless digital experience. Ready to turn your vision into reality? Get in touch!
            </p>
            <Link href="/contact" className="btn-orange group inline-flex">
              <span className="w-7 h-7 rounded-full bg-white/20 flex items-center justify-center shrink-0">
                <ArrowRight size={13} className="group-hover:translate-x-0.5 transition-transform" />
              </span>
              Contact me
            </Link>
          </motion.div>

          {/* Right: arc gallery */}
          <motion.div
            style={{ y }}
            className="relative hidden lg:flex items-center justify-center h-[400px]"
          >
            {ARC_POSITIONS.map((pos, i) => {
              const rad = (pos.angle * Math.PI) / 180;
              const x = Math.cos(rad) * pos.radius;
              const yPos = Math.sin(rad) * pos.radius;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.7 }}
                  whileInView={{ opacity: 1, scale: pos.scale }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                  whileHover={{ scale: pos.scale * 1.12, zIndex: 20 }}
                  className="absolute arc-card"
                  style={{
                    left: `calc(50% + ${x}px - 55px)`,
                    top: `calc(50% + ${yPos}px - 75px)`,
                    zIndex: pos.zIndex,
                    rotate: `${pos.angle * 0.3}deg`,
                  }}
                >
                  <Image
                    src={ARC_IMAGES[i % ARC_IMAGES.length]}
                    alt=""
                    fill
                    className="object-cover"
                    sizes="110px"
                  />
                </motion.div>
              );
            })}
            {/* Center orb */}
            <div className="w-16 h-16 rounded-full bg-orange-500/20 border border-orange-500/30 flex items-center justify-center z-10 glow-orange-sm">
              <div className="w-8 h-8 rounded-full bg-orange-500 flex items-center justify-center font-display font-bold text-white text-sm">
                A
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
