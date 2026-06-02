"use client";

import { useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { LayoutDashboard, FolderKanban, Star, Users, MessageSquare, BarChart2, LogOut, Tag } from "lucide-react";
import { useAuth } from "@/components/layout/AuthProvider";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

const ADMIN_NAV = [
  { href: "/admin", icon: BarChart2, label: "Analytics" },
  { href: "/admin/projects", icon: FolderKanban, label: "Projects" },
  { href: "/admin/testimonials", icon: Star, label: "Testimonials" },
  { href: "/admin/pricing-plans", icon: Tag, label: "Pricing Plans" },
  { href: "/admin/leads", icon: MessageSquare, label: "Contact Leads" },
  { href: "/admin/users", icon: Users, label: "Users" },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const { user, userProfile, loading, logout, isAdmin } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!loading && (!user || !isAdmin)) {
      toast.error("Admin access required");
      router.push("/dashboard");
    }
  }, [user, isAdmin, loading, router]);

  const handleLogout = async () => {
    await logout();
    router.push("/");
  };

  if (loading || !user || !isAdmin) {
    return (
      <div className="min-h-screen bg-[#080808] flex items-center justify-center">
        <div className="w-8 h-8 rounded-full border-2 border-orange-500 border-t-transparent animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#080808] flex">
      {/* Sidebar */}
      <aside className="w-60 shrink-0 bg-[#0a0a0a] border-r border-white/06 flex flex-col py-6 px-3 fixed top-0 left-0 bottom-0 z-40">
        <div className="flex items-center gap-2.5 px-3 mb-2">
          <div className="w-7 h-7 rounded-lg bg-orange-500 flex items-center justify-center font-display font-bold text-white text-xs">A</div>
          <span className="font-display font-semibold text-white text-sm">Admin Panel</span>
        </div>
        <Link href="/" className="text-white/25 text-[11px] px-3 mb-7 hover:text-white/50 transition-colors">← Back to site</Link>

        <nav className="flex-1 space-y-1">
          {ADMIN_NAV.map(({ href, icon: Icon, label }) => (
            <Link key={href} href={href} className={cn("sidebar-item text-sm", (pathname === href || (href !== "/admin" && pathname.startsWith(href))) && "active")}>
              <Icon size={14} />
              {label}
            </Link>
          ))}
        </nav>

        <div className="border-t border-white/06 pt-4">
          <div className="px-3 mb-3">
            <p className="text-white text-xs font-medium truncate">{user.displayName || "Admin"}</p>
            <p className="text-orange-400 text-[10px]">Administrator</p>
          </div>
          <button onClick={handleLogout} className="sidebar-item w-full text-left text-red-400/60 hover:text-red-400 hover:bg-red-500/05">
            <LogOut size={14} /> Sign Out
          </button>
        </div>
      </aside>

      <main className="flex-1 ml-60 min-h-screen">
        <div className="max-w-5xl mx-auto px-8 py-10">{children}</div>
      </main>
    </div>
  );
}
