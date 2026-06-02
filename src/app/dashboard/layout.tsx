"use client";

import { useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { User, CreditCard, FileText, Heart, LifeBuoy, LogOut, LayoutDashboard, Shield } from "lucide-react";
import { useAuth } from "@/components/layout/AuthProvider";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

const NAV = [
  { href: "/dashboard", icon: LayoutDashboard, label: "Overview" },
  { href: "/dashboard/profile", icon: User, label: "Profile" },
  { href: "/dashboard/subscription", icon: CreditCard, label: "Subscription" },
  { href: "/dashboard/invoices", icon: FileText, label: "Invoices" },
  { href: "/dashboard/favorites", icon: Heart, label: "Saved Projects" },
  { href: "/dashboard/support", icon: LifeBuoy, label: "Support" },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { user, userProfile, loading, logout, isAdmin } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!loading && !user) router.push("/login");
  }, [user, loading, router]);

  const handleLogout = async () => {
    await logout();
    toast.success("Signed out");
    router.push("/");
  };

  if (loading || !user) {
    return (
      <div className="min-h-screen bg-[#080808] flex items-center justify-center">
        <div className="w-8 h-8 rounded-full border-2 border-orange-500 border-t-transparent animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#080808] flex">
      {/* Sidebar */}
      <motion.aside
        initial={{ x: -30, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="w-64 shrink-0 bg-[#0d0d0d] border-r border-white/06 flex flex-col py-6 px-4 fixed top-0 left-0 bottom-0 z-40"
      >
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 px-3 mb-8">
          <div className="w-8 h-8 rounded-lg bg-orange-500 flex items-center justify-center font-display font-bold text-white text-sm">A</div>
          <span className="font-display font-semibold text-white text-[15px]">Alex Rivera</span>
        </Link>

        {/* Nav */}
        <nav className="flex-1 space-y-1">
          {NAV.map(({ href, icon: Icon, label }) => (
            <Link key={href} href={href} className={cn("sidebar-item", pathname === href && "active")}>
              <Icon size={15} />
              {label}
            </Link>
          ))}

          {isAdmin && (
            <>
              <div className="my-3 border-t border-white/06" />
              <Link href="/admin" className={cn("sidebar-item text-orange-400/70 hover:text-orange-400", pathname.startsWith("/admin") && "active")}>
                <Shield size={15} />
                Admin Panel
              </Link>
            </>
          )}
        </nav>

        {/* User + logout */}
        <div className="border-t border-white/06 pt-4 mt-4">
          <div className="flex items-center gap-3 px-3 mb-3">
            <div className="w-8 h-8 rounded-full bg-orange-500/20 border border-orange-500/30 flex items-center justify-center text-orange-400 text-xs font-bold">
              {user.displayName?.charAt(0) ?? user.email?.charAt(0) ?? "U"}
            </div>
            <div className="overflow-hidden">
              <p className="text-white text-xs font-medium truncate">{user.displayName || "User"}</p>
              <p className="text-white/30 text-[10px] truncate">{user.email}</p>
            </div>
          </div>
          <button onClick={handleLogout} className="sidebar-item w-full text-left text-red-400/60 hover:text-red-400 hover:bg-red-500/05">
            <LogOut size={15} />
            Sign Out
          </button>
        </div>
      </motion.aside>

      {/* Main */}
      <main className="flex-1 ml-64 min-h-screen">
        <div className="max-w-4xl mx-auto px-8 py-10">
          {children}
        </div>
      </main>
    </div>
  );
}
