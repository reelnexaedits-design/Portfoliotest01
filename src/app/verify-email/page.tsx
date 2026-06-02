"use client";
export const dynamic = "force-dynamic";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Mail, RefreshCw, CheckCircle, ArrowRight } from "lucide-react";
import { useAuth } from "@/components/layout/AuthProvider";
import { toast } from "sonner";

export default function VerifyEmailPage() {
  const { user, sendVerificationEmail, logout } = useAuth();
  const router = useRouter();
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [checking, setChecking] = useState(false);

  // Auto-redirect if already verified
  useEffect(() => {
    if (user?.emailVerified) {
      router.push("/dashboard");
    }
  }, [user, router]);

  const handleResend = async () => {
    setSending(true);
    try {
      await sendVerificationEmail();
      setSent(true);
      toast.success("Verification email sent!");
    } catch {
      toast.error("Could not send email. Please try again.");
    } finally {
      setSending(false);
    }
  };

  const handleCheckVerified = async () => {
    setChecking(true);
    try {
      await user?.reload();
      if (user?.emailVerified) {
        toast.success("Email verified! Redirecting…");
        router.push("/dashboard");
      } else {
        toast.error("Email not yet verified. Please check your inbox.");
      }
    } catch {
      toast.error("Could not check verification status.");
    } finally {
      setChecking(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#080808] flex items-center justify-center px-4 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-orange-500/04 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute inset-0 dot-bg opacity-15 pointer-events-none" />

      {/* Logo */}
      <Link href="/" className="absolute top-6 left-6 flex items-center gap-2.5">
        <div className="w-8 h-8 rounded-lg bg-orange-500 flex items-center justify-center font-display font-bold text-white text-sm">A</div>
        <span className="font-display font-semibold text-white text-[15px]">Alex Rivera</span>
      </Link>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-md"
      >
        <div className="glass rounded-3xl p-8 border border-white/08 shadow-2xl text-center">
          {/* Icon */}
          <div className="w-20 h-20 rounded-2xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center mx-auto mb-6">
            <Mail size={32} className="text-orange-400" />
          </div>

          <h1 className="font-display font-bold text-white text-3xl mb-3">Verify your email</h1>
          <p className="text-white/45 text-[15px] leading-relaxed mb-2">
            We&apos;ve sent a verification link to
          </p>
          <p className="text-orange-300 font-medium text-[15px] mb-8">
            {user?.email || "your email address"}
          </p>

          {/* Steps */}
          <div className="text-left space-y-3 mb-8 bg-white/03 rounded-2xl p-5 border border-white/06">
            {[
              "Open the email we sent you",
              "Click the verification link",
              "Return here and click \"I've verified\"",
            ].map((step, i) => (
              <div key={i} className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-full bg-orange-500/15 border border-orange-500/25 flex items-center justify-center shrink-0 mt-0.5">
                  <span className="text-orange-400 text-[10px] font-bold">{i + 1}</span>
                </div>
                <p className="text-white/55 text-sm">{step}</p>
              </div>
            ))}
          </div>

          {/* Actions */}
          <div className="flex flex-col gap-3">
            <button
              onClick={handleCheckVerified}
              disabled={checking}
              className="btn-orange w-full justify-center disabled:opacity-60"
            >
              {checking
                ? <span className="w-4 h-4 rounded-full border-2 border-white border-t-transparent animate-spin" />
                : <CheckCircle size={15} />}
              {checking ? "Checking…" : "I've Verified My Email"}
            </button>

            <button
              onClick={handleResend}
              disabled={sending || sent}
              className="btn-ghost w-full justify-center disabled:opacity-60"
            >
              {sending
                ? <span className="w-4 h-4 rounded-full border-2 border-white/40 border-t-white/60 animate-spin" />
                : <RefreshCw size={14} />}
              {sent ? "Email Sent!" : sending ? "Sending…" : "Resend Verification Email"}
            </button>
          </div>

          {/* Skip for now */}
          <div className="mt-6 pt-5 border-t border-white/07">
            <p className="text-white/25 text-xs mb-3">
              You can still use the dashboard without verifying, but some features may be limited.
            </p>
            <Link
              href="/dashboard"
              className="text-white/40 hover:text-white/70 text-sm inline-flex items-center gap-1.5 transition-colors"
            >
              Continue to Dashboard <ArrowRight size={12} />
            </Link>
          </div>

          {/* Wrong email */}
          <button
            onClick={async () => { await logout(); router.push("/signup"); }}
            className="mt-4 text-white/20 hover:text-white/40 text-xs transition-colors"
          >
            Wrong email? Sign up with a different address
          </button>
        </div>
      </motion.div>
    </main>
  );
}
