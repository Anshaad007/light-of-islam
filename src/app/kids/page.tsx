"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Star, 
  Moon, 
  Sun, 
  Heart, 
  BookOpen, 
  Music, 
  Gamepad2, 
  ArrowLeft,
  Sparkles,
  ChevronRight,
  Smile,
  GraduationCap
} from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

const KIDS_MODULES = [
  {
    id: "stories",
    title: "Prophet Stories",
    desc: "Amazing tales of courage and faith",
    icon: BookOpen,
    color: "bg-orange-500",
    shadow: "shadow-orange-200",
    content: [
      { title: "Nuh (AS) & the Ark", story: "Prophet Nuh (AS) built a giant ship to save the animals..." },
      { title: "Yunus (AS) & the Whale", story: "Prophet Yunus (AS) stayed inside a big whale and prayed to Allah..." },
      { title: "Ibrahim (AS) & the Fire", story: "Allah protected Prophet Ibrahim (AS) from the heat..." }
    ]
  },
  {
    id: "arabic",
    title: "Arabic Letters",
    desc: "Learn the alphabet with fun sounds",
    icon: Music,
    color: "bg-sky-500",
    shadow: "shadow-sky-200",
    content: ["Alif", "Ba", "Ta", "Tha", "Jeem"]
  },
  {
    id: "duas",
    title: "Mini Duas",
    desc: "Special words for your daily life",
    icon: Heart,
    color: "bg-rose-500",
    shadow: "shadow-rose-200",
    content: [
      { title: "Before Sleeping", dua: "Bismika Allahumma amutu wa ahya" },
      { title: "Before Eating", dua: "Bismillah" },
      { title: "Waking Up", dua: "Alhamdulillah" }
    ]
  },
  {
    id: "quiz",
    title: "Faith Fun Quiz",
    desc: "Test your knowledge and win stars!",
    icon: Gamepad2,
    color: "bg-indigo-500",
    shadow: "shadow-indigo-200",
    content: []
  }
];

