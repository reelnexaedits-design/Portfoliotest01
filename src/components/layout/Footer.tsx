"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Github, Twitter, Linkedin, Instagram, ArrowUpRight } from "lucide-react";
import { staggerContainer, staggerItem } from "@/lib/utils";

const FOOTER_LINKS = {
  Menu: [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "About", href: "/about" },
    { label: "Pricing", href: "/pricing" },
  ],
  Work: [
    { label: "Portfolio", href: "/portfolio" },
    { label: "Case Studies", href: "/portfolio" },
    { label: "Client Results", href: "/portfolio" },
    { label: "Process", href: "/services" },
  ],
  Connect: [
    { label: "Contact", href: "/contact" },
    { label: "Schedule a Call", href: "/contact" },
    { label: "Start a Project", href: "/contact" },
    { label: "Newsletter", href: "#" },
  ],
};

const SOCIALS = [
  { icon: Linkedin, href: "#", label: "LinkedIn" },
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Github, href: "#", label: "GitHub" },
];

export function Footer() {
  return (
    <footer className="relative bg-[#080808] border-t border-white/06 pt-20 pb-8 overflow-hidden">
      {/* Subtle bg glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-orange-500/04 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Top grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 pb-16">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2.5 mb-5 group w-fit">
              <div className="w-9 h-9 rounded-xl bg-orange-500 flex items-center justify-center font-display font-bold text-white text-sm shadow-[0_0_20px_rgba(249,115,22,0.35)]">
                A
              </div>
              <span className="font-display font-semibold text-white text-lg">Alex Rivera</span>
            </Link>
            <p className="text-white/40 text-sm leading-relaxed mb-6 max-w-xs">
              Brand & UI/UX Designer passionate about creating seamless digital experiences that connect and convert.
            </p>
            <div className="flex items-center gap-3">
              {SOCIALS.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-lg glass border border-white/08 flex items-center justify-center text-white/40 hover:text-orange-400 hover:border-orange-500/30 transition-all duration-250"
                >
                  <Icon size={14} />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(FOOTER_LINKS).map(([category, links]) => (
            <div key={category}>
              <p className="text-[11px] font-semibold text-white/30 uppercase tracking-widest mb-5">{category}</p>
              <ul className="space-y-3">
                {links.map(({ label, href }) => (
                  <li key={label}>
                    <Link href={href} className="footer-link text-sm hover:text-orange-300 transition-colors duration-200">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="divider mb-8" />

        {/* Bottom row */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/25 text-xs">
            © {new Date().getFullYear()} Alex Rivera. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="#" className="text-white/25 hover:text-white/50 text-xs transition-colors">Privacy Policy</Link>
            <Link href="#" className="text-white/25 hover:text-white/50 text-xs transition-colors">Terms of Service</Link>
            <a
              href="https://vercel.com"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1 text-white/20 hover:text-white/45 text-xs transition-colors"
            >
              Deployed on Vercel <ArrowUpRight size={10} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
