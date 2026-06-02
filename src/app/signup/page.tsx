"use client";
export const dynamic = "force-dynamic";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Eye, EyeOff, Mail, Lock, User } from "lucide-react";
import { useAuth } from "@/components/layout/AuthProvider";
import { toast } from "sonner";

export default function SignupPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const { signUp, signInWithGoogle } = useAuth();
  const router = useRouter();

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password.length < 6) { toast.error("Password must be at least 6 characters"); return; }
    setLoading(true);
    try {
      await signUp(email, password, name);
      toast.success("Account created! Please verify your email.");
      router.push("/dashboard");
    } catch (err: unknown) {
      const msg = (err as { message?: string })?.message || "";
      toast.error(msg.includes("email-already-in-use") ? "This email is already registered" : "Sign up failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogle = async () => {
    setGoogleLoading(true);
    try {
      await signInWithGoogle();
      toast.success("Welcome!");
      router.push("/dashboard");
    } catch {
      toast.error("Google sign in failed.");
    } finally {
      setGoogleLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#080808] flex items-center justify-center px-4 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-orange-500/04 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute inset-0 dot-bg opacity-15 pointer-events-none" />

      <Link href="/" className="absolute top-6 left-6 flex items-center gap-2.5">
        <div className="w-8 h-8 rounded-lg bg-orange-500 flex items-center justify-center font-display font-bold text-white text-sm">A</div>
        <span className="font-display font-semibold text-white text-[15px]">Alex Rivera</span>
      </Link>

      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="w-full max-w-md">
        <div className="glass rounded-3xl p-8 border border-white/08 shadow-2xl">
          <h1 className="font-display font-bold text-white text-3xl mb-2">Create account</h1>
          <p className="text-white/40 text-sm mb-8">Join to save favourites, manage subscriptions, and more</p>

          <button onClick={handleGoogle} disabled={googleLoading} className="w-full flex items-center justify-center gap-3 py-3 rounded-xl border border-white/10 bg-white/04 text-white text-sm font-medium hover:bg-white/08 hover:border-white/20 transition-all duration-250 mb-5 disabled:opacity-60">
            {googleLoading ? <span className="w-4 h-4 rounded-full border-2 border-white/40 border-t-white animate-spin" /> : <svg width="18" height="18" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>}
            Continue with Google
          </button>

          <div className="flex items-center gap-3 mb-5">
            <div className="flex-1 h-px bg-white/07" />
            <span className="text-white/25 text-xs">or</span>
            <div className="flex-1 h-px bg-white/07" />
          </div>

          <form onSubmit={handleSignup} className="space-y-4">
            <div>
              <label className="text-white/40 text-xs font-medium block mb-2">Full Name</label>
              <div className="relative">
                <User size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/25" />
                <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Alex Smith" className="form-input pl-10" required />
              </div>
            </div>
            <div>
              <label className="text-white/40 text-xs font-medium block mb-2">Email</label>
              <div className="relative">
                <Mail size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/25" />
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" className="form-input pl-10" required />
              </div>
            </div>
            <div>
              <label className="text-white/40 text-xs font-medium block mb-2">Password</label>
              <div className="relative">
                <Lock size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/25" />
                <input type={showPass ? "text" : "password"} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Min. 6 characters" className="form-input pl-10 pr-11" required />
                <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-4 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/60 transition-colors">
                  {showPass ? <EyeOff size={14} /> : <Eye size={14} />}
                </button>
              </div>
            </div>
            <button type="submit" disabled={loading} className="btn-orange w-full justify-center mt-2 disabled:opacity-60">
              {loading ? <span className="w-4 h-4 rounded-full border-2 border-white border-t-transparent animate-spin" /> : "Create Account →"}
            </button>
          </form>

          <p className="text-center text-white/30 text-sm mt-6">
            Already have an account?{" "}
            <Link href="/login" className="text-orange-400 hover:text-orange-300 font-medium transition-colors">Sign in</Link>
          </p>
        </div>
      </motion.div>
    </main>
  );
}