export default function KidsPage() {
  const [activeTab, setActiveTab] = useState(KIDS_MODULES[0]);

  return (
    <div className="min-h-screen bg-[#FFFBEB] overflow-hidden relative pb-24">
      {/* Playful Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden">
        <motion.div 
          animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
          transition={{ duration: 4, repeat: Infinity }}
          className="absolute top-20 right-10 text-yellow-400 opacity-20"
        >
          <Sun className="w-32 h-32 fill-current" />
        </motion.div>
        <motion.div 
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 3, repeat: Infinity }}
          className="absolute bottom-20 left-10 text-sky-400 opacity-20"
        >
          <Star className="w-24 h-24 fill-current" />
        </motion.div>
      </div>

      <div className="relative z-10 container mx-auto px-6 pt-12 max-w-5xl">
        {/* Header */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-16">
          <Link href="/" className="group flex items-center gap-3 px-6 py-3 bg-white rounded-full shadow-lg hover:shadow-xl transition-all active:scale-95">
            <ArrowLeft className="w-5 h-5 text-orange-500 group-hover:-translate-x-1 transition-transform" />
            <span className="font-black text-slate-700 uppercase tracking-tight">Home</span>
          </Link>

          <div className="text-center">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-yellow-400 text-white rounded-full font-black text-[10px] uppercase tracking-widest shadow-lg mb-4"
            >
              <Sparkles className="w-3 h-3" /> Little Believer
            </motion.div>
            <h1 className="text-5xl md:text-7xl font-black tracking-tighter text-slate-800">
              Kids <span className="text-orange-500 italic">Corner</span>
            </h1>
          </div>

          <div className="flex items-center gap-2 px-6 py-3 bg-white rounded-full shadow-lg">
            <Smile className="w-6 h-6 text-yellow-400" />
            <span className="font-bold text-slate-600">Level 1</span>
          </div>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
          {KIDS_MODULES.map((module) => (
            <button
              key={module.id}
              onClick={() => setActiveTab(module)}
              className={cn(
                "p-6 rounded-[2.5rem] transition-all flex flex-col items-center gap-3 border-4 text-center group",
                activeTab.id === module.id
                  ? cn("bg-white", module.color.replace("bg-", "border-"), module.shadow)
                  : "bg-white/50 border-transparent hover:bg-white hover:border-slate-100"
              )}
            >
              <div className={cn(
                "w-14 h-14 rounded-2xl flex items-center justify-center transition-all group-hover:rotate-12",
                module.color,
                "text-white shadow-lg"
              )}>
                <module.icon className="w-7 h-7" />
              </div>
              <div className="space-y-1">
                <div className="font-black text-sm text-slate-800">{module.title}</div>
                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{module.desc}</div>
              </div>
            </button>
          ))}
        </div>

        {/* Active Module Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="bg-white rounded-[3rem] p-8 md:p-12 shadow-2xl shadow-slate-200 relative overflow-hidden"
          >
            <div className={cn("absolute top-0 right-0 w-64 h-64 opacity-5 rounded-full -translate-y-1/2 translate-x-1/2", activeTab.color)} />
            
            <div className="relative z-10">
              <div className="flex items-center gap-4 mb-12">
                <div className={cn("w-16 h-16 rounded-3xl flex items-center justify-center text-white", activeTab.color)}>
                  <activeTab.icon className="w-8 h-8" />
                </div>
                <div>
                  <h2 className="text-3xl font-black text-slate-800">{activeTab.title}</h2>
                  <p className="text-slate-500 font-medium">{activeTab.desc}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {activeTab.id === "stories" && activeTab.content.map((item: any, i) => (
                  <motion.div 
                    key={i}
                    whileHover={{ scale: 1.02 }}
                    className="p-8 rounded-[2.5rem] bg-slate-50 border-2 border-slate-100 group cursor-pointer"
                  >
                    <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm mb-6">
                      <BookOpen className="w-6 h-6 text-orange-500" />
                    </div>
                    <h3 className="text-xl font-black text-slate-800 mb-4">{item.title}</h3>
                    <p className="text-sm text-slate-500 leading-relaxed mb-6 line-clamp-3">
                      {item.story}
                    </p>
                    <div className="flex items-center gap-2 text-orange-500 font-black text-xs uppercase tracking-widest group-hover:gap-3 transition-all">
                      Read Story <ChevronRight className="w-4 h-4" />
                    </div>
                  </motion.div>
                ))}

                {activeTab.id === "arabic" && activeTab.content.map((letter: any, i) => (
                  <motion.div 
                    key={i}
                    whileHover={{ scale: 1.1, rotate: [0, -5, 5, 0] }}
                    className="aspect-square rounded-[2rem] bg-sky-50 border-4 border-sky-100 flex items-center justify-center group cursor-pointer"
                  >
                    <div className="text-center">
                      <div className="font-amiri text-6xl text-sky-600 mb-2">{letter}</div>
                      <div className="font-black text-xs text-sky-400 uppercase tracking-widest">{letter}</div>
                    </div>
                  </motion.div>
                ))}

                {activeTab.id === "duas" && activeTab.content.map((item: any, i) => (
                  <motion.div 
                    key={i}
                    className="p-8 rounded-[2.5rem] bg-rose-50 border-2 border-rose-100"
                  >
                    <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm mb-6">
                      <Heart className="w-6 h-6 text-rose-500" />
                    </div>
                    <h3 className="text-xl font-black text-slate-800 mb-4">{item.title}</h3>
                    <p className="font-amiri text-2xl text-rose-600 mb-4 text-right">
                      {item.dua}
                    </p>
                    <button className="w-full py-3 bg-white rounded-2xl text-rose-500 font-black text-[10px] uppercase tracking-widest shadow-sm hover:shadow-md transition-all">
                      Listen
                    </button>
                  </motion.div>
                ))}

                {activeTab.id === "quiz" && (
                  <div className="col-span-full py-12 flex flex-col items-center text-center">
                    <div className="w-32 h-32 bg-indigo-50 rounded-full flex items-center justify-center mb-8">
                      <GraduationCap className="w-16 h-16 text-indigo-500" />
                    </div>
                    <h3 className="text-2xl font-black text-slate-800 mb-4">Ready to Play?</h3>
                    <p className="text-slate-500 max-w-sm mb-8">Answer fun questions about Islam and earn colorful stars for your collection!</p>
                    <button className="px-12 py-5 bg-indigo-500 text-white rounded-full font-black shadow-xl shadow-indigo-100 hover:scale-105 transition-all active:scale-95">
                      Start Quiz
                    </button>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Footer Banner */}
        <div className="mt-16 p-10 bg-gradient-to-r from-orange-400 to-yellow-400 rounded-[3rem] text-white flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex flex-col items-center md:items-start gap-4">
            <div className="p-3 bg-white/20 rounded-2xl">
              <Star className="w-8 h-8 fill-current" />
            </div>
            <div className="text-center md:text-left">
              <h3 className="text-2xl font-black">Daily Challenge!</h3>
              <p className="font-bold opacity-80">Can you learn one new Dua today?</p>
            </div>
          </div>
          <button className="px-8 py-4 bg-white text-orange-500 rounded-full font-black shadow-lg hover:scale-105 transition-all active:scale-95">
            I'm Ready!
          </button>
        </div>
      </div>
    </div>
  );
}
