"use client";
export const dynamic = "force-dynamic";

import { motion } from "framer-motion";
import Link from "next/link";
import { CreditCard, ArrowRight, CheckCircle, XCircle, Clock } from "lucide-react";
import { useAuth } from "@/components/layout/AuthProvider";
import { formatDate } from "@/lib/utils";

export default function SubscriptionPage() {
  const { userProfile } = useAuth();
  const sub = userProfile?.subscription;

  const statusIcon = sub?.status === "active" ? CheckCircle : sub?.status === "canceled" ? XCircle : Clock;
  const StatusIcon = statusIcon;
  const statusColor = sub?.status === "active" ? "text-green-400" : sub?.status === "canceled" ? "text-red-400" : "text-yellow-400";

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
      <h1 className="font-display font-bold text-white text-2xl mb-8">Subscription</h1>

      {sub ? (
        <>
          <div className="glass rounded-2xl p-6 border border-white/07 mb-5">
            <div className="flex items-start justify-between mb-5">
              <div>
                <p className="text-white/35 text-xs uppercase tracking-widest mb-1">Current Plan</p>
                <h2 className="font-display font-bold text-white text-2xl capitalize">{sub.planId} Plan</h2>
              </div>
              <div className={`flex items-center gap-1.5 text-sm font-medium capitalize ${statusColor}`}>
                <StatusIcon size={14} />
                {sub.status}
              </div>
            </div>

            {sub.currentPeriodEnd && (
              <p className="text-white/40 text-sm">
                {sub.status === "canceled" ? "Access until" : "Renews on"}{" "}
                <span className="text-white font-medium">{formatDate(sub.currentPeriodEnd)}</span>
              </p>
            )}
          </div>

          <div className="grid sm:grid-cols-2 gap-4 mb-6">
            <div className="glass rounded-2xl p-5 border border-white/07">
              <p className="text-white/35 text-xs uppercase tracking-widest mb-2">Manage</p>
              <p className="text-white/55 text-sm mb-4">Update payment method, cancel, or change your plan in the Stripe customer portal.</p>
              <a href="/api/stripe/portal" className="btn-ghost text-sm inline-flex gap-2">
                <CreditCard size={13} /> Customer Portal
              </a>
            </div>
            <div className="glass rounded-2xl p-5 border border-white/07">
              <p className="text-white/35 text-xs uppercase tracking-widest mb-2">Upgrade</p>
              <p className="text-white/55 text-sm mb-4">Explore higher-tier plans for more features and priority support.</p>
              <Link href="/pricing" className="btn-orange text-sm inline-flex gap-2">
                View Plans <ArrowRight size={13} />
              </Link>
            </div>
          </div>
        </>
      ) : (
        <div className="glass rounded-3xl p-10 border border-white/07 text-center">
          <div className="w-16 h-16 rounded-2xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center mx-auto mb-5">
            <CreditCard size={24} className="text-orange-400" />
          </div>
          <h2 className="font-display font-bold text-white text-xl mb-3">No Active Subscription</h2>
          <p className="text-white/40 text-sm mb-6 max-w-sm mx-auto">Choose a plan to unlock premium features, priority support, and exclusive design resources.</p>
          <Link href="/pricing" className="btn-orange inline-flex">
            Browse Plans <ArrowRight size={14} />
          </Link>
        </div>
      )}
    </motion.div>
  );
}
