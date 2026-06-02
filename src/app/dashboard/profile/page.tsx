"use client";
export const dynamic = "force-dynamic";

import { useState } from "react";
import { motion } from "framer-motion";
import { doc, updateDoc, serverTimestamp } from "firebase/firestore";
import { updateProfile } from "firebase/auth";
import { db } from "@/lib/firebase";
import { useAuth } from "@/components/layout/AuthProvider";
import { toast } from "sonner";
import { User, Save } from "lucide-react";

export default function ProfilePage() {
  const { user, userProfile } = useAuth();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    displayName: user?.displayName || "",
    bio: userProfile?.bio || "",
    website: userProfile?.website || "",
    location: userProfile?.location || "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setLoading(true);
    try {
      await updateProfile(user, { displayName: form.displayName });
      await updateDoc(doc(db, "users", user.uid), { ...form, updatedAt: serverTimestamp() });
      toast.success("Profile updated!");
    } catch {
      toast.error("Failed to update profile.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
      <h1 className="font-display font-bold text-white text-2xl mb-8">My Profile</h1>

      {/* Avatar */}
      <div className="glass rounded-2xl p-6 border border-white/07 mb-6">
        <div className="flex items-center gap-5">
          <div className="w-16 h-16 rounded-2xl bg-orange-500/15 border border-orange-500/25 flex items-center justify-center">
            <span className="font-display font-bold text-orange-400 text-2xl">
              {(form.displayName || user?.email || "U").charAt(0).toUpperCase()}
            </span>
          </div>
          <div>
            <h2 className="font-display font-semibold text-white text-lg">{form.displayName || "User"}</h2>
            <p className="text-white/35 text-sm">{user?.email}</p>
            <div className="flex items-center gap-2 mt-1">
              <div className={`w-1.5 h-1.5 rounded-full ${user?.emailVerified ? "bg-green-400" : "bg-yellow-400"}`} />
              <span className="text-white/30 text-xs">{user?.emailVerified ? "Email verified" : "Email not verified"}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Form */}
      <div className="glass rounded-2xl p-6 border border-white/07">
        <form onSubmit={handleSave} className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="text-white/40 text-xs font-medium block mb-2">Display Name</label>
              <input name="displayName" value={form.displayName} onChange={handleChange} className="form-input" />
            </div>
            <div>
              <label className="text-white/40 text-xs font-medium block mb-2">Location</label>
              <input name="location" value={form.location} onChange={handleChange} placeholder="City, Country" className="form-input" />
            </div>
          </div>
          <div>
            <label className="text-white/40 text-xs font-medium block mb-2">Website</label>
            <input name="website" value={form.website} onChange={handleChange} placeholder="https://yoursite.com" className="form-input" />
          </div>
          <div>
            <label className="text-white/40 text-xs font-medium block mb-2">Bio</label>
            <textarea name="bio" value={form.bio} onChange={handleChange} rows={4} placeholder="Tell us about yourself…" className="form-input resize-none" />
          </div>

          <div className="flex justify-end">
            <button type="submit" disabled={loading} className="btn-orange gap-2 disabled:opacity-60">
              {loading ? <span className="w-4 h-4 rounded-full border-2 border-white border-t-transparent animate-spin" /> : <Save size={14} />}
              Save Changes
            </button>
          </div>
        </form>
      </div>

      {/* Role badge */}
      <div className="mt-6 glass rounded-2xl p-5 border border-white/07">
        <p className="text-white/35 text-xs uppercase tracking-widest mb-2">Account Type</p>
        <div className="flex items-center gap-2">
          <User size={14} className="text-orange-400" />
          <span className="text-white font-medium text-sm capitalize">{userProfile?.role || "user"}</span>
        </div>
      </div>
    </motion.div>
  );
}
