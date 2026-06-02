"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { PROJECTS } from "@/lib/data";
import { staggerContainer, staggerItem } from "@/lib/utils";

export function FeaturedProjects() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const featured = PROJECTS.filter((p) => p.featured).slice(0, 3);

  return (
    <section className="relative py-28 md:py-36 bg-[#080808] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6"
        >
          <div>
            <p className="text-orange-400 text-xs font-semibold tracking-[0.2em] uppercase mb-4">Selected Work</p>
            <h2 className="section-title text-white">
              Featured <span className="text-gradient">Projects</span>
            </h2>
          </div>
          <Link href="/portfolio" className="btn-ghost text-sm w-fit gap-2 shrink-0">
            View All Projects <ArrowRight size={14} />
          </Link>
        </motion.div>

        {/* Project grid — large first, then 2 smaller */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid grid-cols-1 lg:grid-cols-3 gap-4"
        >
          {/* Large featured card */}
          <motion.div variants={staggerItem} className="lg:col-span-2">
            <ProjectCard project={featured[0]} large />
          </motion.div>

          {/* Right column */}
          <div className="flex flex-col gap-4">
            {featured.slice(1).map((project) => (
              <motion.div key={project.id} variants={staggerItem} className="flex-1">
                <ProjectCard project={project} />
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function ProjectCard({ project, large = false }: { project: typeof PROJECTS[0]; large?: boolean }) {
  return (
    <Link href={`/portfolio/${project.slug}`} className="project-card group block relative rounded-2xl overflow-hidden bg-[#111111] border border-white/07 h-full min-h-[260px]">
      {/* Image */}
      <div className={`relative overflow-hidden ${large ? "h-[320px] md:h-[420px]" : "h-[200px]"}`}>
        <Image
          src={project.coverImage}
          alt={project.title}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-107"
          sizes={large ? "(max-width: 768px) 100vw, 66vw" : "33vw"}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-transparent to-transparent" />

        {/* Arrow icon */}
        <div className="absolute top-4 right-4 w-9 h-9 rounded-full glass border border-white/15 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 -translate-y-2 group-hover:translate-y-0">
          <ArrowUpRight size={14} className="text-white" />
        </div>

        {/* Category badge */}
        <div className="absolute top-4 left-4 glass-orange rounded-full px-3 py-1 text-[11px] font-medium text-orange-300 capitalize">
          {project.category.replace("-", " ")}
        </div>
      </div>

      {/* Info */}
      <div className="p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="font-display font-semibold text-white text-lg leading-tight mb-1.5 group-hover:text-orange-100 transition-colors duration-250">
              {project.title}
            </h3>
            <p className="text-white/40 text-sm leading-relaxed line-clamp-2">{project.description}</p>
          </div>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mt-4">
          {project.tags.slice(0, 3).map((tag) => (
            <span key={tag} className="text-[11px] text-white/30 bg-white/05 rounded-full px-2.5 py-1">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}
