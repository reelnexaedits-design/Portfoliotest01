"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Star } from "lucide-react";
import { TESTIMONIALS } from "@/lib/data";
import { staggerContainer, staggerItem } from "@/lib/utils";

export function TestimonialsSection() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section className="relative py-28 md:py-36 bg-[#0a0a0a] overflow-hidden">
      {/* Orange ambient glow */}
      <div className="absolute top-0 right-0 w-[600px] h-[400px] bg-orange-500/04 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left: text */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="text-orange-400 text-xs font-semibold tracking-[0.2em] uppercase mb-4">Testimonials</p>
            <h2 className="section-title text-white mb-5">
              Trusted by Brands,<br />
              <span className="text-gradient">Loved by Clients</span>
            </h2>
            <p className="section-subtitle text-white/45">
              Great design goes beyond aesthetics — it creates impact. Hear from clients who have experienced the power of thoughtful branding and design firsthand.
            </p>

            {/* Summary stat */}
            <div className="mt-10 flex items-center gap-4">
              <div className="flex -space-x-3">
                {TESTIMONIALS.slice(0, 4).map((t) => (
                  <div key={t.id} className="w-10 h-10 rounded-full border-2 border-[#0a0a0a] overflow-hidden bg-[#1a1a1a]">
                    <Image src={t.avatar} alt={t.name} width={40} height={40} />
                  </div>
                ))}
              </div>
              <div>
                <div className="flex gap-0.5 mb-0.5">
                  {[...Array(5)].map((_, i) => <Star key={i} size={13} fill="#f97316" className="text-orange-500" />)}
                </div>
                <p className="text-white/40 text-xs">From 80+ satisfied clients</p>
              </div>
            </div>
          </motion.div>

          {/* Right: testimonial cards */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:grid-cols-1 xl:grid-cols-2"
          >
            {TESTIMONIALS.filter((t) => t.featured).map((t) => (
              <motion.div key={t.id} variants={staggerItem} className="testimonial-card">
                {/* Stars */}
                <div className="flex gap-0.5 mb-4">
                  {[...Array(t.rating)].map((_, i) => <Star key={i} size={12} fill="#f97316" className="text-orange-500" />)}
                </div>

                <p className="text-white/65 text-sm leading-relaxed mb-5 line-clamp-4">
                  &ldquo;{t.content}&rdquo;
                </p>

                {/* Author */}
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full overflow-hidden bg-[#2a2a2a] shrink-0">
                    <Image src={t.avatar} alt={t.name} width={36} height={36} />
                  </div>
                  <div>
                    <p className="text-white text-[13px] font-semibold leading-tight">{t.name}</p>
                    <p className="text-white/35 text-[11px]">{t.role}, {t.company}</p>
                  </div>
                </div>
              </motion.div>
            ))}

            {/* Extra all-clients note card */}
            <motion.div
              variants={staggerItem}
              className="testimonial-card flex items-center justify-center text-center sm:col-span-2 xl:col-span-1"
            >
              <div>
                <div className="text-4xl font-display font-bold text-orange-500 mb-2">4.9/5</div>
                <p className="text-white/40 text-sm">Average rating across<br />all client projects</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
