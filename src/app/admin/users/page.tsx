"use client";
export const dynamic = "force-dynamic";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { collection, getDocs, doc, updateDoc, orderBy, query } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { Users, Shield, UserX } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import type { UserProfile } from "@/types";

export default function AdminUsersPage() {
  const [users, setUsers] = useState<UserProfile[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const snap = await getDocs(query(collection(db, "users"), orderBy("createdAt", "desc")));
        setUsers(snap.docs.map((d) => d.data() as UserProfile));
      } catch {
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const toggleRole = async (uid: string, currentRole: string) => {
    const newRole = currentRole === "admin" ? "user" : "admin";
    try {
      await updateDoc(doc(db, "users", uid), { role: newRole });
      setUsers((u) => u.map((x) => x.uid === uid ? { ...x, role: newRole as "user" | "admin" } : x));
      toast.success(`Role updated to ${newRole}`);
    } catch {
      toast.error("Failed to update role");
    }
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
      <div className="mb-8">
        <h1 className="font-display font-bold text-white text-2xl">Users</h1>
        <p className="text-white/35 text-sm">{users.length} registered users</p>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-16">
          <div className="w-6 h-6 rounded-full border-2 border-orange-500 border-t-transparent animate-spin" />
        </div>
      ) : users.length === 0 ? (
        <div className="glass rounded-2xl p-12 border border-white/07 text-center">
          <Users size={36} className="text-white/20 mx-auto mb-4" />
          <p className="text-white/35 text-sm">No users yet</p>
        </div>
      ) : (
        <div className="glass rounded-2xl border border-white/07 overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/07">
                <th className="text-left text-[11px] text-white/30 uppercase tracking-widest px-5 py-4">User</th>
                <th className="text-left text-[11px] text-white/30 uppercase tracking-widest px-4 py-4 hidden sm:table-cell">Role</th>
                <th className="text-left text-[11px] text-white/30 uppercase tracking-widest px-4 py-4 hidden md:table-cell">Status</th>
                <th className="text-left text-[11px] text-white/30 uppercase tracking-widest px-4 py-4 hidden lg:table-cell">Joined</th>
                <th className="px-4 py-4" />
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.uid} className="border-b border-white/04 last:border-0 hover:bg-white/02 transition-colors">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-orange-500/15 border border-orange-500/25 flex items-center justify-center text-orange-400 text-xs font-bold shrink-0">
                        {(user.displayName || user.email || "U").charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <p className="text-white text-sm font-medium">{user.displayName || "No name"}</p>
                        <p className="text-white/35 text-xs">{user.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-4 hidden sm:table-cell">
                    <span className={cn(
                      "text-[11px] font-medium px-2.5 py-1 rounded-full border capitalize",
                      user.role === "admin"
                        ? "text-orange-400 bg-orange-400/10 border-orange-400/20"
                        : "text-white/40 bg-white/05 border-white/10"
                    )}>
                      {user.role}
                    </span>
                  </td>
                  <td className="px-4 py-4 hidden md:table-cell">
                    <div className="flex items-center gap-1.5">
                      <div className={cn("w-1.5 h-1.5 rounded-full", user.emailVerified ? "bg-green-400" : "bg-yellow-400")} />
                      <span className="text-white/40 text-xs">{user.emailVerified ? "Verified" : "Unverified"}</span>
                    </div>
                  </td>
                  <td className="px-4 py-4 hidden lg:table-cell">
                    <span className="text-white/30 text-xs">{user.createdAt ? new Date(user.createdAt).toLocaleDateString() : "—"}</span>
                  </td>
                  <td className="px-4 py-4">
                    <button
                      onClick={() => toggleRole(user.uid, user.role)}
                      className="flex items-center gap-1.5 text-xs text-white/30 hover:text-orange-400 transition-colors border border-white/08 rounded-lg px-2.5 py-1.5 hover:border-orange-500/30"
                    >
                      {user.role === "admin" ? <UserX size={11} /> : <Shield size={11} />}
                      {user.role === "admin" ? "Remove Admin" : "Make Admin"}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </motion.div>
  );
}
