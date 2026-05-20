"use client";

import React from 'react';
import { motion } from "framer-motion";
import { BookOpen, Quote, Sparkles } from "lucide-react";

const WISDOM_DATA = {
  ayah: {
    arabic: "فَاذْكُرُونِي أَذْكُرْكُمْ",
    english: "So remember Me; I will remember you.",
    ref: "Surah Al-Baqarah 2:152"
  },
  hadith: {
    arabic: "الدُّعَاءُ هُوَ الْعِبَادَةُ",
    english: "Dua is the essence of worship.",
    ref: "Sunan al-Tirmidhi"
  }
};

export function DailyWisdom() {
  return (
    <section className="py-12 bg-[#FDFCF8]">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Ayah Banner */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative bg-slate-900 rounded-[2.5rem] p-10 overflow-hidden text-white border border-white/5 group shadow-2xl"
          >
             <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                <BookOpen className="w-40 h-40" />
             </div>
             <div className="relative z-10 flex flex-col h-full">
                <div className="flex items-center gap-3 mb-8">
                   <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center text-primary">
                      <BookOpen className="w-4 h-4" />
                   </div>
                   <span className="text-[9px] font-black uppercase tracking-[0.3em] text-primary/60">Quranic Quotes</span>
                </div>
                <h3 className="font-amiri text-4xl mb-6 text-right leading-relaxed text-white/90">{WISDOM_DATA.ayah.arabic}</h3>
                <p className="text-xl text-white/80 italic font-medium mb-4 leading-relaxed">"{WISDOM_DATA.ayah.english}"</p>
                <div className="mt-auto text-[11px] font-black text-primary uppercase tracking-[0.2em] flex items-center gap-2">
                  <div className="w-1 h-1 bg-primary rounded-full" /> {WISDOM_DATA.ayah.ref}
                </div>
             </div>
          </motion.div>

          {/* Hadith Banner */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="relative bg-white rounded-[2.5rem] p-10 overflow-hidden border border-slate-100 group shadow-xl"
          >
             <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                <Quote className="w-40 h-40 text-primary" />
             </div>
             <div className="relative z-10 flex flex-col h-full">
                <div className="flex items-center gap-3 mb-8">
                   <div className="w-8 h-8 rounded-lg bg-primary/5 flex items-center justify-center text-primary">
                      <Quote className="w-4 h-4" />
                   </div>
                   <span className="text-[9px] font-black uppercase tracking-[0.3em] text-slate-400">Prophetic Wisdom</span>
                </div>
                <h3 className="font-amiri text-3xl mb-6 text-right text-slate-800 leading-relaxed">{WISDOM_DATA.hadith.arabic}</h3>
                <p className="text-lg text-slate-500 italic mb-4 leading-relaxed">"{WISDOM_DATA.hadith.english}"</p>
                <div className="mt-auto text-[10px] font-bold text-slate-400 uppercase tracking-widest">— {WISDOM_DATA.hadith.ref}</div>
             </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
