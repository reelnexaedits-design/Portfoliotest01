"use client";
export const dynamic = "force-dynamic";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { collection, getDocs, query, orderBy, limit } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { Users, FolderKanban, MessageSquare, TrendingUp } from "lucide-react";
import { staggerContainer, staggerItem } from "@/lib/utils";
import { PROJECTS, TESTIMONIALS } from "@/lib/data";

export default function AdminPage() {
  const [stats, setStats] = useState({ users: 0, leads: 0 });
  const [recentLeads, setRecentLeads] = useState<{ name: string; email: string; subject: string; createdAt: string }[]>([]);

  useEffect(() => {
    const load = async () => {
      try {
        const usersSnap = await getDocs(collection(db, "users"));
        const leadsSnap = await getDocs(collection(db, "contactLeads"));
        setStats({ users: usersSnap.size, leads: leadsSnap.size });

        const recentSnap = await getDocs(query(collection(db, "contactLeads"), orderBy("createdAt", "desc"), limit(5)));
        setRecentLeads(recentSnap.docs.map((d) => d.data() as { name: string; email: string; subject: string; createdAt: string }));
      } catch {}
    };
    load();
  }, []);

  const CARDS = [
    { icon: Users, label: "Total Users", value: stats.users, color: "text-blue-400 bg-blue-400/10 border-blue-400/20" },
    { icon: FolderKanban, label: "Projects", value: PROJECTS.length, color: "text-orange-400 bg-orange-400/10 border-orange-400/20" },
    { icon: MessageSquare, label: "Contact Leads", value: stats.leads, color: "text-green-400 bg-green-400/10 border-green-400/20" },
    { icon: TrendingUp, label: "Testimonials", value: TESTIMONIALS.length, color: "text-purple-400 bg-purple-400/10 border-purple-400/20" },
  ];

  return (
    <motion.div variants={staggerContainer} initial="hidden" animate="visible">
      <motion.div variants={staggerItem} className="mb-8">
        <h1 className="font-display font-bold text-white text-2xl">Analytics Overview</h1>
        <p className="text-white/35 text-sm">Dashboard data and recent activity</p>
      </motion.div>

      <motion.div variants={staggerItem} className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {CARDS.map(({ icon: Icon, label, value, color }) => (
          <div key={label} className="glass rounded-2xl p-5 border border-white/07">
            <div className={`w-9 h-9 rounded-xl border flex items-center justify-center mb-4 ${color}`}>
              <Icon size={15} />
            </div>
            <div className="font-display font-bold text-white text-2xl mb-0.5">{value}</div>
            <p className="text-white/35 text-xs">{label}</p>
          </div>
        ))}
      </motion.div>

      <motion.div variants={staggerItem} className="glass rounded-2xl border border-white/07 p-6">
        <h2 className="font-display font-semibold text-white text-base mb-5">Recent Contact Leads</h2>
        {recentLeads.length === 0 ? (
          <p className="text-white/30 text-sm text-center py-6">No leads yet</p>
        ) : (
          <div className="space-y-3">
            {recentLeads.map((lead, i) => (
              <div key={i} className="flex items-center justify-between py-3 border-b border-white/05 last:border-0">
                <div>
                  <p className="text-white text-sm font-medium">{lead.name}</p>
                  <p className="text-white/35 text-xs">{lead.email} · {lead.subject}</p>
                </div>
                <span className="text-[10px] bg-orange-500/15 text-orange-400 border border-orange-500/25 rounded-full px-2.5 py-0.5">New</span>
              </div>
            ))}
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}
