"use client";

import React from "react";
import { motion } from "framer-motion";
import { 
  Heart, 
  Sparkles, 
  Users, 
  Flower, 
  Moon, 
  Sun, 
  MessageCircle, 
  ArrowLeft,
  ArrowRight,
  ShieldCheck,
  Zap,
  Coffee
} from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

const SANCTUARY_CARDS = [
  {
    title: "Spiritual Well-being",
    description: "Nurturing your relationship with Allah through dedicated Duas and reflections for women.",
    icon: Flower,
    color: "bg-pink-500/10 text-pink-600",
    image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=400",
  },
  {
    title: "Sisters Community",
    description: "A safe and supportive space to connect, share experiences, and grow together.",
    icon: Users,
    color: "bg-purple-500/10 text-purple-600",
  },
  {
    title: "Wellness & Health",
    description: "Islamic perspectives on physical and mental health, self-care, and balance.",
    icon: Heart,
    color: "bg-emerald-500/10 text-emerald-600",
  },
];

const DAILY_INSIGHTS = [
  { icon: Sun, text: "The Prophet ﷺ said: 'The world is enjoyment, and the best of its enjoyment is a righteous woman.'", ref: "[Muslim]" },
  { icon: Moon, text: "Self-care is not selfish; it's an amana (trust) from Allah to look after your mind and body.", ref: "Reflection" },
];

export default function SistersCornerPage() {
  return (
    <div className="min-h-screen bg-[#fffcfc] islamic-pattern py-24 px-4 md:px-8">
      <div className="max-w-6xl mx-auto">
        <Link href="/" className="inline-flex items-center gap-2 text-[#b5838d] font-bold hover:gap-3 transition-all mb-12 group">
          <ArrowLeft className="w-5 h-5" />
          Back to Home
        </Link>

        <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-pink-100 text-pink-600 text-sm font-bold border border-pink-200 mb-6">
              <Sparkles className="w-4 h-4" />
              Your sacred sanctuary
            </div>
            <h1 className="text-5xl md:text-7xl font-black tracking-tighter text-[#6d597a] mb-8">
              Sisters' <br />
              <span className="text-pink-500 italic font-amiri">Corner</span>
            </h1>
            <p className="text-xl text-[#6d597a]/70 leading-relaxed mb-10 max-w-xl">
              A dedicated space for Muslim women to find inspiration, connect with like-minded sisters, and grow in their journey of faith and self-discovery.
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="px-8 py-4 rounded-2xl bg-[#6d597a] text-white font-bold shadow-xl shadow-purple-900/20 hover:scale-105 active:scale-95 transition-all">
                Join Community
              </button>
              <button className="px-8 py-4 rounded-2xl bg-white border border-pink-200 text-[#b5838d] font-bold hover:bg-pink-50 transition-all">
                Explore Resources
              </button>
            </div>
          </motion.div>

          <div className="relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1 }}
              className="relative z-10 rounded-[4rem] overflow-hidden shadow-2xl"
            >
              <img 
                src="https://images.unsplash.com/photo-1609599006353-e629aaabfeae?auto=format&fit=crop&q=80&w=800" 
                alt="Sanctuary" 
                className="w-full h-[600px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#6d597a]/60 via-transparent to-transparent" />
            </motion.div>
            
            {/* Floating Accents */}
            <motion.div 
              animate={{ y: [0, -20, 0] }} 
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-10 -right-10 w-32 h-32 bg-pink-100 rounded-full blur-3xl opacity-60" 
            />
            <motion.div 
              animate={{ y: [0, 20, 0] }} 
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-10 -left-10 w-48 h-48 bg-purple-100 rounded-full blur-3xl opacity-60" 
            />
          </div>
        </div>

        {/* Feature Cards */}
        <div className="grid md:grid-cols-3 gap-8 mb-24">
          {SANCTUARY_CARDS.map((card, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -10 }}
              className="bg-white p-10 rounded-[3rem] border border-pink-100 shadow-xl shadow-pink-900/5 hover:shadow-2xl transition-all group"
            >
              <div className={cn(
                "w-16 h-16 rounded-[2rem] flex items-center justify-center mb-8 transition-transform group-hover:rotate-12",
                card.color
              )}>
                <card.icon className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-[#6d597a] mb-4">{card.title}</h3>
              <p className="text-[#6d597a]/60 leading-relaxed mb-8">{card.description}</p>
              <div className="flex items-center gap-2 text-pink-500 font-bold text-sm">
                Learn More <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Daily Insights Bento */}
        <div className="grid md:grid-cols-12 gap-8">
          <div className="md:col-span-8 bg-[#6d597a] p-12 rounded-[3.5rem] text-white relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-12 opacity-10 group-hover:scale-125 transition-transform duration-1000">
              <Coffee className="w-48 h-48" />
            </div>
            <div className="relative z-10 max-w-xl">
              <h4 className="text-xs font-black uppercase tracking-widest opacity-60 mb-6">Daily Insight</h4>
              <p className="text-3xl font-medium leading-tight mb-8">
                "Allah does not look at your bodies or your appearances, but He looks at your hearts and your deeds."
              </p>
              <div className="text-sm font-bold opacity-60">Hadith - Sahih Muslim</div>
            </div>
          </div>

          <div className="md:col-span-4 bg-pink-50 p-12 rounded-[3.5rem] border border-pink-100 flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center text-pink-500 shadow-sm mb-6">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h4 className="text-xl font-bold text-[#6d597a] mb-2">Safe Space</h4>
              <p className="text-sm text-[#6d597a]/60 leading-relaxed">
                Verification required for community access to ensure a safe environment for all sisters.
              </p>
            </div>
            <button className="mt-8 text-pink-500 font-bold text-sm flex items-center gap-2">
              Get Verified <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
