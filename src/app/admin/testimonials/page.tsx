"use client";
export const dynamic = "force-dynamic";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { Star, Plus, Trash2, Edit } from "lucide-react";
import { toast } from "sonner";
import { TESTIMONIALS } from "@/lib/data";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "@/lib/firebase";
import type { Testimonial } from "@/types";

export default function AdminTestimonialsPage() {
  const [testimonials] = useState<Testimonial[]>(TESTIMONIALS);
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState({ name: "", role: "", company: "", content: "", rating: "5", avatar: "" });
  const [saving, setSaving] = useState(false);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await addDoc(collection(db, "testimonials"), {
        ...form,
        rating: parseInt(form.rating),
        avatar: form.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${form.name}`,
        featured: false,
        createdAt: serverTimestamp(),
      });
      toast.success("Testimonial added!");
      setShowAdd(false);
      setForm({ name: "", role: "", company: "", content: "", rating: "5", avatar: "" });
    } catch {
      toast.error("Failed to add testimonial");
    } finally {
      setSaving(false);
    }
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-display font-bold text-white text-2xl">Testimonials</h1>
          <p className="text-white/35 text-sm">{testimonials.length} client testimonials</p>
        </div>
        <button onClick={() => setShowAdd(!showAdd)} className="btn-orange text-sm gap-2">
          <Plus size={14} /> Add Testimonial
        </button>
      </div>

      {/* Add form */}
      {showAdd && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass rounded-2xl p-6 border border-orange-500/20 mb-6"
        >
          <h2 className="font-display font-semibold text-white text-base mb-5">New Testimonial</h2>
          <form onSubmit={handleAdd} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="text-white/40 text-xs font-medium block mb-2">Name *</label>
                <input value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} placeholder="John Doe" className="form-input" required />
              </div>
              <div>
                <label className="text-white/40 text-xs font-medium block mb-2">Role *</label>
                <input value={form.role} onChange={(e) => setForm((f) => ({ ...f, role: e.target.value }))} placeholder="CEO" className="form-input" required />
              </div>
              <div>
                <label className="text-white/40 text-xs font-medium block mb-2">Company *</label>
                <input value={form.company} onChange={(e) => setForm((f) => ({ ...f, company: e.target.value }))} placeholder="Acme Corp" className="form-input" required />
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
              <div className="sm:col-span-3">
                <label className="text-white/40 text-xs font-medium block mb-2">Content *</label>
                <textarea value={form.content} onChange={(e) => setForm((f) => ({ ...f, content: e.target.value }))} rows={3} placeholder="What did the client say…" className="form-input resize-none" required />
              </div>
              <div>
                <label className="text-white/40 text-xs font-medium block mb-2">Rating</label>
                <select value={form.rating} onChange={(e) => setForm((f) => ({ ...f, rating: e.target.value }))} className="form-input">
                  {[5, 4, 3, 2, 1].map((r) => <option key={r} value={r}>{r} ★</option>)}
                </select>
              </div>
            </div>
            <div className="flex gap-3 justify-end">
              <button type="button" onClick={() => setShowAdd(false)} className="btn-ghost text-sm">Cancel</button>
              <button type="submit" disabled={saving} className="btn-orange text-sm gap-2 disabled:opacity-60">
                {saving ? <span className="w-3 h-3 rounded-full border-2 border-white border-t-transparent animate-spin" /> : <Plus size={13} />}
                Save
              </button>
            </div>
          </form>
        </motion.div>
      )}

      {/* List */}
      <div className="space-y-3">
        {testimonials.map((t) => (
          <div key={t.id} className="glass rounded-xl border border-white/07 p-4 flex items-start gap-4">
            <div className="w-10 h-10 rounded-full overflow-hidden bg-white/10 shrink-0">
              <Image src={t.avatar} alt={t.name} width={40} height={40} />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1 flex-wrap">
                <p className="text-white text-sm font-semibold">{t.name}</p>
                <p className="text-white/35 text-xs">{t.role}, {t.company}</p>
                {t.featured && <span className="text-[10px] bg-orange-500/15 text-orange-400 border border-orange-500/25 rounded-full px-2 py-0.5">Featured</span>}
              </div>
              <div className="flex gap-0.5 mb-2">
                {[...Array(t.rating)].map((_, i) => <Star key={i} size={10} fill="#f97316" className="text-orange-500" />)}
              </div>
              <p className="text-white/45 text-sm line-clamp-2">{t.content}</p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button className="w-8 h-8 rounded-lg glass border border-white/07 flex items-center justify-center text-white/30 hover:text-orange-400 transition-colors">
                <Edit size={12} />
              </button>
              <button className="w-8 h-8 rounded-lg glass border border-white/07 flex items-center justify-center text-white/30 hover:text-red-400 transition-colors">
                <Trash2 size={12} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
