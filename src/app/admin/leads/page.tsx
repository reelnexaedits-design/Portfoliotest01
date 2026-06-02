"use client";
export const dynamic = "force-dynamic";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { collection, getDocs, doc, updateDoc, orderBy, query } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { Mail, Clock, CheckCheck, Archive } from "lucide-react";
import { toast } from "sonner";
import { formatDate, cn } from "@/lib/utils";

interface Lead {
  id: string;
  name: string;
  email: string;
  company?: string;
  subject: string;
  message: string;
  budget?: string;
  service?: string;
  status: "new" | "read" | "replied" | "archived";
  createdAt: { seconds: number } | string;
}

const statusConfig = {
  new: { label: "New", color: "text-orange-400 bg-orange-400/10 border-orange-400/20" },
  read: { label: "Read", color: "text-blue-400 bg-blue-400/10 border-blue-400/20" },
  replied: { label: "Replied", color: "text-green-400 bg-green-400/10 border-green-400/20" },
  archived: { label: "Archived", color: "text-white/30 bg-white/05 border-white/10" },
};

export default function AdminLeadsPage() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<Lead | null>(null);

  useEffect(() => {
    const load = async () => {
      try {
        const snap = await getDocs(query(collection(db, "contactLeads"), orderBy("createdAt", "desc")));
        setLeads(snap.docs.map((d) => ({ id: d.id, ...d.data() } as Lead)));
      } catch {
        // Firestore not set up yet — show empty state
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const updateStatus = async (id: string, status: Lead["status"]) => {
    try {
      await updateDoc(doc(db, "contactLeads", id), { status });
      setLeads((l) => l.map((x) => x.id === id ? { ...x, status } : x));
      if (selected?.id === id) setSelected((s) => s ? { ...s, status } : s);
      toast.success("Status updated");
    } catch {
      toast.error("Failed to update");
    }
  };

  const getDate = (ts: Lead["createdAt"]) => {
    if (!ts) return "";
    if (typeof ts === "string") return ts;
    return new Date(ts.seconds * 1000).toLocaleDateString();
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
      <div className="mb-8">
        <h1 className="font-display font-bold text-white text-2xl">Contact Leads</h1>
        <p className="text-white/35 text-sm">{leads.length} submissions total · {leads.filter((l) => l.status === "new").length} new</p>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-16">
          <div className="w-6 h-6 rounded-full border-2 border-orange-500 border-t-transparent animate-spin" />
        </div>
      ) : leads.length === 0 ? (
        <div className="glass rounded-2xl p-12 border border-white/07 text-center">
          <Mail size={36} className="text-white/20 mx-auto mb-4" />
          <p className="text-white/35 text-sm">No contact leads yet</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-5">
          {/* List */}
          <div className="lg:col-span-2 space-y-2">
            {leads.map((lead) => (
              <button
                key={lead.id}
                onClick={() => setSelected(lead)}
                className={cn(
                  "w-full text-left glass rounded-xl p-4 border transition-all duration-200",
                  selected?.id === lead.id ? "border-orange-500/30 bg-orange-500/05" : "border-white/07 hover:border-white/14"
                )}
              >
                <div className="flex items-start justify-between gap-2 mb-1">
                  <p className="text-white text-sm font-medium truncate">{lead.name}</p>
                  <span className={cn("text-[10px] font-medium px-2 py-0.5 rounded-full border shrink-0", statusConfig[lead.status].color)}>
                    {statusConfig[lead.status].label}
                  </span>
                </div>
                <p className="text-white/40 text-xs truncate mb-1">{lead.subject}</p>
                <p className="text-white/25 text-[11px]">{lead.email} · {getDate(lead.createdAt)}</p>
              </button>
            ))}
          </div>

          {/* Detail */}
          <div className="lg:col-span-3">
            {selected ? (
              <div className="glass rounded-2xl p-6 border border-white/07 sticky top-4">
                <div className="flex items-start justify-between mb-5">
                  <div>
                    <h2 className="font-display font-semibold text-white text-lg">{selected.name}</h2>
                    <p className="text-white/40 text-sm">{selected.email}</p>
                    {selected.company && <p className="text-white/30 text-xs mt-0.5">{selected.company}</p>}
                  </div>
                  <span className={cn("text-[11px] font-medium px-2.5 py-1 rounded-full border", statusConfig[selected.status].color)}>
                    {statusConfig[selected.status].label}
                  </span>
                </div>

                <div className="space-y-3 mb-5">
                  {[
                    { label: "Subject", value: selected.subject },
                    { label: "Budget", value: selected.budget || "Not specified" },
                    { label: "Service", value: selected.service || "Not specified" },
                    { label: "Date", value: getDate(selected.createdAt) },
                  ].map(({ label, value }) => (
                    <div key={label} className="flex gap-3">
                      <span className="text-white/30 text-xs w-16 shrink-0 pt-0.5">{label}</span>
                      <span className="text-white/70 text-sm">{value}</span>
                    </div>
                  ))}
                </div>

                <div className="bg-white/03 rounded-xl p-4 mb-5 border border-white/05">
                  <p className="text-white/30 text-xs mb-2 uppercase tracking-widest">Message</p>
                  <p className="text-white/65 text-sm leading-relaxed">{selected.message}</p>
                </div>

                <div className="flex flex-wrap gap-2">
                  <button onClick={() => updateStatus(selected.id, "read")} className="btn-ghost text-xs py-2 gap-1.5">
                    <Clock size={11} /> Mark Read
                  </button>
                  <button onClick={() => updateStatus(selected.id, "replied")} className="btn-orange text-xs py-2 gap-1.5">
                    <CheckCheck size={11} /> Mark Replied
                  </button>
                  <button onClick={() => updateStatus(selected.id, "archived")} className="btn-ghost text-xs py-2 gap-1.5 opacity-60">
                    <Archive size={11} /> Archive
                  </button>
                  <a href={`mailto:${selected.email}?subject=Re: ${selected.subject}`} className="btn-ghost text-xs py-2 gap-1.5">
                    <Mail size={11} /> Reply via Email
                  </a>
                </div>
              </div>
            ) : (
              <div className="glass rounded-2xl p-10 border border-white/07 text-center">
                <Mail size={28} className="text-white/20 mx-auto mb-3" />
                <p className="text-white/30 text-sm">Select a lead to view details</p>
              </div>
            )}
          </div>
        </div>
      )}
    </motion.div>
  );
}
