"use client";
export const dynamic = "force-dynamic";

import { useState } from "react";
import { motion } from "framer-motion";
import { Check, Edit, Star } from "lucide-react";
import { PRICING_PLANS } from "@/lib/data";
import { cn } from "@/lib/utils";

export default function AdminPricingPage() {
  const [plans] = useState(PRICING_PLANS);

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
      <div className="mb-8">
        <h1 className="font-display font-bold text-white text-2xl">Pricing Plans</h1>
        <p className="text-white/35 text-sm">Manage subscription tiers and Stripe price IDs</p>
      </div>

      <div className="space-y-4">
        {plans.sort((a, b) => a.order - b.order).map((plan) => (
          <div key={plan.id} className={cn(
            "glass rounded-2xl border p-5 flex items-start gap-5",
            plan.popular ? "border-orange-500/25 bg-orange-500/03" : "border-white/07"
          )}>
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-3 flex-wrap">
                <h3 className="font-display font-semibold text-white text-lg">{plan.name}</h3>
                {plan.popular && (
                  <span className="flex items-center gap-1 text-[11px] bg-orange-500/15 text-orange-400 border border-orange-500/25 rounded-full px-2.5 py-0.5">
                    <Star size={9} fill="currentColor" /> Popular
                  </span>
                )}
              </div>

              <div className="grid grid-cols-2 gap-3 mb-4">
                <div className="bg-white/03 rounded-xl p-3 border border-white/05">
                  <p className="text-white/30 text-[10px] uppercase tracking-wider mb-1">Monthly</p>
                  <p className="text-white font-display font-bold text-xl">${plan.monthlyPrice.toLocaleString()}</p>
                </div>
                <div className="bg-white/03 rounded-xl p-3 border border-white/05">
                  <p className="text-white/30 text-[10px] uppercase tracking-wider mb-1">Yearly</p>
                  <p className="text-white font-display font-bold text-xl">${plan.yearlyPrice.toLocaleString()}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-1.5">
                {plan.features.map((f) => (
                  <div key={f} className="flex items-center gap-2 text-xs text-white/50">
                    <Check size={10} className="text-orange-400 shrink-0" />
                    {f}
                  </div>
                ))}
              </div>

              {(plan.stripePriceIdMonthly || plan.stripePriceIdYearly) && (
                <div className="mt-4 pt-4 border-t border-white/06 grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {plan.stripePriceIdMonthly && (
                    <div>
                      <p className="text-white/25 text-[10px] mb-1">Stripe Monthly ID</p>
                      <code className="text-white/40 text-xs font-mono bg-white/03 rounded px-2 py-1 block truncate">{plan.stripePriceIdMonthly}</code>
                    </div>
                  )}
                  {plan.stripePriceIdYearly && (
                    <div>
                      <p className="text-white/25 text-[10px] mb-1">Stripe Yearly ID</p>
                      <code className="text-white/40 text-xs font-mono bg-white/03 rounded px-2 py-1 block truncate">{plan.stripePriceIdYearly}</code>
                    </div>
                  )}
                </div>
              )}
            </div>

            <button className="w-9 h-9 rounded-xl glass border border-white/07 flex items-center justify-center text-white/30 hover:text-orange-400 hover:border-orange-500/30 transition-all duration-200 shrink-0">
              <Edit size={14} />
            </button>
          </div>
        ))}
      </div>

      <div className="mt-6 glass rounded-2xl p-5 border border-white/07">
        <p className="text-white/30 text-xs">
          💡 To update prices, edit <code className="text-orange-400 font-mono text-[11px]">src/lib/data.ts</code> and add your Stripe Price IDs from the{" "}
          <a href="https://dashboard.stripe.com/products" target="_blank" rel="noreferrer" className="text-orange-400 hover:text-orange-300">Stripe Dashboard</a>.
        </p>
      </div>
    </motion.div>
  );
}
