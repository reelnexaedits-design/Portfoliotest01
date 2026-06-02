"use client";
export const dynamic = "force-dynamic";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { collection, getDocs, deleteDoc, doc, orderBy, query } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { Plus, Trash2, Edit, Eye } from "lucide-react";
import { toast } from "sonner";
import { PROJECTS } from "@/lib/data";
import Link from "next/link";
import type { Project } from "@/types";
import { cn } from "@/lib/utils";

export default function AdminProjectsPage() {
  const [projects, setProjects] = useState<Project[]>(PROJECTS as Project[]);
  const [loading, setLoading] = useState(false);
  const [deleting, setDeleting] = useState<string | null>(null);

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this project?")) return;
    setDeleting(id);
    try {
      await deleteDoc(doc(db, "projects", id));
      setProjects((p) => p.filter((x) => x.id !== id));
      toast.success("Project deleted");
    } catch {
      toast.error("Failed to delete");
    } finally {
      setDeleting(null);
    }
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-display font-bold text-white text-2xl">Projects</h1>
          <p className="text-white/35 text-sm">{projects.length} total projects</p>
        </div>
        <Link href="/admin/projects/new" className="btn-orange text-sm gap-2">
          <Plus size={14} /> Add Project
        </Link>
      </div>

      <div className="space-y-3">
        {projects.map((project) => (
          <div key={project.id} className="glass rounded-xl border border-white/07 p-4 flex items-center gap-4 hover:border-white/12 transition-all duration-200">
            <div className="relative w-14 h-14 rounded-lg overflow-hidden shrink-0 border border-white/07">
              <Image src={project.coverImage} alt={project.title} fill className="object-cover" sizes="56px" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-0.5">
                <h3 className="font-display font-semibold text-white text-sm truncate">{project.title}</h3>
                <span className={cn("text-[10px] font-medium px-2 py-0.5 rounded-full border", project.status === "published" ? "text-green-400 bg-green-400/10 border-green-400/20" : "text-yellow-400 bg-yellow-400/10 border-yellow-400/20")}>
                  {project.status}
                </span>
                {project.featured && <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-orange-500/15 text-orange-400 border border-orange-500/25">Featured</span>}
              </div>
              <p className="text-white/35 text-xs capitalize">{project.category.replace("-", " ")} · {project.year}</p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <Link href={`/portfolio/${project.slug}`} className="w-8 h-8 rounded-lg glass border border-white/07 flex items-center justify-center text-white/35 hover:text-white transition-colors">
                <Eye size={13} />
              </Link>
              <Link href={`/admin/projects/${project.id}`} className="w-8 h-8 rounded-lg glass border border-white/07 flex items-center justify-center text-white/35 hover:text-orange-400 transition-colors">
                <Edit size={13} />
              </Link>
              <button onClick={() => handleDelete(project.id)} disabled={deleting === project.id} className="w-8 h-8 rounded-lg glass border border-white/07 flex items-center justify-center text-white/35 hover:text-red-400 transition-colors disabled:opacity-40">
                {deleting === project.id ? <span className="w-3 h-3 rounded-full border border-red-400 border-t-transparent animate-spin" /> : <Trash2 size={13} />}
              </button>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
