"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { X, Menu, LogIn, LayoutDashboard } from "lucide-react";
import { useAuth } from "@/components/layout/AuthProvider";
import { NAV_LINKS } from "@/lib/data";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const { user } = useAuth();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <>
      <motion.nav
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
        className={cn(
          "fixed top-4 left-4 right-4 z-50 transition-all duration-500",
          scrolled ? "top-3" : "top-4"
        )}
      >
        <div
          className={cn(
            "mx-auto max-w-7xl rounded-2xl px-4 py-3 flex items-center justify-between transition-all duration-500",
            scrolled
              ? "glass border border-white/10 shadow-2xl"
              : "bg-[#111111]/90 border border-white/08"
          )}
        >
          {/* Logo pill */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-8 h-8 rounded-lg bg-orange-500 flex items-center justify-center font-display font-bold text-white text-sm shadow-[0_0_15px_rgba(249,115,22,0.4)] group-hover:shadow-[0_0_25px_rgba(249,115,22,0.6)] transition-shadow duration-300">
              A
            </div>
            <span className="font-display font-semibold text-white text-[15px] tracking-tight">
              Alex Rivera
            </span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "nav-link px-4 py-2 rounded-lg text-[13px] font-medium transition-all duration-200",
                  pathname === link.href
                    ? "text-orange-400 bg-orange-500/08"
                    : "text-white/55 hover:text-white hover:bg-white/05"
                )}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-3">
            {user ? (
              <Link href="/dashboard" className="btn-ghost text-[13px] py-2 px-4 gap-2">
                <LayoutDashboard size={14} />
                Dashboard
              </Link>
            ) : (
              <>
                <Link href="/login" className="nav-link text-[13px] font-medium px-3 py-2">
                  Sign in
                </Link>
                <Link href="/contact" className="btn-orange text-[13px] py-2.5 px-5">
                  Let&apos;s Talk
                  <span className="text-lg leading-none">→</span>
                </Link>
              </>
            )}
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden w-9 h-9 rounded-lg glass flex items-center justify-center border border-white/10 text-white transition-colors hover:border-orange-500/40"
          >
            {mobileOpen ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
            className="fixed inset-x-4 top-20 z-40 rounded-2xl glass-md border border-white/10 shadow-2xl p-6 md:hidden"
          >
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06, duration: 0.4 }}
                >
                  <Link
                    href={link.href}
                    className={cn(
                      "block py-3 px-4 rounded-xl text-sm font-medium transition-colors",
                      pathname === link.href
                        ? "text-orange-400 bg-orange-500/08"
                        : "text-white/65 hover:text-white hover:bg-white/05"
                    )}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              <div className="mt-4 pt-4 border-t border-white/08 flex flex-col gap-3">
                {user ? (
                  <Link href="/dashboard" className="btn-ghost justify-center text-sm">
                    <LayoutDashboard size={14} /> Dashboard
                  </Link>
                ) : (
                  <>
                    <Link href="/login" className="btn-ghost justify-center text-sm">
                      <LogIn size={14} /> Sign in
                    </Link>
                    <Link href="/contact" className="btn-orange justify-center text-sm">
                      Let&apos;s Talk →
                    </Link>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
