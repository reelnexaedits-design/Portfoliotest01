"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowRight } from "lucide-react";
import { fadeUp, staggerContainer, staggerItem } from "@/lib/utils";
import { useInView } from "react-intersection-observer";

const PREVIEW_IMAGES = [
  { src: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500&q=80", rotate: "-6deg", x: "0px" },
  { src: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=500&q=80", rotate: "3deg", x: "30px" },
  { src: "https://images.unsplash.com/photo-1615873968403-89e068629265?w=500&q=80", rotate: "-2deg", x: "60px" },
];

export function AboutSection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y1 = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const y2 = useTransform(scrollYProgress, [0, 1], [40, -40]);
  const y3 = useTransform(scrollYProgress, [0, 1], [20, -80]);

  const [inViewRef, inView] = useInView({ triggerOnce: true, threshold: 0.15 });
  const ys = [y1, y2, y3];

  return (
    <section ref={ref} className="relative py-28 md:py-36 bg-[#080808] overflow-hidden">
      {/* Subtle grid */}
      <div className="absolute inset-0 grid-bg opacity-40 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Text */}
          <motion.div
            ref={inViewRef}
            variants={staggerContainer}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            className="order-2 lg:order-1"
          >
            <motion.p
              variants={staggerItem}
              className="text-orange-400 text-xs font-semibold tracking-[0.2em] uppercase mb-5"
            >
              About
            </motion.p>

            <motion.h2 variants={staggerItem} className="section-title text-white mb-6">
              Crafting Meaningful<br />
              Brands &amp; Intuitive<br />
              Digital Experiences<br />
              <span className="text-gradient">That Stand Out</span>
            </motion.h2>

            <motion.p variants={staggerItem} className="section-subtitle mb-8">
              I&apos;m Alex, a digital design specialist passionate about crafting visually compelling identities and seamless user experiences. With a strategic approach and a keen eye for aesthetics, I help businesses stand out and connect with their audience.
            </motion.p>

            <motion.div variants={staggerItem}>
              <Link href="/portfolio" className="btn-orange group inline-flex">
                <span className="w-7 h-7 rounded-full bg-white/20 flex items-center justify-center shrink-0">
                  <ArrowRight size={13} className="group-hover:translate-x-0.5 transition-transform" />
                </span>
                See my works
              </Link>
            </motion.div>
          </motion.div>

          {/* Stacked image collage */}
          <div className="relative order-1 lg:order-2 h-[400px] md:h-[500px]">
            {PREVIEW_IMAGES.map((img, i) => (
              <motion.div
                key={i}
                style={{
                  y: ys[i],
                  width: i === 0 ? "55%" : i === 1 ? "52%" : "50%",
                  height: i === 0 ? "65%" : i === 1 ? "60%" : "55%",
                  left: i === 0 ? "0" : i === 1 ? "28%" : "52%",
                  top: i === 0 ? "5%" : i === 1 ? "20%" : "40%",
                  rotate: img.rotate,
                  zIndex: i + 1,
                  border: "1px solid rgba(255,255,255,0.08)",
                }}
                initial={{ opacity: 0, scale: 0.9, y: 40 }}
                animate={inView ? { opacity: 1, scale: 1, y: 0 } : {}}
                transition={{ duration: 0.9, delay: 0.2 + i * 0.18, ease: [0.16, 1, 0.3, 1] }}
                className="absolute img-overlay rounded-2xl overflow-hidden shadow-2xl"
              >
                <Image src={img.src} alt="" fill className="object-cover" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
