"use client";
export const dynamic = "force-dynamic";

import { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Search, ArrowUpRight } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PROJECTS } from "@/lib/data";
import { cn, staggerContainer, staggerItem } from "@/lib/utils";

const CATEGORIES = [
  { id: "all", label: "All Work" },
  { id: "ui-ux", label: "UI/UX" },
  { id: "branding", label: "Branding" },
  { id: "fullstack", label: "Full Stack" },
  { id: "mobile", label: "Mobile" },
  { id: "web-design", label: "Web Design" },
  { id: "web-development", label: "Development" },
];

export default function PortfolioPage() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    return PROJECTS.filter((p) => {
      const matchCat = activeCategory === "all" || p.category === activeCategory;
      const matchSearch =
        !search ||
        p.title.toLowerCase().includes(search.toLowerCase()) ||
        p.tags.some((t) => t.toLowerCase().includes(search.toLowerCase()));
      return matchCat && matchSearch && p.status === "published";
    });
  }, [activeCategory, search]);

  return (
    <main className="min-h-screen bg-[#080808]">
      <Navbar />

      {/* Hero */}
      <section className="pt-36 pb-16 px-6 max-w-7xl mx-auto lg:px-8">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}>
          <p className="text-orange-400 text-xs font-semibold tracking-[0.2em] uppercase mb-4">Portfolio</p>
          <h1 className="section-title text-white mb-4">
            Selected <span className="text-gradient">Work</span>
          </h1>
          <p className="text-white/40 text-[15px] max-w-md leading-relaxed">
            A curated collection of projects spanning brand identity, UI/UX design, web development, and digital experiences.
          </p>
        </motion.div>
      </section>

      {/* Filters + Search */}
      <section className="sticky top-20 z-30 bg-[#080808]/90 backdrop-blur-xl border-b border-white/06 py-4 px-6">
        <div className="max-w-7xl mx-auto lg:px-8 flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
          {/* Categories */}
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={cn("filter-pill", activeCategory === cat.id && "active")}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Search */}
          <div className="relative">
            <Search size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/30" />
            <input
              type="text"
              placeholder="Search projects…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="form-input pl-9 text-sm w-56 py-2.5"
            />
          </div>
        </div>
      </section>

      {/* Grid */}
      <section className="py-16 px-6 max-w-7xl mx-auto lg:px-8">
        <AnimatePresence mode="wait">
          {filtered.length === 0 ? (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-center py-24"
            >
              <p className="text-white/25 text-lg">No projects match your filters.</p>
              <button onClick={() => { setActiveCategory("all"); setSearch(""); }} className="btn-ghost text-sm mt-4 mx-auto">
                Clear filters
              </button>
            </motion.div>
          ) : (
            <motion.div
              key="grid"
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
            >
              {filtered.map((project) => (
                <motion.div key={project.id} variants={staggerItem} layout>
                  <Link href={`/portfolio/${project.slug}`} className="project-card group block rounded-2xl overflow-hidden bg-[#111111] border border-white/07">
                    <div className="relative h-52 overflow-hidden">
                      <Image
                        src={project.coverImage}
                        alt={project.title}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#111] via-transparent to-transparent" />
                      <div className="absolute top-3 left-3 glass-orange rounded-full px-2.5 py-1 text-[10px] font-medium text-orange-300 capitalize">
                        {project.category.replace("-", " ")}
                      </div>
                      <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-all duration-300 -translate-y-2 group-hover:translate-y-0">
                        <div className="w-8 h-8 rounded-full glass border border-white/15 flex items-center justify-center">
                          <ArrowUpRight size={13} className="text-white" />
                        </div>
                      </div>
                      {project.featured && (
                        <div className="absolute bottom-3 right-3 bg-orange-500/90 rounded-full px-2.5 py-0.5 text-[10px] font-bold text-white">
                          Featured
                        </div>
                      )}
                    </div>
                    <div className="p-5">
                      <h3 className="font-display font-semibold text-white text-[17px] mb-1.5 group-hover:text-orange-100 transition-colors duration-200">
                        {project.title}
                      </h3>
                      <p className="text-white/40 text-sm leading-relaxed line-clamp-2 mb-4">{project.description}</p>
                      <div className="flex items-center justify-between">
                        <div className="flex gap-1.5 flex-wrap">
                          {project.tags.slice(0, 2).map((tag) => (
                            <span key={tag} className="text-[11px] text-white/30 bg-white/05 rounded-full px-2.5 py-0.5">{tag}</span>
                          ))}
                        </div>
                        {project.year && <span className="text-white/20 text-xs">{project.year}</span>}
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      <Footer />
    </main>
  );
}
