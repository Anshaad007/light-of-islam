"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Heart, 
  Users, 
  BookMarked, 
  Sparkles, 
  ArrowLeft,
  ChevronRight,
  Flower2,
  Gem,
  Coffee,
  Lightbulb
} from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

const SECTIONS = [
  {
    id: "sahabiyat",
    title: "The Sahabiyat",
    desc: "Inspiring legacies of the Mothers of Believers",
    icon: Gem,
    color: "from-rose-400 to-rose-500",
    content: [
      { name: "Khadija bint Khuwaylid", role: "The First Believer", story: "The pillar of support for the Prophet ﷺ..." },
      { name: "Aisha bint Abu Bakr", role: "The Scholar", story: "A fountain of knowledge and narrator of Hadith..." },
      { name: "Fatima bint Muhammad", role: "The Radiant", story: "The leader of the women of Paradise..." }
    ]
  },
  {
    id: "wellness",
    title: "Spirit & Soul",
    desc: "Mindfulness and spiritual wellness for sisters",
    icon: Flower2,
    color: "from-emerald-400 to-emerald-500",
    content: [
      { title: "Daily Morning Adhkar", category: "Spirituality" },
      { title: "Self-Care in Islam", category: "Wellness" },
      { title: "Managing Burnout", category: "Mindset" }
    ]
  },
  {
    id: "fiqh",
    title: "Sisters' Fiqh",
    desc: "Practical guidance for modern Muslimahs",
    icon: BookMarked,
    color: "from-amber-400 to-amber-500",
    content: [
      { title: "Prayer & Purity", desc: "Common questions and answers" },
      { title: "Fasting & Health", desc: "Guidance for Ramadan" },
      { title: "Marriage & Family", desc: "Islamic perspectives" }
    ]
  },
  {
    id: "circle",
    title: "Community Circle",
    desc: "Connect and grow with your sisters",
    icon: Users,
    color: "from-indigo-400 to-indigo-500",
    content: []
  }
];

