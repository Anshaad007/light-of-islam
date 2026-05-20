"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Book, 
  Calculator, 
  History, 
  Library, 
  Search, 
  ArrowLeft,
  ChevronRight,
  TrendingUp,
  Scale,
  GraduationCap,
  Sparkles,
  Coins,
  ScrollText
} from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

const TOOLS = [
  {
    id: "zakat",
    title: "Zakat Calculator",
    desc: "Calculate your obligatory charity accurately",
    icon: Coins,
    color: "from-emerald-400 to-emerald-600",
    fields: ["Cash", "Gold", "Silver", "Business Assets"]
  },
  {
    id: "inheritance",
    title: "Inheritance Guide",
    desc: "Understand Islamic estate distribution",
    icon: Scale,
    color: "from-blue-400 to-blue-600",
    fields: ["Spouse", "Children", "Parents"]
  },
  {
    id: "history",
    title: "Islamic History",
    desc: "Explore the golden age and beyond",
    icon: History,
    color: "from-amber-400 to-amber-600",
    content: ["The Caliphates", "Scientists of Islam", "Art & Architecture"]
  },
  {
    id: "library",
    title: "Hadith Library",
    desc: "Authentic collections of the Prophet ﷺ",
    icon: Library,
    color: "from-indigo-400 to-indigo-600",
    content: ["Bukhari", "Muslim", "Riyadhus Saliheen"]
  }
];

