"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  RotateCcw, 
  Share2, 
  Bookmark, 
  Quote, 
  Search, 
  ArrowLeft,
  Sparkles,
  BookOpen
} from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

const HADITHS = [
  {
    arabic: 'إِنَّمَا الْأَعْمَالُ بِالنِّيَّاتِ',
    translation: 'Actions are judged by intentions.',
    reference: 'Bukhari 1',
    category: 'Intention'
  },
  {
    arabic: 'لا يُؤْمِنُ أَحَدُكُمْ حَتَّى يُحِبَّ لأَخِيهِ مَا يُحِبُّ لِنَفْسِهِ',
    translation: 'None of you truly believes until he loves for his brother what he loves for himself.',
    reference: 'Bukhari 13',
    category: 'Faith'
  },
  {
    arabic: 'الدُّنْيَا سِجْنُ الْمُؤْمِنِ وَجَنَّةُ الْكَافِرِ',
    translation: 'The world is a prison for the believer and a paradise for the disbeliever.',
    reference: 'Muslim 2956',
    category: 'Spirituality'
  },
  {
    arabic: 'إِنَّ اللَّهَ جَمِيلٌ يُحِبُّ الْجَمَالَ',
    translation: 'Allah is beautiful and loves beauty.',
    reference: 'Muslim 91',
    category: 'Character'
  },
  {
    arabic: 'مَنْ سَلَكَ طَرِيقًا يَلْتَمِسُ فِيهِ عِلْمًا سَهَّلَ اللَّهُ لَهُ طَرِيقًا إِلَى الْجَنَّةِ',
    translation: 'Whoever follows a path seeking knowledge, Allah will make a path to Paradise easy for him.',
    reference: 'Muslim 2699',
    category: 'Knowledge'
  }
];

export default function HadithPage() {
  const [currentHadith, setCurrentHadith] = useState(HADITHS[0]);
  const [isAnimating, setIsAnimating] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const shuffle = () => {
    setIsAnimating(true);
    setTimeout(() => {
      let next;
      do {
        next = HADITHS[Math.floor(Math.random() * HADITHS.length)];
      } while (next === currentHadith);
      setCurrentHadith(next);
      setIsAnimating(false);
    }, 300);
  };

  const filteredHadiths = HADITHS.filter(h => 
    h.translation.toLowerCase().includes(searchQuery.toLowerCase()) || 
    h.reference.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-background islamic-pattern py-24 px-4 md:px-8">
      <div className="max-w-4xl mx-auto">
        <Link href="/" className="inline-flex items-center gap-2 text-primary font-bold hover:gap-3 transition-all mb-12 group">
          <ArrowLeft className="w-5 h-5" />
          Back to Home
        </Link>

        <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-16">
          <div>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-bold border border-primary/20 mb-6"
            >
              <Sparkles className="w-4 h-4" />
              Wisdom from the Prophet (PBUH)
            </motion.div>
            <h1 className="text-4xl md:text-6xl font-black tracking-tighter text-primary">
              Prophetic <br />
              <span className="text-accent italic font-amiri">Hadith</span>
            </h1>
          </div>

          <button
            onClick={shuffle}
            disabled={isAnimating}
            className="inline-flex items-center gap-3 px-8 py-4 rounded-2xl bg-primary text-primary-foreground font-bold shadow-xl shadow-primary/20 hover:scale-105 active:scale-95 transition-all"
          >
            <RotateCcw className={cn("w-5 h-5", isAnimating && "animate-spin")} />
            Show Another
          </button>
        </div>

        {/* Featured Hadith Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentHadith.reference}
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            transition={{ duration: 0.4 }}
            className="glass p-8 md:p-16 rounded-[3rem] border-border/50 shadow-2xl relative overflow-hidden mb-16"
          >
            <div className="absolute top-0 right-0 p-12 opacity-[0.03] rotate-12">
              <Quote className="w-64 h-64" />
            </div>

            <div className="relative space-y-12">
              <div className="flex items-center justify-between">
                <span className="px-4 py-1.5 bg-accent/10 text-accent text-xs font-black uppercase tracking-widest rounded-full border border-accent/20">
                  {currentHadith.category}
                </span>
                <div className="flex items-center gap-3">
                  <button className="p-3 rounded-xl bg-background border border-border/50 text-foreground/40 hover:text-primary transition-all">
                    <Bookmark className="w-5 h-5" />
                  </button>
                  <button className="p-3 rounded-xl bg-background border border-border/50 text-foreground/40 hover:text-accent transition-all">
                    <Share2 className="w-5 h-5" />
                  </button>
                </div>
              </div>

              <div className="space-y-10">
                <p className="font-amiri text-4xl md:text-6xl text-right leading-[1.6] text-primary">
                  {currentHadith.arabic}
                </p>
                
                <div className="space-y-6">
                  <div className="w-20 h-1.5 bg-accent rounded-full" />
                  <p className="text-xl md:text-3xl font-medium text-foreground/70 leading-relaxed italic">
                    "{currentHadith.translation}"
                  </p>
                </div>
              </div>

              <div className="pt-8 border-t border-border/50 flex items-center gap-3 text-sm font-bold text-foreground/30 uppercase tracking-widest">
                <BookOpen className="w-5 h-5" />
                Reference: {currentHadith.reference}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Search Section */}
        <div className="space-y-8">
          <div className="flex items-center justify-between px-2">
            <h3 className="text-sm font-black uppercase tracking-[0.2em] text-foreground/40">Explore More</h3>
            <div className="relative w-full max-w-xs">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-foreground/40" />
              <input 
                type="text" 
                placeholder="Search Hadith..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-card border border-border/50 rounded-xl py-2 pl-10 pr-4 text-xs focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredHadiths.slice(0, 4).map((h) => (
              <button
                key={h.reference}
                onClick={() => {
                  setCurrentHadith(h);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="p-6 rounded-[2rem] bg-card border border-border/50 hover:border-accent/30 hover:shadow-xl transition-all text-left group"
              >
                <div className="text-[10px] font-black uppercase tracking-widest text-accent mb-3">{h.category}</div>
                <p className="text-sm font-medium text-foreground/70 line-clamp-2 mb-4 group-hover:text-primary transition-colors">"{h.translation}"</p>
                <div className="text-[10px] font-bold text-foreground/20">{h.reference}</div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
