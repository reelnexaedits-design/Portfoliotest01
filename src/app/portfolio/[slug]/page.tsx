"use client";

import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, ExternalLink, Github } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PROJECTS } from "@/lib/data";
import { staggerContainer, staggerItem } from "@/lib/utils";
import { CTASection } from "@/components/sections/CTASection";

export default function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const project = PROJECTS.find((p) => p.slug === slug);
  const related = PROJECTS.filter((p) => p.id !== project?.id && p.category === project?.category).slice(0, 3);

  if (!project) {
    return (
      <main className="min-h-screen bg-[#080808] flex items-center justify-center">
        <div className="text-center">
          <p className="text-white/40 text-lg mb-4">Project not found</p>
          <Link href="/portfolio" className="btn-orange">Back to Portfolio</Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#080808]">
      <Navbar />
      <div className="relative h-[55vh] min-h-[400px] mt-0">
        <Image src={project.coverImage} alt={project.title} fill className="object-cover" priority sizes="100vw" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#080808]/60 via-transparent to-[#080808]" />
      </div>

      <div className="max-w-5xl mx-auto px-6 lg:px-8 -mt-24 relative z-10 pb-24">
        <Link href="/portfolio" className="inline-flex items-center gap-2 text-white/40 hover:text-white text-sm mb-8 transition-colors duration-200 group">
          <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
          Back to Portfolio
        </Link>

        <motion.div variants={staggerContainer} initial="hidden" animate="visible">
          <motion.div variants={staggerItem} className="flex items-center gap-3 mb-5">
            <span className="glass-orange rounded-full px-3 py-1 text-xs font-medium text-orange-300 capitalize">
              {project.category.replace("-", " ")}
            </span>
            {project.year && <span className="text-white/30 text-sm">{project.year}</span>}
          </motion.div>

          <motion.h1 variants={staggerItem} className="font-display font-bold text-white text-4xl md:text-6xl tracking-tight leading-tight mb-6">
            {project.title}
          </motion.h1>

          <motion.div variants={staggerItem} className="grid grid-cols-2 md:grid-cols-4 gap-6 py-8 border-y border-white/07 mb-10">
            {[
              { label: "Client", value: project.client || "Personal" },
              { label: "Category", value: project.category.replace("-", " ") },
              { label: "Year", value: project.year?.toString() || "2024" },
              { label: "Status", value: project.status },
            ].map(({ label, value }) => (
              <div key={label}>
                <p className="text-white/30 text-xs uppercase tracking-widest mb-1">{label}</p>
                <p className="text-white font-medium text-sm capitalize">{value}</p>
              </div>
            ))}
          </motion.div>

          <motion.div variants={staggerItem} className="grid md:grid-cols-3 gap-10 mb-12">
            <div className="md:col-span-2">
              <h2 className="font-display font-semibold text-white text-2xl mb-4">Overview</h2>
              <p className="text-white/55 text-[15px] leading-relaxed">{project.longDescription || project.description}</p>
            </div>
            <div>
              {project.techStack && (
                <div className="mb-6">
                  <h3 className="font-display font-semibold text-white text-sm mb-4 uppercase tracking-widest">Tech Stack</h3>
                  <div className="flex flex-wrap gap-2">
                    {project.techStack.map((tech) => (
                      <span key={tech} className="text-xs text-orange-300 bg-orange-500/10 border border-orange-500/20 rounded-full px-3 py-1">{tech}</span>
                    ))}
                  </div>
                </div>
              )}
              <div className="mb-6">
                <h3 className="font-display font-semibold text-white text-sm mb-4 uppercase tracking-widest">Tags</h3>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span key={tag} className="text-xs text-white/40 bg-white/05 rounded-full px-3 py-1">{tag}</span>
                  ))}
                </div>
              </div>
              <div className="flex flex-col gap-2">
                {project.liveUrl && (
                  <a href={project.liveUrl} target="_blank" rel="noreferrer" className="btn-orange text-sm w-full justify-center">
                    <ExternalLink size={13} /> View Live
                  </a>
                )}
                {project.githubUrl && (
                  <a href={project.githubUrl} target="_blank" rel="noreferrer" className="btn-ghost text-sm w-full justify-center">
                    <Github size={13} /> GitHub
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>

        {related.length > 0 && (
          <div>
            <h2 className="font-display font-bold text-white text-2xl mb-8">Related Projects</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {related.map((p) => (
                <Link key={p.id} href={`/portfolio/${p.slug}`} className="project-card group block rounded-2xl overflow-hidden bg-[#111111] border border-white/07">
                  <div className="relative h-40 img-overlay">
                    <Image src={p.coverImage} alt={p.title} fill className="object-cover" sizes="33vw" />
                  </div>
                  <div className="p-4">
                    <h3 className="font-display font-semibold text-white text-sm group-hover:text-orange-300 transition-colors">{p.title}</h3>
                    <p className="text-white/35 text-xs mt-1 line-clamp-2">{p.description}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>

      <CTASection />
      <Footer />
    </main>
  );
}
