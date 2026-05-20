"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  RotateCcw, 
  Trophy, 
  Settings, 
  Plus, 
  ChevronRight,
  ArrowLeft,
  Sparkles,
  Heart,
  Vibrate,
  History,
  Target
} from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

const DHIKR_LIST = [
  { id: 'subhanallah', name: 'SubhanAllah', arabic: 'سُبْحَانَ اللَّهِ', meaning: 'Glory be to Allah', target: 33 },
  { id: 'alhamdulillah', name: 'Alhamdulillah', arabic: 'الْحَمْدُ لِلَّهِ', meaning: 'Praise be to Allah', target: 33 },
  { id: 'allahuakbar', name: 'Allahu Akbar', arabic: 'اللَّهُ أَكْبَرُ', meaning: 'Allah is the Greatest', target: 33 },
  { id: 'astaghfirullah', name: 'Astaghfirullah', arabic: 'أَسْتَغْفِرُ اللَّهَ', meaning: 'I seek forgiveness from Allah', target: 100 },
  { id: 'subhan_bihamdi', name: 'SubhanAllahi wa bihamdihi', arabic: 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ', meaning: 'Glory be to Allah and praise belongs to Him', target: 100 },
  { id: 'subhan_azeem', name: 'SubhanAllahil Azeem', arabic: 'سُبْحَانَ اللَّهِ الْعَظِيمِ', meaning: 'Glory be to Allah, the Most Great', target: 100 },
  { id: 'la_hawla', name: 'La hawla wa la quwwata', arabic: 'لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ', meaning: 'There is no power and no strength except with Allah', target: 100 },
  { id: 'hasbunallah', name: 'Hasbunallahu wa ni\'mal wakeel', arabic: 'حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ', meaning: 'Allah is sufficient for us', target: 100 },
  { id: 'salawat', name: 'Salawat upon Prophet ﷺ', arabic: 'اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ', meaning: 'O Allah, send blessings upon Muhammad', target: 100 },
  { id: 'third_kalimah', name: 'Third Kalimah', arabic: 'سُبْحَانَ اللَّهِ وَالْحَمْدُ لِلَّهِ وَلَا إِلَٰهَ إِلَّا اللَّهُ وَاللَّهُ أَكْبَرُ', meaning: 'Glory be to Allah, all praise belongs to Allah...', target: 100 },
  { id: 'fourth_kalimah', name: 'Fourth Kalimah', arabic: 'لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ', meaning: 'There is no god except Allah alone', target: 100 },
  { id: 'powerful_dhikr', name: 'Powerful Dhikr (Prophet Yunus)', arabic: 'لَا إِلَٰهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنْتُ مِنَ الظَّالِمِينَ', meaning: 'There is no god except You...', target: 100 },
  { id: 'protection_dhikr', name: 'Dhikr for Protection', arabic: 'أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ', meaning: 'I seek refuge in the perfect words of Allah', target: 100 },
  { id: 'tasbih_fatimah', name: 'Tasbih Fatimah', arabic: 'سُبْحَانَ اللَّهِ (33) الْحَمْدُ لِلَّهِ (33) اللَّهُ أَكْبَرُ (34)', meaning: 'SubhanAllah, Alhamdulillah, Allahu Akbar', target: 100 },
  { id: 'most_beloved', name: 'Most Beloved Words', arabic: 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ سُبْحَانَ اللَّهِ الْعَظِيمِ', meaning: 'Glory be to Allah and praise...', target: 100 },
  { id: 'daily_istighfar', name: 'Daily Istighfar', arabic: 'أَسْتَغْفِرُ اللَّهَ وَأَتُوبُ إِلَيْهِ', meaning: 'I seek forgiveness and repent', target: 100 },
  { id: 'morning_evening', name: 'Morning & Evening Dhikr', arabic: 'رَضِيتُ بِاللَّهِ رَبًّا وَبِالإِسْلَامِ دِينًا وَبِمُحَمَّدٍ ﷺ نَبِيًّا', meaning: 'I am pleased with Allah as my Lord', target: 100 },
  { id: 'comprehensive_dhikr', name: 'Comprehensive Dhikr', arabic: 'لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ', meaning: 'There is no god except Allah alone...', target: 100 },
];

export default function TasbeehPage() {
  const [selectedDhikr, setSelectedDhikr] = useState(DHIKR_LIST[0]);
  const [sessionCount, setSessionCount] = useState(0);
  const [lifetimeCount, setLifetimeCount] = useState(0);
  const [celebration, setCelebration] = useState<string | null>(null);
  const [hapticEnabled, setHapticEnabled] = useState(true);
  const [showAllDhikr, setShowAllDhikr] = useState(false);

  useEffect(() => {
    const savedLifetime = parseInt(localStorage.getItem(`tasbeeh-life-${selectedDhikr.id}`) || '0');
    const savedSession = parseInt(localStorage.getItem(`tasbeeh-session-${selectedDhikr.id}`) || '0');
    setLifetimeCount(savedLifetime);
    setSessionCount(savedSession);
  }, [selectedDhikr]);

  const increment = () => {
    const nextSession = sessionCount + 1;
    const nextLifetime = lifetimeCount + 1;
    
    setSessionCount(nextSession);
    setLifetimeCount(nextLifetime);
    
    localStorage.setItem(`tasbeeh-session-${selectedDhikr.id}`, nextSession.toString());
    localStorage.setItem(`tasbeeh-life-${selectedDhikr.id}`, nextLifetime.toString());
    
    if (hapticEnabled && typeof window !== "undefined" && window.navigator && window.navigator.vibrate) {
      // Use a slightly longer, more distinct pulse
      window.navigator.vibrate(60);
    }

    if (nextSession === selectedDhikr.target) {
      triggerCelebration();
    }
  };

  const reset = () => {
    setSessionCount(0);
    localStorage.setItem(`tasbeeh-session-${selectedDhikr.id}`, '0');
  };

  const triggerCelebration = () => {
    setCelebration(`Target of ${selectedDhikr.target} Reached!`);
    setTimeout(() => setCelebration(null), 3000);
  };

  const progress = (sessionCount / selectedDhikr.target) * 100;

  return (
    <div className="min-h-screen bg-[#FDFCF8] text-slate-800 overflow-hidden relative islamic-pattern pb-24">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none opacity-40">
        <div className="absolute top-[-10%] right-[-10%] w-[600px] h-[600px] bg-primary/10 rounded-full blur-[120px]" />
      </div>

      <div className="relative z-10 container mx-auto px-6 pt-12 max-w-4xl min-h-screen flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between mb-12">
          <Link href="/quran" className="p-4 bg-white text-slate-400 rounded-2xl hover:bg-white hover:text-primary transition-all active:scale-90 shadow-sm border border-slate-100">
            <ArrowLeft className="w-6 h-6" />
          </Link>
          <div className="text-center">
            <h1 className="text-xl font-black tracking-tight uppercase text-slate-800">Mindful Dhikr</h1>
            <div className="flex items-center justify-center gap-2 text-primary text-[10px] font-bold uppercase tracking-widest mt-1">
              <Sparkles className="w-3 h-3" /> Digital Tasbeeh
            </div>
          </div>
          <button 
            onClick={() => setHapticEnabled(!hapticEnabled)}
            className={cn("p-4 rounded-2xl transition-all border shadow-sm", hapticEnabled ? "bg-primary text-white border-primary shadow-lg shadow-primary/20" : "bg-white text-slate-300 border-slate-100")}
          >
            <Vibrate className="w-6 h-6" />
          </button>
        </div>

        <div className="flex-1 flex flex-col lg:flex-row items-center justify-center gap-16 lg:gap-24">
          {/* Main Visual Counter */}
          <div className="relative flex flex-col items-center">
            {/* Progress Circle */}
            <svg className="w-80 h-80 md:w-[450px] md:h-[450px] -rotate-90">
              <circle
                cx="50%" cy="50%" r="48%"
                className="stroke-slate-200/50 fill-none"
                strokeWidth="2"
              />
              <motion.circle
                cx="50%" cy="50%" r="48%"
                className="stroke-primary fill-none"
                strokeWidth="8"
                strokeLinecap="round"
                initial={{ strokeDasharray: "0 1000" }}
                animate={{ strokeDasharray: `${(progress / 100) * 1350} 1350` }}
                transition={{ type: "spring", stiffness: 50, damping: 20 }}
              />
            </svg>

            {/* The Digital Bead */}
            <motion.button
              whileTap={{ scale: 0.94 }}
              onClick={increment}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 md:w-80 md:h-80 rounded-full bg-white shadow-[0_30px_100px_rgba(0,0,0,0.08)] border-8 border-slate-50 flex flex-col items-center justify-center group overflow-hidden"
            >
              <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="text-center relative z-10 px-8">
                <p className="font-amiri text-2xl md:text-3xl text-primary mb-2 leading-relaxed">{selectedDhikr.arabic}</p>
                <div className="text-6xl md:text-8xl font-black tracking-tighter tabular-nums mb-2 text-slate-800">
                  {sessionCount}
                </div>
                <div className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-300">Target {selectedDhikr.target}</div>
              </div>
              
              {/* Ripple Effect */}
              <AnimatePresence>
                <motion.div 
                  key={sessionCount}
                  initial={{ scale: 0, opacity: 1 }}
                  animate={{ scale: 2.5, opacity: 0 }}
                  transition={{ duration: 0.6 }}
                  className="absolute inset-0 bg-primary/10 rounded-full pointer-events-none"
                />
              </AnimatePresence>
            </motion.button>

            {/* Floating Controls */}
            <div className="absolute -bottom-8 flex items-center gap-4">
              <button onClick={reset} className="p-5 bg-white rounded-3xl hover:bg-red-50 text-slate-400 hover:text-red-500 transition-all active:scale-90 shadow-lg border border-slate-50 group">
                <RotateCcw className="w-6 h-6 group-hover:rotate-[-180deg] transition-transform duration-500" />
              </button>
              <div className="px-8 py-5 bg-white rounded-3xl shadow-lg border border-slate-50 flex items-center gap-4">
                <History className="w-5 h-5 text-primary" />
                <div className="text-left">
                  <div className="text-[9px] font-black uppercase tracking-widest text-slate-300">Lifetime</div>
                  <div className="text-sm font-bold tracking-tight text-slate-600">{lifetimeCount}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Dhikr Selector */}
          <div className="w-full max-w-sm self-start">
            <div className="flex items-center gap-3 mb-6 px-4">
              <Target className="w-5 h-5 text-primary" />
              <h3 className="text-xs font-black uppercase tracking-[0.3em] text-slate-400">Select Focus</h3>
            </div>
            
            <div className="space-y-3 relative">
              {/* Default 4 Items */}
              <div className="grid grid-cols-1 gap-3">
                {DHIKR_LIST.slice(0, 4).map((dhikr) => (
                  <button
                    key={dhikr.id}
                    onClick={() => setSelectedDhikr(dhikr)}
                    className={cn(
                      "w-full p-6 rounded-[2rem] text-left transition-all border group relative overflow-hidden",
                      selectedDhikr.id === dhikr.id
                        ? "bg-white border-primary shadow-xl shadow-primary/5 scale-[1.02]"
                        : "bg-white/50 border-slate-100 hover:border-primary/20 text-slate-500"
                    )}
                  >
                    <div className="relative z-10">
                      <div className="flex justify-between items-start mb-2">
                        <div className={cn("font-bold text-sm tracking-tight", selectedDhikr.id === dhikr.id ? "text-primary" : "text-slate-600")}>{dhikr.name}</div>
                        <div className="font-amiri text-lg opacity-40">{dhikr.arabic}</div>
                      </div>
                      <div className="text-[9px] font-bold uppercase tracking-widest opacity-40">Target {dhikr.target}</div>
                    </div>
                  </button>
                ))}
              </div>

              {/* Compact Drop-up List */}
              <div className="relative">
                <AnimatePresence>
                  {showAllDhikr && (
                    <motion.div
                      initial={{ opacity: 0, y: 20, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      className="absolute bottom-full left-0 w-full mb-4 bg-white rounded-[2rem] shadow-[0_20px_50px_rgba(0,0,0,0.1)] border border-slate-100 overflow-hidden z-20"
                    >
                      <div className="p-4 border-b border-slate-50 flex items-center justify-between bg-slate-50/50">
                        <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 px-2">Library</span>
                        <button onClick={() => setShowAllDhikr(false)} className="text-xs font-bold text-primary px-3 py-1 hover:bg-white rounded-lg transition-all">Close</button>
                      </div>
                      <div className="max-h-64 overflow-y-auto p-2 scrollbar-thin">
                        {DHIKR_LIST.slice(4).map((dhikr) => (
                          <button
                            key={dhikr.id}
                            onClick={() => {
                              setSelectedDhikr(dhikr);
                              setShowAllDhikr(false);
                            }}
                            className={cn(
                              "w-full p-4 rounded-2xl text-left transition-all flex items-center justify-between group",
                              selectedDhikr.id === dhikr.id ? "bg-primary/5 text-primary" : "hover:bg-slate-50 text-slate-600"
                            )}
                          >
                            <div>
                              <div className="font-bold text-xs">{dhikr.name}</div>
                              <div className="text-[9px] opacity-40 uppercase tracking-widest font-bold">Target {dhikr.target}</div>
                            </div>
                            <div className="font-amiri text-sm opacity-40">{dhikr.arabic}</div>
                          </button>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <button
                  onClick={() => setShowAllDhikr(!showAllDhikr)}
                  className={cn(
                    "w-full p-4 rounded-[1.5rem] border-2 border-dashed transition-all flex items-center justify-center gap-2 group",
                    showAllDhikr 
                      ? "bg-slate-100 border-slate-200 text-slate-400" 
                      : "bg-white/50 border-slate-200 text-slate-400 hover:border-primary/30 hover:text-primary"
                  )}
                >
                  <Plus className={cn("w-5 h-5 transition-transform duration-300", showAllDhikr && "rotate-45")} />
                  <span className="font-bold text-sm">{showAllDhikr ? "Hide Library" : "More Tasbeeh"}</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Success Modal */}
        <AnimatePresence>
          {celebration && (
            <motion.div 
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="fixed bottom-12 left-1/2 -translate-x-1/2 z-50 bg-primary px-8 py-5 rounded-[2rem] shadow-[0_20px_50px_rgba(16,185,129,0.3)] flex items-center gap-4"
            >
              <Trophy className="w-6 h-6 text-white" />
              <span className="text-xs font-black uppercase tracking-widest text-white">{celebration}</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
