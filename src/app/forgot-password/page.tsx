"use client";
export const dynamic = "force-dynamic";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Mail, ArrowLeft } from "lucide-react";
import { useAuth } from "@/components/layout/AuthProvider";
import { toast } from "sonner";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const { resetPassword } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await resetPassword(email);
      setSent(true);
      toast.success("Reset email sent!");
    } catch {
      toast.error("Could not send reset email. Check the address and try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#080808] flex items-center justify-center px-4 relative overflow-hidden">
      <div className="absolute inset-0 dot-bg opacity-15 pointer-events-none" />

      <Link href="/" className="absolute top-6 left-6 flex items-center gap-2.5">
        <div className="w-8 h-8 rounded-lg bg-orange-500 flex items-center justify-center font-display font-bold text-white text-sm">A</div>
        <span className="font-display font-semibold text-white text-[15px]">Alex Rivera</span>
      </Link>

      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="w-full max-w-md">
        <div className="glass rounded-3xl p-8 border border-white/08">
          <Link href="/login" className="inline-flex items-center gap-2 text-white/35 hover:text-white text-sm mb-6 transition-colors group">
            <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" /> Back to Sign in
          </Link>

          {sent ? (
            <div className="text-center py-6">
              <div className="w-16 h-16 rounded-full bg-orange-500/15 border border-orange-500/30 flex items-center justify-center mx-auto mb-5">
                <Mail size={24} className="text-orange-400" />
              </div>
              <h2 className="font-display font-bold text-white text-2xl mb-2">Check your email</h2>
              <p className="text-white/40 text-sm mb-6">We sent a password reset link to <span className="text-white/70">{email}</span></p>
              <Link href="/login" className="btn-orange justify-center w-full">Back to Sign in</Link>
            </div>
          ) : (
            <>
              <h1 className="font-display font-bold text-white text-3xl mb-2">Reset password</h1>
              <p className="text-white/40 text-sm mb-8">Enter your email and we&apos;ll send a reset link</p>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="text-white/40 text-xs font-medium block mb-2">Email Address</label>
                  <div className="relative">
                    <Mail size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/25" />
                    <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" className="form-input pl-10" required />
                  </div>
                </div>
                <button type="submit" disabled={loading} className="btn-orange w-full justify-center disabled:opacity-60">
                  {loading ? <span className="w-4 h-4 rounded-full border-2 border-white border-t-transparent animate-spin" /> : "Send Reset Link →"}
                </button>
              </form>
            </>
          )}
        </div>
      </motion.div>
    </main>
  );
}
