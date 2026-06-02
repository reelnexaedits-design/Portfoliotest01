"use client";
export const dynamic = "force-dynamic";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { ArrowRight, Award, Briefcase, GraduationCap } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SKILLS, STATS } from "@/lib/data";
import { staggerContainer, staggerItem } from "@/lib/utils";
import { useEffect, useState } from "react";

function SkillBar({ name, level, delay = 0 }: { name: string; level: number; delay?: number }) {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.5 });
  const [width, setWidth] = useState(0);
  useEffect(() => {
    if (inView) setTimeout(() => setWidth(level), delay * 1000);
  }, [inView, level, delay]);

  return (
    <div ref={ref} className="mb-6">
      <div className="flex justify-between items-center mb-2">
        <span className="text-white/70 text-sm font-medium">{name}</span>
        <span className="text-orange-400 text-sm font-display font-bold">{level}%</span>
      </div>
      <div className="skill-bar">
        <div className="skill-fill" style={{ width: `${width}%`, transition: `width 1.4s cubic-bezier(0.16,1,0.3,1) ${delay * 0.2}s` }} />
      </div>
    </div>
  );
}

const EXPERIENCE = [
  { year: "2022–Now", role: "Lead Brand & UI/UX Designer", company: "Freelance / Remote", desc: "Working with global startups and agencies to craft digital brands and products." },
  { year: "2020–2022", role: "Senior UI/UX Designer", company: "Forge Studio, London", desc: "Led design for 30+ client projects across fintech, healthtech, and e-commerce verticals." },
  { year: "2018–2020", role: "Brand Designer", company: "NovaBrand Agency", desc: "Created visual identities and marketing collateral for 50+ brands across Europe." },
  { year: "2016–2018", role: "Junior Designer", company: "PixelCraft Digital", desc: "Started career designing UI components, icons, and brand assets for digital products." },
];

const ACHIEVEMENTS = [
  { icon: Award, title: "Awwwards Site of the Day", year: "2023", desc: "Recognized for excellence in web design and animation." },
  { icon: Award, title: "CSS Design Awards — Best UI", year: "2023", desc: "Best user interface award for Obsidian Finance redesign." },
  { icon: Award, title: "Dribbble Top Designer", year: "2022", desc: "Ranked among top 50 UI designers globally on Dribbble." },
  { icon: GraduationCap, title: "B.A. Graphic Design", year: "2016", desc: "University of the Arts London — First Class Honours." },
];