export default function IlmPage() {
  const [activeTool, setActiveTool] = useState(TOOLS[0]);
  const [zakatValues, setZakatValues] = useState<Record<string, string>>({});

  const calculateZakat = () => {
    const total = Object.values(zakatValues).reduce((acc, val) => acc + (parseFloat(val) || 0), 0);
    return (total * 0.025).toFixed(2);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] overflow-hidden relative pb-24">
      {/* Scholarly Background Elements */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-gradient-to-b from-slate-200/50 to-transparent pointer-events-none" />
      <div className="absolute top-20 right-10 opacity-[0.03] rotate-12 pointer-events-none">
        <ScrollText className="w-96 h-96" />
      </div>

      <div className="relative z-10 container mx-auto px-6 pt-12 max-w-6xl">
        {/* Header */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-16">
          <Link href="/" className="p-4 bg-white rounded-2xl hover:bg-slate-50 text-slate-400 hover:text-slate-800 transition-all active:scale-90 border border-slate-100 shadow-sm">
            <ArrowLeft className="w-6 h-6" />
          </Link>
          
          <div className="text-center">
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 bg-slate-800 text-white rounded-full text-[10px] font-black uppercase tracking-[0.2em] mb-4 shadow-xl"
            >
              <GraduationCap className="w-3 h-3" /> Center for Research & Wisdom
            </motion.div>
            <h1 className="text-5xl md:text-7xl font-black tracking-tighter text-slate-800">
              Ilm <span className="text-primary italic">Hub</span>
            </h1>
          </div>

          <div className="flex items-center gap-4 bg-white p-2 rounded-2xl border border-slate-100 shadow-sm">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input 
                type="text" 
                placeholder="Search resources..." 
                className="bg-slate-50 border-none rounded-xl py-3 pl-10 pr-4 text-sm w-48 md:w-64 focus:ring-2 focus:ring-primary/20 transition-all outline-none"
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Sidebar Tools Navigation */}
          <div className="lg:col-span-4 space-y-4">
            <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 px-4 mb-4">Scholarly Tools</h3>
            <div className="space-y-3">
              {TOOLS.map((tool) => (
                <button
                  key={tool.id}
                  onClick={() => setActiveTool(tool)}
                  className={cn(
                    "w-full p-6 rounded-[2rem] text-left transition-all border flex items-center gap-5 group relative overflow-hidden",
                    activeTool.id === tool.id
                      ? "bg-white border-primary shadow-2xl shadow-slate-200 scale-[1.02]"
                      : "bg-white/50 border-slate-100 hover:border-slate-300 text-slate-500"
                  )}
                >
                  <div className={cn(
                    "w-12 h-12 rounded-2xl flex items-center justify-center text-white bg-gradient-to-br shadow-lg group-hover:rotate-6 transition-transform",
                    tool.color
                  )}>
                    <tool.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <div className={cn("font-black text-sm mb-0.5 transition-colors", activeTool.id === tool.id ? "text-slate-800" : "text-slate-500")}>
                      {tool.title}
                    </div>
                    <div className="text-[10px] font-bold opacity-60 uppercase tracking-widest leading-none">
                      {tool.desc}
                    </div>
                  </div>
                </button>
              ))}
            </div>

            <div className="mt-8 p-8 rounded-[2.5rem] bg-slate-900 text-white relative overflow-hidden group">
               <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity" />
               <Sparkles className="w-8 h-8 text-primary mb-4" />
               <h4 className="text-xl font-black mb-2">Request Fatwa</h4>
               <p className="text-xs text-slate-400 leading-relaxed mb-6">Have a complex question? Connect with verified scholars for authentic guidance.</p>
               <button className="w-full py-4 bg-primary text-white rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-lg shadow-primary/20 active:scale-95 transition-all">
                 Ask a Question
               </button>
            </div>
          </div>

          {/* Main Content Area */}
          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTool.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="bg-white rounded-[3rem] p-8 md:p-12 border border-slate-100 shadow-2xl shadow-slate-200/50 min-h-[600px] flex flex-col"
              >
                <div className="flex items-center justify-between mb-12">
                   <div className="flex items-center gap-4">
                      <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center text-white bg-gradient-to-br shadow-xl", activeTool.color)}>
                        <activeTool.icon className="w-7 h-7" />
                      </div>
                      <div>
                        <h2 className="text-3xl font-black text-slate-800 tracking-tight">{activeTool.title}</h2>
                        <p className="text-slate-500 font-medium">{activeTool.desc}</p>
                      </div>
                   </div>
                   <div className="hidden md:flex items-center gap-2 px-4 py-2 bg-slate-50 rounded-full border border-slate-100 text-[10px] font-black uppercase tracking-widest text-slate-400">
                      <TrendingUp className="w-3 h-3 text-primary" /> Authority Source
                   </div>
                </div>

                <div className="flex-1">
                  {activeTool.id === "zakat" && (
                    <div className="space-y-8">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {activeTool.fields?.map((field) => (
                          <div key={field} className="space-y-2">
                             <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-4">{field}</label>
                             <input 
                                type="number" 
                                placeholder="0.00" 
                                onChange={(e) => setZakatValues({ ...zakatValues, [field]: e.target.value })}
                                className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-5 px-6 font-bold focus:ring-2 focus:ring-primary/20 transition-all outline-none"
                             />
                          </div>
                        ))}
                      </div>

                      <div className="mt-12 p-10 rounded-[2.5rem] bg-emerald-50 border border-emerald-100 flex flex-col md:flex-row items-center justify-between gap-8">
                         <div>
                            <h4 className="text-emerald-800 font-black text-xl mb-1">Your Total Zakat</h4>
                            <p className="text-emerald-600 text-sm">Calculated at the standard 2.5% rate</p>
                         </div>
                         <div className="text-5xl font-black text-emerald-600 tracking-tighter">
                            ${calculateZakat()}
                         </div>
                      </div>
                    </div>
                  )}

                  {activeTool.id === "inheritance" && (
                    <div className="flex flex-col items-center justify-center py-20 text-center">
                       <Scale className="w-20 h-20 text-blue-500 mb-8 opacity-20" />
                       <h4 className="text-2xl font-black text-slate-800 mb-4">Module Initializing</h4>
                       <p className="text-slate-500 max-w-sm mb-8">This module follows strict Shariah inheritance laws. Please enter family structure to calculate shares.</p>
                       <button className="px-10 py-4 bg-blue-500 text-white rounded-2xl font-black shadow-lg shadow-blue-100">Begin Distribution</button>
                    </div>
                  )}

                  {(activeTool.id === "history" || activeTool.id === "library") && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                       {activeTool.content?.map((item, i) => (
                         <div key={i} className="p-6 rounded-[2rem] bg-slate-50 border border-slate-100 hover:border-primary/30 hover:bg-white transition-all group cursor-pointer">
                            <div className="flex items-center justify-between">
                               <div className="font-bold text-slate-800">{item}</div>
                               <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-primary transition-all" />
                            </div>
                         </div>
                       ))}
                    </div>
                  )}
                </div>

                {/* Footer Insight */}
                <div className="mt-12 pt-8 border-t border-slate-50 flex items-center gap-3 text-slate-400 italic text-xs">
                   <Book className="w-4 h-4 text-primary" />
                   "Verily, the seeking of knowledge is an obligation upon every Muslim."
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
