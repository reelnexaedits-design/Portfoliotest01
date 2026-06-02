"use client";
export const dynamic = "force-dynamic";

import { motion } from "framer-motion";
import Link from "next/link";
import { CreditCard, Heart, FileText, ArrowRight, Bell } from "lucide-react";
import { useAuth } from "@/components/layout/AuthProvider";
import { staggerContainer, staggerItem } from "@/lib/utils";

export default function DashboardPage() {
  const { user, userProfile } = useAuth();

  const CARDS = [
    { icon: CreditCard, title: "Subscription", desc: userProfile?.subscription ? `${userProfile.subscription.status} plan` : "No active plan", href: "/dashboard/subscription", color: "bg-orange-500/10 border-orange-500/20 text-orange-400" },
    { icon: Heart, title: "Saved Projects", desc: `${userProfile?.favoriteProjects?.length ?? 0} saved items`, href: "/dashboard/favorites", color: "bg-white/04 border-white/08 text-white/50" },
    { icon: FileText, title: "Invoices", desc: "View billing history", href: "/dashboard/invoices", color: "bg-white/04 border-white/08 text-white/50" },
  ];

  return (
    <motion.div variants={staggerContainer} initial="hidden" animate="visible">
      {/* Header */}
      <motion.div variants={staggerItem} className="mb-10">
        <p className="text-white/35 text-sm mb-1">Welcome back,</p>
        <h1 className="font-display font-bold text-white text-3xl">{user?.displayName || user?.email?.split("@")[0] || "User"}</h1>
      </motion.div>

      {/* Email verify banner */}
      {user && !user.emailVerified && (
        <motion.div variants={staggerItem} className="mb-6 glass-orange rounded-2xl p-4 flex items-start gap-3">
          <Bell size={16} className="text-orange-400 shrink-0 mt-0.5" />
          <div>
            <p className="text-white text-sm font-medium mb-0.5">Verify your email</p>
            <p className="text-white/50 text-xs">Please verify your email address to unlock all features.</p>
          </div>
        </motion.div>
      )}

      {/* Quick cards */}
      <motion.div variants={staggerItem} className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
        {CARDS.map(({ icon: Icon, title, desc, href, color }) => (
          <Link key={href} href={href} className="glass rounded-2xl p-5 border border-white/07 hover:border-white/14 transition-all duration-300 group">
            <div className={`w-10 h-10 rounded-xl border flex items-center justify-center mb-4 ${color}`}>
              <Icon size={18} />
            </div>
            <h3 className="font-display font-semibold text-white text-sm mb-1 group-hover:text-orange-200 transition-colors">{title}</h3>
            <p className="text-white/35 text-xs">{desc}</p>
          </Link>
        ))}
      </motion.div>

      {/* CTA */}
      {!userProfile?.subscription && (
        <motion.div variants={staggerItem} className="rounded-2xl bg-gradient-to-br from-orange-500/15 via-orange-500/05 to-transparent border border-orange-500/20 p-6">
          <h3 className="font-display font-semibold text-white text-xl mb-2">Upgrade Your Experience</h3>
          <p className="text-white/45 text-sm mb-5">Get access to premium features, priority support, and exclusive content.</p>
          <Link href="/pricing" className="btn-orange text-sm py-2.5 px-5 inline-flex">
            View Plans <ArrowRight size={14} />
          </Link>
        </motion.div>
      )}
    </motion.div>
  );
}
