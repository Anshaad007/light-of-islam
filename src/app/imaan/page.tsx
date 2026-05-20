"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  CheckCircle2, 
  Circle, 
  BookOpen, 
  Quote, 
  Droplets, 
  Heart, 
  Sparkles, 
  ArrowLeft,
  ChevronRight,
  Trophy,
  Calendar,
  Zap,
  Leaf
} from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

const DAILY_HABITS = [
  { id: 'prayers', name: '5 Daily Prayers', icon: Zap, color: 'text-amber-500', bg: 'bg-amber-50' },
  { id: 'quran', name: 'Read 1 Page Quran', icon: BookOpen, color: 'text-primary', bg: 'bg-primary/10' },
  { id: 'water', name: 'Drink 2L Water', icon: Droplets, color: 'text-blue-500', bg: 'bg-blue-50' },
  { id: 'gratitude', name: 'Write 1 Gratitude', icon: Heart, color: 'text-rose-500', bg: 'bg-rose-50' },
  { id: 'adhkar', name: 'Morning/Evening Adhkar', icon: Sparkles, color: 'text-indigo-500', bg: 'bg-indigo-50' },
];

const DAILY_WISDOM = {
  ayah: {
    arabic: "وَإِذَا سَأَلَكَ عِبَادِي عَنِّي فَإِنِّي قَرِيبٌ",
    english: "And when My servants ask you concerning Me, indeed I am near.",
    ref: "Surah Al-Baqarah 2:186"
  },
  hadith: {
    arabic: "إِنَّمَا الأَعْمَالُ بِالنِّيَّاتِ",
    english: "Actions are but by intentions.",
    ref: "Sahih Bukhari"
  }
};

