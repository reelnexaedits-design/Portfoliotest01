"use client";
export const dynamic = "force-dynamic";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Heart, ArrowUpRight } from "lucide-react";
import { useAuth } from "@/components/layout/AuthProvider";
import { PROJECTS } from "@/lib/data";

export default function FavoritesPage() {
  const { userProfile } = useAuth();
  const favorites = PROJECTS.filter((p) => userProfile?.favoriteProjects?.includes(p.id));

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
      <h1 className="font-display font-bold text-white text-2xl mb-8">Saved Projects</h1>

      {favorites.length === 0 ? (
        <div className="glass rounded-2xl p-12 border border-white/07 text-center">
          <Heart size={36} className="text-white/20 mx-auto mb-4" />
          <h2 className="font-display font-semibold text-white text-lg mb-2">No saved projects yet</h2>
          <p className="text-white/35 text-sm mb-6">Browse the portfolio and save projects you love</p>
          <Link href="/portfolio" className="btn-orange inline-flex">Browse Portfolio</Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {favorites.map((project) => (
            <Link key={project.id} href={`/portfolio/${project.slug}`} className="project-card group block glass rounded-2xl overflow-hidden border border-white/07">
              <div className="relative h-40 img-overlay">
                <Image src={project.coverImage} alt={project.title} fill className="object-cover" sizes="50vw" />
              </div>
              <div className="p-4 flex items-center justify-between">
                <div>
                  <h3 className="font-display font-semibold text-white text-sm group-hover:text-orange-300 transition-colors">{project.title}</h3>
                  <p className="text-white/35 text-xs mt-0.5 capitalize">{project.category.replace("-", " ")}</p>
                </div>
                <ArrowUpRight size={15} className="text-white/25 group-hover:text-orange-400 transition-colors" />
              </div>
            </Link>
          ))}
        </div>
      )}
    </motion.div>
  );
}
