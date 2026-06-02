"use client";
export const dynamic = "force-dynamic";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, Mail, MessageSquare } from "lucide-react";
import { toast } from "sonner";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { useAuth } from "@/components/layout/AuthProvider";

const TOPICS = ["Billing & Payments", "Technical Issue", "Project Inquiry", "Refund Request", "Other"];

export default function SupportPage() {
  const { user } = useAuth();
  const [form, setForm] = useState({ subject: "", topic: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await addDoc(collection(db, "supportTickets"), {
        ...form,
        userId: user?.uid,
        email: user?.email,
        status: "open",
        createdAt: serverTimestamp(),
      });
      setDone(true);
      toast.success("Support ticket submitted! We'll respond within 24 hours.");
    } catch {
      toast.error("Failed to submit. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
      <h1 className="font-display font-bold text-white text-2xl mb-2">Support</h1>
      <p className="text-white/35 text-sm mb-8">We typically respond within 24 hours on business days.</p>

      <div className="grid sm:grid-cols-2 gap-4 mb-8">
        {[
          { icon: Mail, title: "Email Support", desc: "hello@alexrivera.design", sub: "Available Mon–Fri" },
          { icon: MessageSquare, title: "Response Time", desc: "Under 24 hours", sub: "Usually much faster" },
        ].map(({ icon: Icon, title, desc, sub }) => (
          <div key={title} className="glass rounded-2xl p-5 border border-white/07">
            <div className="w-10 h-10 rounded-xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center mb-3">
              <Icon size={16} className="text-orange-400" />
            </div>
            <p className="text-white font-semibold text-sm mb-0.5">{title}</p>
            <p className="text-white/55 text-sm">{desc}</p>
            <p className="text-white/25 text-xs mt-1">{sub}</p>
          </div>
        ))}
      </div>

      {done ? (
        <div className="glass rounded-2xl p-10 border border-white/07 text-center">
          <div className="w-14 h-14 rounded-full bg-green-500/10 border border-green-500/25 flex items-center justify-center mx-auto mb-4">
            <span className="text-green-400 text-xl">✓</span>
          </div>
          <h2 className="font-display font-bold text-white text-lg mb-2">Ticket Submitted</h2>
          <p className="text-white/40 text-sm">We&apos;ll reply to <span className="text-white">{user?.email}</span> within 24 hours.</p>
        </div>
      ) : (
        <div className="glass rounded-2xl p-6 border border-white/07">
          <h2 className="font-display font-semibold text-white text-lg mb-5">Send a Message</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="text-white/40 text-xs font-medium block mb-2">Topic</label>
                <select name="topic" value={form.topic} onChange={(e) => setForm((f) => ({ ...f, topic: e.target.value }))} className="form-input" required>
                  <option value="">Select a topic</option>
                  {TOPICS.map((t) => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>
              <div>
                <label className="text-white/40 text-xs font-medium block mb-2">Subject</label>
                <input value={form.subject} onChange={(e) => setForm((f) => ({ ...f, subject: e.target.value }))} placeholder="Brief description" className="form-input" required />
              </div>
            </div>
            <div>
              <label className="text-white/40 text-xs font-medium block mb-2">Message</label>
              <textarea value={form.message} onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))} rows={5} placeholder="Describe your issue in detail…" className="form-input resize-none" required />
            </div>
            <div className="flex justify-end">
              <button type="submit" disabled={loading} className="btn-orange gap-2 disabled:opacity-60">
                {loading ? <span className="w-4 h-4 rounded-full border-2 border-white border-t-transparent animate-spin" /> : <Send size={14} />}
                Send Message
              </button>
            </div>
          </form>
        </div>
      )}
    </motion.div>
  );
}
