"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Bell, 
  Sparkles, 
  CheckCircle2, 
  Clock, 
  Heart, 
  Coffee, 
  Target, 
  ArrowLeft,
  RotateCcw,
  Zap
} from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

const REMINDER_POOLS = {
  "Imaan Boost": [
    'Pray 2 rakats of Duha today 🌤️',
    'Make istighfar 100 times',
    'Send salawat on the Prophet ﷺ',
    'Recite Ayat al-Kursi after Fajr',
    'Do a secret good deed today',
  ],
  "Sunnah": [
    'Trim nails (Friday Sunnah)',
    'Read Surah Kahf – It’s Friday!',
    'Use miswak before Dhuhr',
    'Smile at someone today',
  ],
  "Self Care": [
    'Drink water 💧',
    'Stretch for 5 minutes 🧘',
    'Write down 3 things you are grateful for',
    'Take a deep breath and reflect',
  ],
  "Productivity": [
    'Study for 25 minutes (Pomodoro)',
    'Call your parents ❤️',
    'Plan your day after Fajr',
    'Help a family member',
  ]
};

const CATEGORIES = Object.keys(REMINDER_POOLS);

export default function RemindersPage() {
  const [selectedCategory, setSelectedCategory] = useState<keyof typeof REMINDER_POOLS>("Imaan Boost");
  const [currentReminder, setCurrentReminder] = useState("");
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    shuffle();
  }, [selectedCategory]);

  const shuffle = () => {
    setIsAnimating(true);
    const pool = REMINDER_POOLS[selectedCategory];
    const next = pool[Math.floor(Math.random() * pool.length)];
    
    setTimeout(() => {
      setCurrentReminder(next);
      setIsAnimating(false);
    }, 400);
  };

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
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent text-sm font-bold border border-accent/20 mb-6"
            >
              <Zap className="w-4 h-4 fill-current" />
              Bite-sized spiritual growth
            </motion.div>
            <h1 className="text-4xl md:text-6xl font-black tracking-tighter text-primary">
              Daily <br />
              <span className="text-accent italic font-amiri">Reminders</span>
            </h1>
          </div>

          <div className="flex gap-2 bg-card border border-border/50 p-1.5 rounded-2xl shadow-xl">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat as keyof typeof REMINDER_POOLS)}
                className={cn(
                  "px-4 py-2 rounded-xl text-xs font-black uppercase tracking-widest transition-all",
                  selectedCategory === cat
                    ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20"
                    : "text-foreground/40 hover:text-primary hover:bg-primary/5"
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Spotlight Card */}
        <div className="relative group">
          <div className="absolute inset-0 bg-primary/10 blur-[100px] rounded-full group-hover:bg-primary/20 transition-all duration-1000" />
          
          <motion.div
            layout
            className="relative glass p-12 md:p-20 rounded-[4rem] border-border/50 shadow-2xl flex flex-col items-center text-center overflow-hidden"
          >
            <div className="absolute top-0 left-0 p-12 opacity-[0.05]">
              <Sparkles className="w-32 h-32" />
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={currentReminder}
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -20, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="relative space-y-10"
              >
                <div className="w-16 h-16 rounded-3xl bg-accent/10 flex items-center justify-center text-accent mx-auto mb-8 shadow-inner">
                  <Bell className="w-8 h-8" />
                </div>

                <h2 className="text-3xl md:text-5xl font-black tracking-tighter text-primary leading-tight max-w-2xl">
                  {currentReminder}
                </h2>

                <div className="flex flex-wrap items-center justify-center gap-4 pt-8">
                  <button
                    onClick={shuffle}
                    disabled={isAnimating}
                    className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-primary text-primary-foreground font-bold shadow-xl shadow-primary/20 hover:scale-105 active:scale-95 transition-all"
                  >
                    <RotateCcw className={cn("w-5 h-5", isAnimating && "animate-spin")} />
                    Next Reminder
                  </button>
                  <button className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-card border border-border/50 text-foreground/60 font-bold hover:bg-accent/5 hover:border-accent/20 transition-all">
                    <CheckCircle2 className="w-5 h-5 text-accent" />
                    I did this!
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </div>

        {/* Quick Stats/Insight Footer */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
          <div className="glass p-6 rounded-[2rem] border-border/50 flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-blue-500/10 flex items-center justify-center text-blue-600">
              <Clock className="w-6 h-6" />
            </div>
            <div>
              <div className="text-[10px] font-black uppercase tracking-widest text-foreground/40">Next Salah</div>
              <div className="text-lg font-bold text-primary">02:14:05</div>
            </div>
          </div>
          
          <div className="glass p-6 rounded-[2rem] border-border/50 flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-pink-500/10 flex items-center justify-center text-pink-600">
              <Heart className="w-6 h-6" />
            </div>
            <div>
              <div className="text-[10px] font-black uppercase tracking-widest text-foreground/40">Good Deeds</div>
              <div className="text-lg font-bold text-primary">12 Today</div>
            </div>
          </div>

          <div className="glass p-6 rounded-[2rem] border-border/50 flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-amber-500/10 flex items-center justify-center text-amber-600">
              <Coffee className="w-6 h-6" />
            </div>
            <div>
              <div className="text-[10px] font-black uppercase tracking-widest text-foreground/40">Mindfulness</div>
              <div className="text-lg font-bold text-primary">High</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
