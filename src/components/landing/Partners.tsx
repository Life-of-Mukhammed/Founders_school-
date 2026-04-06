
"use client"

import React from "react"
import { cn } from "@/lib/utils"
import { motion } from "framer-motion"

const sponsors = [
  {
    name: "STARTUP GARAGE",
    logo: (
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 bg-[#3B82F6] rounded flex items-center justify-center text-white font-black text-xs leading-none">SG</div>
        <div className="flex flex-col items-start leading-none">
          <span className="text-[10px] font-bold text-slate-900 tracking-tighter">STARTUP</span>
          <span className="text-[14px] font-black text-slate-900 tracking-tighter">GARAGE</span>
        </div>
      </div>
    ),
  },
  {
    name: "AloqaBank",
    logo: (
      <div className="flex items-center gap-2">
        <div className="w-5 h-5 bg-[#00AEEF] rounded-sm relative">
          <div className="absolute inset-1 border-2 border-white rounded-sm"></div>
        </div>
        <span className="text-lg font-bold text-slate-900">Aloqa<span className="text-[#00AEEF]">Bank</span></span>
      </div>
    ),
  },
  {
    name: "AloqaVentures",
    logo: (
      <div className="flex items-center gap-2">
        <div className="w-5 h-5 bg-[#00AEEF] rounded-sm relative">
          <div className="absolute inset-1 border-2 border-white rounded-sm"></div>
        </div>
        <span className="text-lg font-bold text-slate-900">Aloqa<span className="text-[#00AEEF]">Ventures</span></span>
      </div>
    ),
  },
]

const partners = [
  {
    name: "pivot",
    logo: (
      <div className="flex items-center gap-2">
        <div className="w-6 h-6 bg-slate-900 rounded-full flex items-center justify-center text-white text-[10px] font-bold">P</div>
        <span className="text-xl font-bold text-slate-900 lowercase tracking-tighter">pivot</span>
      </div>
    ),
  },
  {
    name: "QIZLAR AKADEMIYASI",
    logo: (
      <div className="flex items-center gap-2">
        <svg viewBox="0 0 24 24" className="w-6 h-6 text-[#E91E63]" fill="currentColor">
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
        </svg>
        <div className="flex flex-col items-start leading-none">
          <span className="text-[9px] font-bold text-slate-900">QIZLAR</span>
          <span className="text-[11px] font-black text-slate-900">AKADEMIYASI</span>
        </div>
      </div>
    ),
  },
]

export function Partners() {
  return (
    <section id="partners" className="py-24 bg-muted/30 border-y border-border">
      <div className="container mx-auto px-4 text-center space-y-20">
        {/* Homiylyar */}
        <div className="space-y-10">
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-foreground tracking-tight"
          >
            Homiylyar
          </motion.h3>
          <div className="flex flex-wrap justify-center items-center gap-4 md:gap-6">
            {sponsors.map((s, idx) => (
              <motion.div 
                key={idx} 
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ y: -5 }}
                className="bg-white px-8 py-5 rounded-2xl shadow-xl flex items-center justify-center min-w-[200px]"
              >
                {s.logo}
              </motion.div>
            ))}
          </div>
        </div>

        {/* Hamkorlar */}
        <div className="space-y-10">
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-foreground tracking-tight"
          >
            Hamkorlar
          </motion.h3>
          <div className="flex flex-wrap justify-center items-center gap-4 md:gap-6">
            {partners.map((p, idx) => (
              <motion.div 
                key={idx} 
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ y: -5 }}
                className="bg-white px-8 py-5 rounded-2xl shadow-xl flex items-center justify-center min-w-[200px]"
              >
                {p.logo}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
