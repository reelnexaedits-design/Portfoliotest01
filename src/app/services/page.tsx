"use client";
export const dynamic = "force-dynamic";

import Link from "next/link";
import { motion } from "framer-motion";
import { ChevronDown, ArrowRight } from "lucide-react";
import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SERVICES, PROCESS_STEPS, FAQS } from "@/lib/data";
import { CTASection } from "@/components/sections/CTASection";
import { staggerContainer, staggerItem, cn } from "@/lib/utils";

function FAQItem({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div
      className={cn("border-b border-white/07 py-5 cursor-pointer group", open && "border-orange-500/20")}
      onClick={() => setOpen(!open)}
    >
      <div className="flex items-center justify-between gap-4">
        <h3 className={cn("font-display font-semibold text-[15px] transition-colors duration-200", open ? "text-orange-300" : "text-white group-hover:text-white/80")}>
          {question}
        </h3>
        <ChevronDown
          size={16}
          className={cn("text-white/30 shrink-0 transition-transform duration-300", open && "rotate-180 text-orange-400")}
        />
      </div>
      <motion.div
        initial={false}
        animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
        transition={{ duration: 0.35, ease: [0.23, 1, 0.32, 1] }}
        className="overflow-hidden"
      >
        <p className="text-white/45 text-sm leading-relaxed pt-4">{answer}</p>
      </motion.div>
    </div>
  );
}

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-[#080808]">
      <Navbar />

      {/* Hero */}
      <section className="pt-36 pb-20 px-6 max-w-7xl mx-auto lg:px-8 text-center">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <p className="text-orange-400 text-xs font-semibold tracking-[0.2em] uppercase mb-4">What I Offer</p>
          <h1 className="section-title text-white mb-5">
            Services Designed to<br />
            <span className="text-gradient">Elevate Your Brand</span>
          </h1>
          <p className="text-white/40 text-[15px] leading-relaxed max-w-xl mx-auto mb-8">
            From strategy to pixel-perfect execution, I offer tailored design services that help brands stand out and connect meaningfully with their audience.
          </p>
          <div className="flex items-center justify-center gap-4">
            <Link href="/contact" className="btn-orange">Start a Project <ArrowRight size={14} /></Link>
            <Link href="/pricing" className="btn-ghost">View Pricing</Link>
          </div>
        </motion.div>
      </section>

      {/* Service cards — big cards with details */}
      <section className="py-16 px-6 max-w-7xl mx-auto lg:px-8">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-5"
        >
          {SERVICES.map((service, i) => (
            <motion.div
              key={service.title}
              variants={staggerItem}
              className="group glass rounded-3xl p-8 border border-white/07 hover:border-orange-500/20 transition-all duration-400 relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-orange-500/0 via-transparent to-orange-500/03 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl" />

              <div className="text-4xl mb-6">{service.icon}</div>
              <h3 className="font-display font-bold text-white text-2xl mb-3">{service.title}</h3>
              <p className="text-white/45 text-[15px] leading-relaxed mb-6">{service.description}</p>

              <div className="grid grid-cols-2 gap-2 mb-6">
                {service.features.map((f) => (
                  <div key={f} className="flex items-center gap-2 text-sm text-white/45">
                    <div className="w-1.5 h-1.5 rounded-full bg-orange-500/60 shrink-0" />
                    {f}
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between pt-5 border-t border-white/07">
                <div>
                  <p className="text-white/25 text-xs mb-0.5">Starting from</p>
                  <p className="text-orange-400 font-display font-bold text-xl">${service.startingPrice?.toLocaleString()}</p>
                </div>
                <Link href="/contact" className="btn-orange text-sm py-2.5 px-5">
                  Get Started →
                </Link>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Process */}
      <section className="py-24 px-6 max-w-7xl mx-auto lg:px-8">
        <div className="text-center mb-16">
          <p className="text-orange-400 text-xs font-semibold tracking-[0.2em] uppercase mb-4">How It Works</p>
          <h2 className="section-title text-white">My <span className="text-gradient">Creative Process</span></h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
          {/* Connector line */}
          <div className="absolute top-10 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/08 to-transparent hidden md:block" />

          {PROCESS_STEPS.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="process-step group relative text-center"
            >
              <div className="relative z-10 w-20 h-20 rounded-2xl glass border border-white/08 group-hover:border-orange-500/30 flex items-center justify-center mx-auto mb-5 transition-all duration-300">
                <span className="font-display font-bold text-orange-500 text-2xl">{step.number}</span>
              </div>
              <h4 className="font-display font-semibold text-white text-lg mb-2">{step.title}</h4>
              <p className="text-white/40 text-sm leading-relaxed">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* FAQs */}
      <section className="py-16 px-6 max-w-3xl mx-auto lg:px-8">
        <div className="text-center mb-12">
          <p className="text-orange-400 text-xs font-semibold tracking-[0.2em] uppercase mb-4">FAQ</p>
          <h2 className="font-display font-bold text-white text-4xl">Common Questions</h2>
        </div>
        <div>
          {FAQS.map((faq, i) => (
            <FAQItem key={i} {...faq} />
          ))}
        </div>
      </section>

      <CTASection />
      <Footer />
    </main>
  );
}
