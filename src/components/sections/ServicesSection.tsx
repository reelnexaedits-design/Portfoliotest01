"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { SERVICES, PROCESS_STEPS, STATS } from "@/lib/data";
import { staggerContainer, staggerItem, fadeUp } from "@/lib/utils";
import { useEffect, useRef, useState } from "react";

function AnimatedStat({ value, suffix, prefix, label }: { value: number; suffix?: string; prefix?: string; label: string }) {
  const [count, setCount] = useState(0);
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.5 });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const end = value;
    const duration = 2000;
    const step = (end / duration) * 16;
    const timer = setInterval(() => {
      start = Math.min(start + step, end);
      setCount(Math.floor(start));
      if (start >= end) clearInterval(timer);
    }, 16);
    return () => clearInterval(timer);
  }, [inView, value]);

  return (
    <div ref={ref} className="text-center">
      <div className="stat-number mb-1">
        {prefix}{count}{suffix}
      </div>
      <p className="text-white/40 text-sm">{label}</p>
    </div>
  );
}

export function ServicesSection() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section className="relative py-28 md:py-36 bg-[#0a0a0a] overflow-hidden">
      <div className="absolute inset-0 dot-bg opacity-30 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <motion.div
          ref={ref}
          variants={staggerContainer}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="mb-16"
        >
          <motion.p variants={staggerItem} className="text-orange-400 text-xs font-semibold tracking-[0.2em] uppercase mb-4">
            What I Do
          </motion.p>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <motion.h2 variants={staggerItem} className="section-title text-white max-w-xl">
              Design Solutions That<br />
              <span className="text-gradient">Elevate Your Brand</span>
            </motion.h2>
            <motion.p variants={staggerItem} className="text-white/45 text-sm max-w-xs leading-relaxed">
              From strategy to execution, I provide tailored design services that help brands stand out and create meaningful connections.
            </motion.p>
          </div>
        </motion.div>

        {/* Service cards */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-24"
        >
          {SERVICES.map((service, i) => (
            <motion.div
              key={service.title}
              variants={staggerItem}
              whileHover={{ y: -6, transition: { duration: 0.35, ease: [0.23, 1, 0.32, 1] } }}
              className="group relative glass rounded-2xl p-6 border border-white/07 hover:border-orange-500/20 transition-all duration-400 cursor-default overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-orange-500/0 to-orange-500/03 opacity-0 group-hover:opacity-100 transition-opacity duration-400 rounded-2xl" />

              <div className="text-3xl mb-5">{service.icon}</div>
              <h3 className="font-display font-semibold text-white text-lg mb-3">{service.title}</h3>
              <p className="text-white/45 text-sm leading-relaxed mb-5">{service.description}</p>

              <ul className="space-y-1.5">
                {service.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-xs text-white/35">
                    <div className="w-1 h-1 rounded-full bg-orange-500/60 shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>

              <div className="mt-5 text-orange-400/60 text-xs font-medium">
                From ${service.startingPrice?.toLocaleString()}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-16 border-y border-white/06 mb-24">
          {STATS.map((stat) => (
            <AnimatedStat key={stat.label} {...stat} />
          ))}
        </div>

        {/* Process */}
        <div>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12">
            <h3 className="section-title text-white">
              My <span className="text-gradient">Process</span>
            </h3>
            <Link href="/services" className="btn-ghost text-sm w-fit gap-2">
              Full Process <ArrowRight size={14} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {PROCESS_STEPS.map((step, i) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, delay: 0.2 + i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="process-step group relative"
              >
                <div className="process-number">{step.number}</div>
                <div className="-mt-6 pl-1">
                  <div className="w-8 h-px bg-orange-500/60 mb-4" />
                  <h4 className="font-display font-semibold text-white text-lg mb-2">{step.title}</h4>
                  <p className="text-white/40 text-sm leading-relaxed">{step.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
