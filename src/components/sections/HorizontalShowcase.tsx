"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS } from "@/lib/data";

export function HorizontalShowcase() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const x = useTransform(
    scrollYProgress,
    [0, 1],
    ["0%", `-${(PROJECTS.length - 1.5) * 33.3}%`]
  );

  return (
    <section ref={containerRef} className="relative h-[400vh]">
      {/* Sticky viewport */}
      <div className="sticky top-0 h-screen overflow-hidden flex flex-col justify-center">
        {/* Header */}
        <div className="px-6 lg:px-14 mb-10 flex items-end justify-between">
          <div>
            <p className="text-orange-400 text-xs font-semibold tracking-[0.2em] uppercase mb-3">All Projects</p>
            <h2 className="font-display font-bold text-white text-4xl md:text-5xl tracking-tight">
              Scroll to Explore
            </h2>
          </div>
          <Link href="/portfolio" className="btn-ghost text-sm hidden md:inline-flex gap-2 shrink-0">
            View All
          </Link>
        </div>

        {/* Horizontal track */}
        <div className="overflow-hidden">
          <motion.div
            style={{ x }}
            className="flex gap-5 pl-6 lg:pl-14 will-change-transform"
          >
            {PROJECTS.map((project, i) => (
              <Link
                key={project.id}
                href={`/portfolio/${project.slug}`}
                className="group relative shrink-0 rounded-3xl overflow-hidden border border-white/08 bg-[#111]"
                style={{ width: "min(480px, 80vw)", height: "380px" }}
              >
                {/* Image */}
                <div className="absolute inset-0">
                  <Image
                    src={project.coverImage}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="480px"
                    priority={i < 2}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                </div>

                {/* Content overlay */}
                <div className="absolute inset-0 p-7 flex flex-col justify-between">
                  {/* Top row */}
                  <div className="flex items-center justify-between">
                    <span className="glass-orange rounded-full px-3 py-1 text-[11px] font-medium text-orange-300 capitalize">
                      {project.category.replace("-", " ")}
                    </span>
                    <div className="w-9 h-9 rounded-full glass border border-white/15 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 -translate-y-2 group-hover:translate-y-0">
                      <ArrowUpRight size={14} className="text-white" />
                    </div>
                  </div>

                  {/* Bottom row */}
                  <div>
                    <p className="text-white/50 text-xs mb-1.5">{project.year}</p>
                    <h3 className="font-display font-bold text-white text-xl leading-tight mb-2">
                      {project.title}
                    </h3>
                    <p className="text-white/50 text-sm line-clamp-2">{project.description}</p>

                    {/* Tags */}
                    <div className="flex gap-1.5 mt-3 flex-wrap">
                      {project.tags.slice(0, 3).map((tag) => (
                        <span key={tag} className="text-[11px] text-white/30 bg-white/08 rounded-full px-2.5 py-0.5">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Hover shimmer */}
                <div className="absolute inset-0 bg-gradient-to-br from-orange-500/0 to-orange-500/05 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              </Link>
            ))}
          </motion.div>
        </div>

        {/* Scroll progress bar */}
        <div className="px-6 lg:px-14 mt-8">
          <div className="w-full h-px bg-white/06 rounded-full overflow-hidden max-w-xs">
            <motion.div
              className="h-full bg-orange-500 rounded-full origin-left"
              style={{ scaleX: scrollYProgress }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
