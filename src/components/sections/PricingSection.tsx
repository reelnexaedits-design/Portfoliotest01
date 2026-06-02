"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Check } from "lucide-react";
import { PRICING_PLANS } from "@/lib/data";
import { staggerContainer, staggerItem, cn } from "@/lib/utils";

export function PricingSection() {
  const [yearly, setYearly] = useState(false);
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section className="relative py-28 md:py-36 bg-[#080808] overflow-hidden" id="pricing">
      {/* Bottom orange glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[700px] h-[300px] bg-orange-500/05 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-14"
        >
          <p className="text-orange-400 text-xs font-semibold tracking-[0.2em] uppercase mb-4">Pricing</p>
          <h2 className="section-title text-white mb-4">Choose Your Plan</h2>
          <p className="text-white/40 text-sm max-w-md mx-auto mb-8">
            Explore our plans and see why over 100 creators choose this portfolio to build their digital presence quickly.
          </p>

          {/* Toggle */}
          <div className="inline-flex items-center glass rounded-full p-1 border border-white/08 gap-1">
            <button
              onClick={() => setYearly(false)}
              className={cn(
                "px-5 py-2 rounded-full text-sm font-medium transition-all duration-300",
                !yearly ? "bg-orange-500 text-white shadow-[0_0_15px_rgba(249,115,22,0.4)]" : "text-white/45 hover:text-white"
              )}
            >
              Monthly
            </button>
            <button
              onClick={() => setYearly(true)}
              className={cn(
                "px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 flex items-center gap-2",
                yearly ? "bg-orange-500 text-white shadow-[0_0_15px_rgba(249,115,22,0.4)]" : "text-white/45 hover:text-white"
              )}
            >
              Yearly
              <span className="text-[10px] bg-green-500/20 text-green-400 border border-green-500/30 rounded-full px-2 py-0.5">Save 20%</span>
            </button>
          </div>
        </motion.div>

        {/* Cards */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-3 gap-5 items-start"
        >
          {PRICING_PLANS.sort((a, b) => a.order - b.order).map((plan) => (
            <motion.div
              key={plan.id}
              variants={staggerItem}
              className={cn(
                "pricing-card relative",
                plan.popular
                  ? "bg-orange-500 shadow-[0_0_60px_rgba(249,115,22,0.35)] scale-[1.03] z-10"
                  : "bg-[#111111] border border-white/07"
              )}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-white text-orange-600 text-[11px] font-bold px-4 py-1 rounded-full">
                  MOST POPULAR
                </div>
              )}

              <div className="mb-2">
                <p className={cn("text-[11px] font-semibold tracking-[0.15em] uppercase mb-3", plan.popular ? "text-orange-200" : "text-white/40")}>
                  {plan.name} Plan
                </p>
                <div className="flex items-end gap-1 mb-1">
                  <span className={cn("font-display font-bold text-5xl tracking-tight leading-none", plan.popular ? "text-white" : "text-white")}>
                    ${yearly ? plan.yearlyPrice.toLocaleString() : plan.monthlyPrice.toLocaleString()}
                  </span>
                  <span className={cn("text-sm pb-1", plan.popular ? "text-orange-200" : "text-white/35")}>
                    /mo
                  </span>
                </div>
                <p className={cn("text-sm mt-2 mb-6", plan.popular ? "text-orange-100" : "text-white/45")}>
                  {plan.description}
                </p>
              </div>

              <div className="divider mb-6" style={{ background: plan.popular ? "rgba(255,255,255,0.15)" : undefined }} />

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <div className={cn(
                      "w-4 h-4 rounded-full flex items-center justify-center shrink-0 mt-0.5",
                      plan.popular ? "bg-white/25" : "bg-orange-500/15 border border-orange-500/30"
                    )}>
                      <Check size={9} className={plan.popular ? "text-white" : "text-orange-400"} strokeWidth={3} />
                    </div>
                    <span className={cn("text-[13px]", plan.popular ? "text-orange-50" : "text-white/60")}>
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <Link
                href="/contact"
                className={cn(
                  "w-full flex items-center justify-center gap-2 py-3.5 rounded-full text-sm font-semibold transition-all duration-300",
                  plan.popular
                    ? "bg-white text-orange-600 hover:bg-orange-50 shadow-[0_4px_15px_rgba(0,0,0,0.2)]"
                    : "bg-orange-500 text-white hover:bg-orange-600 hover:shadow-[0_0_20px_rgba(249,115,22,0.35)]"
                )}
              >
                <span className="w-5 h-5 rounded-full flex items-center justify-center" style={{ background: plan.popular ? "rgba(249,115,22,0.15)" : "rgba(255,255,255,0.2)" }}>
                  →
                </span>
                Contact me
              </Link>
            </motion.div>
          ))}
        </motion.div>

        <p className="text-center text-white/25 text-xs mt-8">
          All plans include a free 30-minute discovery call. No commitment required.
        </p>
      </div>
    </section>
  );
}
