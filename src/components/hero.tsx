"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Play, Star as StarIcon, Clock } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export function Hero() {
  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden bg-background islamic-pattern">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 right-0 -translate-y-1/4 translate-x-1/4 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px] -z-10 opacity-60" />
      <div className="absolute bottom-0 left-0 translate-y-1/4 -translate-x-1/4 w-[400px] h-[400px] bg-accent/20 rounded-full blur-[100px] -z-10 opacity-40" />
      
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="flex-1 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 text-accent text-sm font-semibold mb-6 shadow-sm border border-accent/20"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
              </span>
              بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ
            </motion.div>
            
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-5xl md:text-6xl lg:text-8xl font-black tracking-tighter text-primary leading-[1.05] mb-8"
            >
              Turn to Allah <br />
              <span className="text-accent italic font-amiri bg-clip-text text-transparent bg-gradient-to-r from-accent to-gold">Before You Return</span> <br />
              to Allah.
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-lg md:text-xl text-foreground/60 max-w-2xl mx-auto lg:mx-0 mb-12 leading-relaxed font-medium"
            >
              The Heart That Beats For Allah Is Always A Stranger Among The Hearts That Beat For The Dunya.
            </motion.p>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-4"
            >
              <Link
                href="#explore"
                className="inline-flex items-center justify-center rounded-2xl bg-primary px-8 py-4 text-base font-bold text-primary-foreground transition-all hover:scale-[1.05] active:scale-[0.95] shadow-2xl shadow-primary/30 group"
              >
                Start Your Journey
                <ArrowRight className="ml-2 w-6 h-6 transition-transform group-hover:translate-x-2" />
              </Link>
              <Link
                href="#about"
                className="inline-flex items-center justify-center rounded-2xl bg-white border border-border/50 px-8 py-4 text-base font-bold text-foreground transition-all hover:bg-slate-50 hover:border-slate-300 active:scale-[0.95] shadow-sm"
              >
                <Play className="mr-2 w-5 h-5 fill-current text-accent" />
                Learn More
              </Link>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="flex-1 relative hidden lg:flex items-center justify-center perspective-2000"
          >
            <div className="relative w-[500px] h-[500px] flex items-center justify-center">
               <InteractiveKaaba />

               {/* Interaction Label */}
               <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3">
                  <div className="flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/10 rounded-full text-[9px] font-black uppercase tracking-[0.3em] text-accent/60">
                     Interactive Sanctuary
                  </div>
                  <div className="text-xs font-bold text-primary/40 flex items-center gap-2">
                     <motion.div animate={{ x: [-5, 5, -5] }} transition={{ repeat: Infinity, duration: 2 }} className="w-1.5 h-1.5 bg-gold rounded-full" />
                     Spin or Tilt to Explore
                  </div>
               </div>

               {/* Atmospheric Glow */}
               <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-primary/5 blur-[150px] rounded-full -z-20" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function InteractiveKaaba() {
  const [rotation, setRotation] = React.useState({ x: 0, y: 0 });

  const handleDrag = (event: any, info: any) => {
    setRotation({
      x: rotation.x - info.delta.y * 0.5,
      y: rotation.y + info.delta.x * 0.5,
    });
  };

  return (
    <motion.div 
      drag
      dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
      dragElastic={0}
      onDrag={handleDrag}
      style={{ transformStyle: "preserve-3d", rotateX: rotation.x, rotateY: rotation.y }}
      whileHover={{ cursor: "grab" }}
      whileTap={{ cursor: "grabbing" }}
      className="relative w-72 h-72"
    >
       {/* Noor Light Effect (Internal) */}
       <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full scale-150 animate-pulse" />

       {/* Faces */}
       {/* Front Face with Golden Door */}
       <div className="absolute inset-0 bg-slate-900 border border-white/5 shadow-2xl overflow-hidden" style={{ transform: "translateZ(144px)" }}>
          {/* Kiswa Vertical Pleats */}
          <div className="absolute inset-0 opacity-20 bg-[linear-gradient(90deg,transparent_0%,rgba(255,255,255,0.1)_50%,transparent_100%)] bg-[length:4px_100%]" />
          
          <div className="absolute top-1/4 left-0 w-full h-2 bg-gold/80 shadow-[0_0_20px_rgba(255,215,0,0.4)] flex items-center overflow-hidden">
             <div className="whitespace-nowrap text-[8px] font-black text-slate-900/40 uppercase tracking-widest px-4 animate-scroll-text">
                سُبْحَانَ اللَّهِ وَبِحَمْدِهِ سُبْحَانَ اللَّهِ الْعَظِيمِ • لَا إِلٰهَ إِلَّا اللّٰهُ مُحَمَّدٌ رَسُولُ اللّٰهِ
             </div>
          </div>

          {/* Calligraphy Medallion */}
          <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-8 h-8 rounded-full border border-gold/30 bg-gold/5 flex items-center justify-center">
             <div className="text-[6px] font-black text-gold/40">اللّٰه</div>
          </div>

          {/* Golden Door (Bab al-Kaaba) */}
          <div className="absolute bottom-0 right-8 w-20 h-32 bg-gradient-to-t from-gold to-amber-300 border-2 border-amber-600/50 shadow-[0_0_30px_rgba(255,215,0,0.3)] flex flex-col items-center justify-center">
             <div className="w-1 h-12 bg-amber-900/20 rounded-full" />
             <div className="mt-2 text-[6px] font-black text-amber-900/60 text-center px-1 uppercase tracking-tighter">Gateway of Mercy</div>
          </div>

          {/* Black Stone Corner (Hajar al-Aswad) */}
          <div className="absolute bottom-2 left-0 w-6 h-6 bg-slate-950 rounded-full border-2 border-white/20 shadow-[0_0_15px_rgba(255,255,255,0.2)] flex items-center justify-center">
             <div className="w-2 h-2 bg-slate-900 rounded-full" />
          </div>
       </div>

       {/* Back Face */}
       <div className="absolute inset-0 bg-slate-900 border border-white/5 overflow-hidden" style={{ transform: "rotateY(180deg) translateZ(144px)" }}>
          <div className="absolute inset-0 opacity-20 bg-[linear-gradient(90deg,transparent_0%,rgba(255,255,255,0.1)_50%,transparent_100%)] bg-[length:4px_100%]" />
          <div className="absolute top-1/4 left-0 w-full h-2 bg-gold/80" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full border border-gold/30 bg-gold/5 flex items-center justify-center">
             <div className="text-[6px] font-black text-gold/40">اللّٰه</div>
          </div>
       </div>

       {/* Right Face */}
       <div className="absolute inset-0 bg-slate-800 border border-white/5 overflow-hidden" style={{ transform: "rotateY(90deg) translateZ(144px)" }}>
          <div className="absolute inset-0 opacity-20 bg-[linear-gradient(90deg,transparent_0%,rgba(255,255,255,0.1)_50%,transparent_100%)] bg-[length:4px_100%]" />
          <div className="absolute top-1/4 left-0 w-full h-2 bg-gold/80" />
       </div>

       {/* Left Face */}
       <div className="absolute inset-0 bg-slate-800 border border-white/5 overflow-hidden" style={{ transform: "rotateY(-90deg) translateZ(144px)" }}>
          <div className="absolute inset-0 opacity-20 bg-[linear-gradient(90deg,transparent_0%,rgba(255,255,255,0.1)_50%,transparent_100%)] bg-[length:4px_100%]" />
          <div className="absolute top-1/4 left-0 w-full h-2 bg-gold/80" />
       </div>

       {/* Top Face with Mizab al-Rahmah */}
       <div className="absolute inset-0 bg-slate-950 border border-white/10" style={{ transform: "rotateX(90deg) translateZ(144px)" }}>
          {/* Roof Textures */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.05)_0%,transparent_70%)]" />
          
          {/* Mizab al-Rahmah (Golden Spout) */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-4 h-8 bg-gold shadow-lg" style={{ transform: "translateY(-4px)" }}>
             <div className="w-full h-1 bg-amber-600/50" />
          </div>
       </div>
       
       {/* Bottom Face */}
       <div className="absolute inset-0 bg-slate-950 shadow-2xl" style={{ transform: "rotateX(-90deg) translateZ(144px)" }} />
    </motion.div>
  );
}
