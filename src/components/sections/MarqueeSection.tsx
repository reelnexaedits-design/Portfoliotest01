"use client";

import { PARTNER_LOGOS } from "@/lib/data";

export function MarqueeSection() {
  const items = [...PARTNER_LOGOS, ...PARTNER_LOGOS];

  return (
    <section className="relative bg-[#080808] border-y border-white/06 py-5 overflow-hidden">
      {/* Fade edges */}
      <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[#080808] to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[#080808] to-transparent z-10 pointer-events-none" />

      <div className="marquee-track">
        {items.map((name, i) => (
          <div key={i} className="flex items-center gap-2 px-8 shrink-0">
            <div className="w-4 h-4 rounded-full border border-white/20 flex items-center justify-center">
              <div className="w-1.5 h-1.5 rounded-full bg-white/30" />
            </div>
            <span className="text-white/30 text-[13px] font-medium tracking-wide whitespace-nowrap font-display">
              {name}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