export default function SistersPage() {
  const [activeTab, setActiveTab] = useState(SECTIONS[0]);

  return (
    <div className="min-h-screen bg-[#FFF9F9] overflow-hidden relative pb-24">
      {/* Background Aesthetic */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-rose-100/30 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/3" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-emerald-100/20 rounded-full blur-[100px] translate-y-1/3 -translate-x-1/4" />

      <div className="relative z-10 container mx-auto px-6 pt-12 max-w-5xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-16">
          <Link href="/" className="p-4 bg-white rounded-2xl hover:bg-rose-50 text-rose-300 hover:text-rose-500 transition-all active:scale-90 border border-rose-100/50 shadow-sm">
            <ArrowLeft className="w-6 h-6" />
          </Link>
          <div className="text-center">
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 bg-rose-500 text-white rounded-full text-[10px] font-black uppercase tracking-[0.2em] mb-4 shadow-lg shadow-rose-200"
            >
              <Sparkles className="w-3 h-3" /> Empowering the Ummah
            </motion.div>
            <h1 className="text-4xl md:text-6xl font-black tracking-tighter text-slate-800">
              Sisters' <span className="text-rose-500 italic font-amiri">Corner</span>
            </h1>
          </div>
          <div className="w-14" />
        </div>

        {/* Hero Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-24">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <h2 className="text-3xl md:text-5xl font-black text-slate-800 leading-tight mb-6">
              A space to <span className="text-emerald-500">flourish</span> in faith and sisterhood.
            </h2>
            <p className="text-lg text-slate-500 leading-relaxed mb-8">
              Explore resources tailored for the modern Muslim woman, from the timeless wisdom of the Sahabiyat to practical wellness for your daily life.
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="px-8 py-4 bg-rose-500 text-white rounded-2xl font-bold shadow-xl shadow-rose-200 hover:scale-105 transition-all active:scale-95">
                Join the Circle
              </button>
              <button className="px-8 py-4 bg-white text-slate-600 rounded-2xl font-bold border border-slate-100 hover:bg-slate-50 transition-all active:scale-95">
                View Resources
              </button>
            </div>
          </motion.div>
          <div className="relative">
            <div className="aspect-[4/5] rounded-[3rem] bg-gradient-to-br from-rose-100 to-emerald-50 overflow-hidden shadow-2xl relative">
               <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1590073844006-33379778ae09?auto=format&fit=crop&q=80&w=800')] bg-cover bg-center mix-blend-overlay opacity-60" />
               <div className="absolute inset-0 bg-gradient-to-t from-rose-200/40 to-transparent" />
            </div>
            {/* Floating Card */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute -bottom-6 -right-6 p-6 bg-white rounded-3xl shadow-xl border border-rose-50 max-w-[240px]"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600">
                  <Flower2 className="w-6 h-6" />
                </div>
                <div className="text-xs font-black text-slate-800 uppercase tracking-widest">Quote of the Day</div>
              </div>
              <p className="text-sm text-slate-500 italic leading-relaxed">
                "Be like a flower that gives its fragrance even to the hand that crushes it."
              </p>
            </motion.div>
          </div>
        </div>

        {/* Feature Tabs */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {SECTIONS.map((section) => (
            <button
              key={section.id}
              onClick={() => setActiveTab(section)}
              className={cn(
                "p-6 rounded-[2rem] text-left transition-all border-2 group",
                activeTab.id === section.id
                  ? "bg-white border-rose-500/20 shadow-xl shadow-rose-500/5"
                  : "bg-white/50 border-transparent hover:border-rose-100 hover:bg-white"
              )}
            >
              <div className={cn(
                "w-12 h-12 rounded-2xl flex items-center justify-center mb-4 text-white shadow-lg bg-gradient-to-br",
                section.color
              )}>
                <section.icon className="w-6 h-6" />
              </div>
              <div className="font-black text-slate-800 mb-1">{section.title}</div>
              <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-tight">{section.desc}</div>
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="bg-white rounded-[3rem] p-10 border border-rose-100/50 shadow-2xl shadow-rose-500/5"
          >
             <div className="flex items-center gap-4 mb-12">
                <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center text-white bg-gradient-to-br", activeTab.color)}>
                  <activeTab.icon className="w-7 h-7" />
                </div>
                <div>
                  <h3 className="text-2xl font-black text-slate-800">{activeTab.title}</h3>
                  <p className="text-slate-500">{activeTab.desc}</p>
                </div>
             </div>

             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {activeTab.id === "sahabiyat" && activeTab.content.map((item: any, i) => (
                  <div key={i} className="p-8 rounded-[2rem] bg-rose-50/50 border border-rose-100/50 group cursor-pointer hover:bg-white transition-all shadow-sm hover:shadow-md">
                    <div className="text-xs font-black text-rose-500 uppercase tracking-widest mb-2">{item.role}</div>
                    <h4 className="text-xl font-black text-slate-800 mb-4">{item.name}</h4>
                    <p className="text-sm text-slate-500 leading-relaxed mb-6">{item.story}</p>
                    <div className="flex items-center gap-2 text-xs font-black text-rose-400 uppercase tracking-widest group-hover:gap-3 transition-all">
                      Read Legacy <ChevronRight className="w-4 h-4" />
                    </div>
                  </div>
                ))}

                {activeTab.id === "wellness" && activeTab.content.map((item: any, i) => (
                  <div key={i} className="p-8 rounded-[2rem] bg-emerald-50/50 border border-emerald-100/50 flex items-center gap-4 group cursor-pointer hover:bg-white transition-all">
                    <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-emerald-500 shadow-sm">
                      <Flower2 className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="text-[10px] font-black text-emerald-500 uppercase tracking-widest">{item.category}</div>
                      <div className="font-bold text-slate-800 group-hover:text-emerald-600 transition-colors">{item.title}</div>
                    </div>
                  </div>
                ))}

                {activeTab.id === "fiqh" && activeTab.content.map((item: any, i) => (
                  <div key={i} className="p-8 rounded-[2rem] bg-amber-50/50 border border-amber-100/50">
                    <h4 className="font-black text-slate-800 mb-2">{item.title}</h4>
                    <p className="text-sm text-slate-500 mb-4">{item.desc}</p>
                    <button className="w-full py-3 bg-white rounded-2xl text-amber-600 font-black text-[10px] uppercase tracking-widest shadow-sm hover:shadow-md transition-all">
                      Explore Topics
                    </button>
                  </div>
                ))}

                {activeTab.id === "circle" && (
                  <div className="col-span-full py-12 flex flex-col items-center text-center">
                    <div className="w-24 h-24 bg-indigo-50 rounded-full flex items-center justify-center text-indigo-500 mb-6">
                      <Users className="w-10 h-10" />
                    </div>
                    <h4 className="text-2xl font-black text-slate-800 mb-2">Private Community</h4>
                    <p className="text-slate-500 max-w-sm mb-8">Join a safe and supportive space to share, connect, and grow with sisters from around the world.</p>
                    <button className="px-10 py-4 bg-indigo-500 text-white rounded-2xl font-black shadow-lg shadow-indigo-100 active:scale-95 transition-all">
                      Request Invitation
                    </button>
                  </div>
                )}
             </div>
          </motion.div>
        </AnimatePresence>

        {/* Newsletter / CTA */}
        <div className="mt-24 p-12 rounded-[3rem] bg-slate-900 text-white relative overflow-hidden">
           <div className="absolute top-0 right-0 w-96 h-96 bg-rose-500/20 rounded-full blur-[80px] translate-x-1/3 -translate-y-1/2" />
           <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
              <div>
                <h3 className="text-3xl font-black mb-3 italic font-amiri">Grow with us.</h3>
                <p className="text-slate-400 max-w-md">Join our weekly newsletter for spiritual reminders, sisterhood stories, and exclusive event invites.</p>
              </div>
              <div className="flex w-full md:w-auto gap-2">
                 <input type="email" placeholder="Email Address" className="bg-white/10 border border-white/10 rounded-2xl px-6 py-4 outline-none focus:ring-2 focus:ring-rose-500/50 transition-all flex-1 md:w-64" />
                 <button className="px-8 py-4 bg-rose-500 rounded-2xl font-black hover:bg-rose-600 transition-all active:scale-95">Subscribe</button>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