export default function AboutPage() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <main className="min-h-screen bg-[#080808]">
      <Navbar />

      {/* Hero */}
      <section className="pt-36 pb-20 px-6 max-w-7xl mx-auto lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}>
            <p className="text-orange-400 text-xs font-semibold tracking-[0.2em] uppercase mb-5">About Me</p>
            <h1 className="section-title text-white mb-6">
              Designing Brands<br />
              That <span className="text-gradient">Speak Louder</span>
            </h1>
            <p className="text-white/50 text-[15px] leading-relaxed mb-6 max-w-lg">
              I&apos;m Alex Rivera, a Brand & UI/UX designer with 7+ years of experience helping startups and established businesses craft visual identities and digital products that stand out and convert.
            </p>
            <p className="text-white/40 text-[15px] leading-relaxed mb-8 max-w-lg">
              Based globally, I collaborate with teams and clients across time zones. My process combines strategic thinking with pixel-perfect execution — because great design is both beautiful and purposeful.
            </p>
            <div className="flex items-center gap-4">
              <Link href="/contact" className="btn-orange">Let&apos;s Talk <ArrowRight size={14} /></Link>
              <Link href="/portfolio" className="btn-ghost">View Work</Link>
            </div>
          </motion.div>

          {/* Photo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            <div className="relative h-[480px] rounded-3xl overflow-hidden border border-white/08 img-overlay">
              <Image
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80"
                alt="Alex Rivera"
                fill
                className="object-cover object-top"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            {/* Floating badge */}
            <div className="absolute -bottom-4 -left-4 glass-md rounded-2xl p-4 border border-white/10 shadow-2xl">
              <p className="text-white/40 text-xs mb-1">Currently working on</p>
              <p className="text-white font-display font-semibold text-sm">Brand Identity Systems</p>
              <div className="mt-2 flex gap-1">
                {["🎨", "✦", "◈"].map((e, i) => (
                  <span key={i} className="w-6 h-6 bg-orange-500/10 rounded-md flex items-center justify-center text-xs">{e}</span>
                ))}
              </div>
            </div>
            {/* Available badge */}
            <div className="absolute top-4 right-4 badge-available">Available for Work</div>
          </motion.div>
        </div>
      </section>

      <div className="divider mx-6 lg:mx-8 max-w-7xl mx-auto" />

      {/* Stats */}
      <section className="py-20 px-6 max-w-7xl mx-auto lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {STATS.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="stat-number mb-2">{stat.value}{stat.suffix}</div>
              <p className="text-white/35 text-sm">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="divider mx-6 lg:mx-8 max-w-7xl mx-auto" />

      {/* Skills + Experience */}
      <section ref={ref} className="py-20 px-6 max-w-7xl mx-auto lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Skills */}
          <motion.div variants={staggerContainer} initial="hidden" animate={inView ? "visible" : "hidden"}>
            <motion.p variants={staggerItem} className="text-orange-400 text-xs font-semibold tracking-[0.2em] uppercase mb-3">Expertise</motion.p>
            <motion.h2 variants={staggerItem} className="font-display font-bold text-white text-3xl mb-8">Skills & Tools</motion.h2>
            {SKILLS.map((skill, i) => (
              <SkillBar key={skill.name} name={skill.name} level={skill.level} delay={i * 0.1} />
            ))}
          </motion.div>

          {/* Experience */}
          <motion.div variants={staggerContainer} initial="hidden" animate={inView ? "visible" : "hidden"}>
            <motion.p variants={staggerItem} className="text-orange-400 text-xs font-semibold tracking-[0.2em] uppercase mb-3">Journey</motion.p>
            <motion.h2 variants={staggerItem} className="font-display font-bold text-white text-3xl mb-8">Experience</motion.h2>
            <div className="space-y-0">
              {EXPERIENCE.map((exp, i) => (
                <motion.div key={i} variants={staggerItem} className="relative pl-6 pb-8 border-l border-white/08 last:pb-0">
                  <div className="absolute -left-[5px] top-1 w-2.5 h-2.5 rounded-full bg-orange-500 border-2 border-[#080808]" />
                  <p className="text-orange-400 text-xs font-mono mb-1">{exp.year}</p>
                  <h3 className="font-display font-semibold text-white text-[15px] mb-0.5">{exp.role}</h3>
                  <p className="text-white/40 text-xs mb-2 flex items-center gap-1.5">
                    <Briefcase size={10} /> {exp.company}
                  </p>
                  <p className="text-white/40 text-sm leading-relaxed">{exp.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Achievements */}
      <section className="py-20 px-6 max-w-7xl mx-auto lg:px-8">
        <p className="text-orange-400 text-xs font-semibold tracking-[0.2em] uppercase mb-3">Recognition</p>
        <h2 className="font-display font-bold text-white text-3xl mb-10">Awards & Achievements</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {ACHIEVEMENTS.map((ach, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="glass rounded-2xl p-6 border border-white/07 hover:border-orange-500/20 transition-all duration-300"
            >
              <div className="w-10 h-10 rounded-xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center mb-4">
                <ach.icon size={18} className="text-orange-400" />
              </div>
              <p className="text-white/25 text-xs font-mono mb-2">{ach.year}</p>
              <h3 className="font-display font-semibold text-white text-sm mb-2">{ach.title}</h3>
              <p className="text-white/35 text-xs leading-relaxed">{ach.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}