export default function ImaanPage() {
  const [completedHabits, setCompletedHabits] = useState<string[]>([]);
  const [streak, setStreak] = useState(0);

  useEffect(() => {
    const saved = localStorage.getItem('imaan-habits-completed');
    if (saved) setCompletedHabits(JSON.parse(saved));
    setStreak(7); // Mock streak
  }, []);

  const toggleHabit = (id: string) => {
    const next = completedHabits.includes(id)
      ? completedHabits.filter(h => h !== id)
      : [...completedHabits, id];
    setCompletedHabits(next);
    localStorage.setItem('imaan-habits-completed', JSON.stringify(next));
  };

  const progress = (completedHabits.length / DAILY_HABITS.length) * 100;

  return (
    <div className="min-h-screen bg-[#F8FAFC] overflow-hidden relative pb-24">
      {/* Zen Background Elements */}
      <div className="absolute top-0 left-0 w-full h-[400px] bg-gradient-to-b from-primary/5 to-transparent pointer-events-none" />
      <div className="absolute top-40 right-20 opacity-[0.05] pointer-events-none">
        <Leaf className="w-64 h-64 rotate-45" />
      </div>

      <div className="relative z-10 container mx-auto px-6 pt-12 max-w-5xl">
        {/* Header */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-16">
          <Link href="/" className="p-4 bg-white rounded-2xl hover:bg-slate-50 text-slate-400 hover:text-slate-800 transition-all active:scale-90 border border-slate-100 shadow-sm">
            <ArrowLeft className="w-6 h-6" />
          </Link>
          
          <div className="text-center">
            <div className="inline-flex items-center gap-2 px-4 py-1 bg-white border border-slate-100 rounded-full text-[10px] font-black uppercase tracking-widest text-slate-400 mb-4 shadow-sm">
              <Calendar className="w-3 h-3 text-primary" /> Today, 15 May 2026
            </div>
            <h1 className="text-4xl md:text-6xl font-black tracking-tighter text-slate-800">
              Imaan <span className="text-primary italic">Tracker</span>
            </h1>
          </div>

          <div className="flex items-center gap-4 bg-white px-6 py-3 rounded-2xl border border-slate-100 shadow-sm">
             <div className="text-right">
                <div className="text-[9px] font-black uppercase tracking-widest text-slate-300">Daily Streak</div>
                <div className="text-xl font-black text-slate-800">{streak} Days</div>
             </div>
             <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
                <Trophy className="w-6 h-6" />
             </div>
          </div>
        </div>

        {/* Daily Wisdom Feed */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {/* Ayah Card */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="group relative bg-slate-900 rounded-[3rem] p-10 overflow-hidden text-white border border-white/5 shadow-2xl shadow-slate-900/20"
          >
             <div className="absolute top-0 right-0 p-10 opacity-5 group-hover:opacity-10 transition-opacity">
                <BookOpen className="w-48 h-48" />
             </div>
             <div className="relative z-10">
                <div className="flex items-center gap-3 mb-8">
                   <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center text-primary">
                      <BookOpen className="w-5 h-5" />
                   </div>
                   <span className="text-[10px] font-black uppercase tracking-[0.3em] text-primary/60">Ayah of the Day</span>
                </div>
                <h3 className="font-amiri text-4xl mb-6 leading-relaxed text-right">{DAILY_WISDOM.ayah.arabic}</h3>
                <p className="text-lg text-slate-300 leading-relaxed italic mb-4">"{DAILY_WISDOM.ayah.english}"</p>
                <div className="text-xs font-bold text-slate-500 uppercase tracking-widest">— {DAILY_WISDOM.ayah.ref}</div>
             </div>
          </motion.div>

          {/* Hadith Card */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="group relative bg-white rounded-[3rem] p-10 overflow-hidden border border-slate-100 shadow-xl shadow-slate-200/50"
          >
             <div className="absolute top-0 right-0 p-10 opacity-5 group-hover:opacity-10 transition-opacity">
                <Quote className="w-48 h-48 text-primary" />
             </div>
             <div className="relative z-10">
                <div className="flex items-center gap-3 mb-8">
                   <div className="w-10 h-10 rounded-xl bg-primary/5 flex items-center justify-center text-primary">
                      <Quote className="w-5 h-5" />
                   </div>
                   <span className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400">Hadith of the Day</span>
                </div>
                <h3 className="font-amiri text-4xl mb-6 leading-relaxed text-right text-slate-800">{DAILY_WISDOM.hadith.arabic}</h3>
                <p className="text-lg text-slate-500 leading-relaxed italic mb-4">"{DAILY_WISDOM.hadith.english}"</p>
                <div className="text-xs font-bold text-slate-400 uppercase tracking-widest">— {DAILY_WISDOM.hadith.ref}</div>
             </div>
          </motion.div>
        </div>

        {/* Habit Tracking Section */}
        <div className="bg-white rounded-[3.5rem] p-10 md:p-16 border border-slate-100 shadow-2xl shadow-slate-200/50">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-16">
             <div className="max-w-md">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-50 text-emerald-600 rounded-full text-[10px] font-black uppercase tracking-widest mb-4">
                   <Sparkles className="w-3 h-3" /> Active Habit Tracking
                </div>
                <h2 className="text-3xl font-black text-slate-800 mb-4">Your Daily Progress</h2>
                <p className="text-slate-500">Small, consistent deeds are the most beloved to Allah. Track your journey of growth today.</p>
             </div>

             <div className="relative w-32 h-32">
                <svg className="w-full h-full -rotate-90">
                  <circle cx="50%" cy="50%" r="45%" className="stroke-slate-100 fill-none" strokeWidth="8" />
                  <motion.circle 
                    cx="50%" cy="50%" r="45%" 
                    className="stroke-primary fill-none" 
                    strokeWidth="8" 
                    strokeLinecap="round"
                    initial={{ strokeDasharray: "0 1000" }}
                    animate={{ strokeDasharray: `${(progress / 100) * 280} 280` }}
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center flex-col">
                   <span className="text-2xl font-black text-slate-800">{Math.round(progress)}%</span>
                </div>
             </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
             {DAILY_HABITS.map((habit) => (
                <button
                  key={habit.id}
                  onClick={() => toggleHabit(habit.id)}
                  className={cn(
                    "flex items-center justify-between p-6 rounded-[2rem] transition-all border group",
                    completedHabits.includes(habit.id)
                      ? "bg-slate-50 border-primary/20 scale-[0.98]"
                      : "bg-white border-slate-100 hover:border-slate-200 shadow-sm"
                  )}
                >
                   <div className="flex items-center gap-4">
                      <div className={cn("w-12 h-12 rounded-2xl flex items-center justify-center transition-transform group-active:scale-90", habit.bg, habit.color)}>
                         <habit.icon className="w-6 h-6" />
                      </div>
                      <span className={cn("font-bold transition-all", completedHabits.includes(habit.id) ? "text-slate-400 line-through" : "text-slate-700")}>
                        {habit.name}
                      </span>
                   </div>
                   <div className={cn(
                     "w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all",
                     completedHabits.includes(habit.id) 
                      ? "bg-primary border-primary text-white scale-110 shadow-lg shadow-primary/20" 
                      : "border-slate-200 text-transparent"
                   )}>
                      <CheckCircle2 className="w-5 h-5" />
                   </div>
                </button>
             ))}
          </div>

          {/* Motivation Footer */}
          <div className="mt-16 flex flex-col md:flex-row items-center justify-between gap-8 pt-12 border-t border-slate-50">
             <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-amber-50 rounded-2xl flex items-center justify-center text-amber-500">
                   <Trophy className="w-6 h-6" />
                </div>
                <div>
                   <h4 className="font-black text-slate-800">Almost there!</h4>
                   <p className="text-xs text-slate-400">Complete {DAILY_HABITS.length - completedHabits.length} more to finish your day.</p>
                </div>
             </div>
             <button className="flex items-center gap-2 text-primary font-black text-xs uppercase tracking-[0.2em] group">
                Review Weekly Stats <ChevronRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
             </button>
          </div>
        </div>
      </div>
    </div>
  );
}
