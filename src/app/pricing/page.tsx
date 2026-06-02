"use client";
export const dynamic = "force-dynamic";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Check, Zap } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PRICING_PLANS, FAQS } from "@/lib/data";
import { CTASection } from "@/components/sections/CTASection";
import { cn, staggerContainer, staggerItem } from "@/lib/utils";
import { useAuth } from "@/components/layout/AuthProvider";
import { toast } from "sonner";

export default function PricingPage() {
  const [yearly, setYearly] = useState(false);
  const [loading, setLoading] = useState<string | null>(null);
  const { user } = useAuth();

  const handleCheckout = async (plan: typeof PRICING_PLANS[0]) => {
    if (!user) {
      toast.error("Please sign in to subscribe");
      return;
    }
    setLoading(plan.id);
    try {
      const res = await fetch("/api/stripe/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ planId: plan.id, yearly, userId: user.uid }),
      });
      const { url } = await res.json();
      if (url) window.location.href = url;
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setLoading(null);
    }
  };

  return (
    <main className="min-h-screen bg-[#080808]">
      <Navbar />

      {/* Hero */}
      <section className="pt-36 pb-14 text-center px-6">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <p className="text-orange-400 text-xs font-semibold tracking-[0.2em] uppercase mb-4">Pricing</p>
          <h1 className="section-title text-white mb-4">
            Invest in Your <span className="text-gradient">Brand&apos;s Future</span>
          </h1>
          <p className="text-white/40 text-[15px] max-w-md mx-auto mb-8 leading-relaxed">
            Transparent pricing with no hidden fees. Choose the plan that fits your project and scale as you grow.
          </p>

          {/* Billing toggle */}
          <div className="inline-flex items-center glass rounded-full p-1 border border-white/08 gap-1">
            <button onClick={() => setYearly(false)} className={cn("px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300", !yearly ? "bg-orange-500 text-white shadow-[0_0_20px_rgba(249,115,22,0.4)]" : "text-white/45 hover:text-white")}>
              Monthly
            </button>
            <button onClick={() => setYearly(true)} className={cn("px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300 flex items-center gap-2", yearly ? "bg-orange-500 text-white shadow-[0_0_20px_rgba(249,115,22,0.4)]" : "text-white/45 hover:text-white")}>
              Yearly
              <span className="bg-green-500/20 text-green-400 text-[10px] font-bold border border-green-500/30 px-2 py-0.5 rounded-full">Save 20%</span>
            </button>
          </div>
        </motion.div>
      </section>

      {/* Plans */}
      <section className="pb-24 px-6 max-w-6xl mx-auto lg:px-8">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-3 gap-5 items-start"
        >
          {PRICING_PLANS.sort((a, b) => a.order - b.order).map((plan) => (
            <motion.div
              key={plan.id}
              variants={staggerItem}
              className={cn(
                "pricing-card relative",
                plan.popular ? "bg-orange-500 scale-[1.04] shadow-[0_0_80px_rgba(249,115,22,0.35)] z-10" : "bg-[#111] border border-white/07"
              )}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 flex items-center gap-1.5 bg-white text-orange-600 text-[11px] font-extrabold px-4 py-1.5 rounded-full shadow-lg">
                  <Zap size={10} fill="currentColor" /> MOST POPULAR
                </div>
              )}

              <p className={cn("text-[10px] font-bold tracking-[0.2em] uppercase mb-3", plan.popular ? "text-orange-200" : "text-white/35")}>
                {plan.name} Plan
              </p>

              <div className="flex items-end gap-1 mb-1">
                <span className="font-display font-bold text-5xl text-white tracking-tight leading-none">
                  ${(yearly ? plan.yearlyPrice : plan.monthlyPrice).toLocaleString()}
                </span>
                <span className={cn("text-sm pb-1", plan.popular ? "text-orange-100" : "text-white/30")}>/mo</span>
              </div>

              <p className={cn("text-sm mt-2 mb-6", plan.popular ? "text-orange-100" : "text-white/40")}>{plan.description}</p>

              <div className="h-px mb-6" style={{ background: plan.popular ? "rgba(255,255,255,0.2)" : "rgba(255,255,255,0.07)" }} />

              <ul className="space-y-3 mb-8">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-3">
                    <div className={cn("w-4 h-4 rounded-full flex items-center justify-center shrink-0 mt-0.5", plan.popular ? "bg-white/25" : "bg-orange-500/15 border border-orange-500/25")}>
                      <Check size={9} className={plan.popular ? "text-white" : "text-orange-400"} strokeWidth={3} />
                    </div>
                    <span className={cn("text-[13px]", plan.popular ? "text-orange-50" : "text-white/55")}>{f}</span>
                  </li>
                ))}
              </ul>

              <button
                onClick={() => plan.id === "enterprise" ? window.location.href = "/contact" : handleCheckout(plan)}
                disabled={loading === plan.id}
                className={cn(
                  "w-full flex items-center justify-center gap-2 py-3.5 rounded-full text-sm font-semibold transition-all duration-300 disabled:opacity-60",
                  plan.popular
                    ? "bg-white text-orange-600 hover:bg-orange-50 shadow-[0_4px_20px_rgba(0,0,0,0.2)]"
                    : "bg-orange-500 text-white hover:bg-orange-600 hover:shadow-[0_0_25px_rgba(249,115,22,0.4)]"
                )}
              >
                {loading === plan.id ? (
                  <span className="w-4 h-4 rounded-full border-2 border-current border-t-transparent animate-spin" />
                ) : (
                  <span className="w-5 h-5 rounded-full flex items-center justify-center" style={{ background: plan.popular ? "rgba(249,115,22,0.12)" : "rgba(255,255,255,0.2)" }}>→</span>
                )}
                {plan.id === "enterprise" ? "Contact Sales" : loading === plan.id ? "Redirecting…" : plan.popular ? plan.cta : "Get Started"}
              </button>
            </motion.div>
          ))}
        </motion.div>

        <p className="text-center text-white/20 text-xs mt-8">
          All plans include a free 30-minute discovery call · Secure payment via Stripe · Cancel anytime
        </p>
      </section>

      {/* FAQs */}
      <section className="py-16 px-6 max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-orange-400 text-xs font-semibold tracking-[0.2em] uppercase mb-3">FAQ</p>
          <h2 className="font-display font-bold text-white text-4xl">Pricing Questions</h2>
        </div>
        <div>
          {FAQS.map((faq, i) => {
            const [open, setOpen] = useState(false);
            return (
              <div key={i} className="border-b border-white/07 py-5 cursor-pointer" onClick={() => setOpen(!open)}>
                <div className="flex items-center justify-between gap-4">
                  <h3 className={cn("font-display font-semibold text-sm transition-colors", open ? "text-orange-300" : "text-white")}>{faq.question}</h3>
                  <span className={cn("text-white/30 text-lg transition-transform duration-300 shrink-0", open && "rotate-45")}>+</span>
                </div>
                <motion.div animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }} initial={false} transition={{ duration: 0.35 }} className="overflow-hidden">
                  <p className="text-white/40 text-sm leading-relaxed pt-3">{faq.answer}</p>
                </motion.div>
              </div>
            );
          })}
        </div>
      </section>

      <CTASection />
      <Footer />
    </main>
  );
}
