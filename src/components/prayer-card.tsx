"use client";
// Force re-compile for Link reference

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Clock, MapPin, ChevronRight, Bell, Volume2, Timer } from "lucide-react";
import { cn } from "@/lib/utils";
import Link from "next/link";

// Aladhan API Integration
const ALADHAN_BASE = 'https://api.aladhan.com/v1';

export function PrayerCard() {
  const [timings, setTimings] = useState<any>(null);
  const [nextPrayer, setNextPrayer] = useState<string>("");
  const [loading, setLoading] = useState(true);
  const [address, setAddress] = useState("Kochi, Kerala");
  const [timeRemaining, setTimeRemaining] = useState<string>("");

  useEffect(() => {
    fetchPrayerTimes();
    const interval = setInterval(() => {
      fetchPrayerTimes();
      if (timings) updateCountdown();
    }, 60000); 
    return () => clearInterval(interval);
  }, [address]);

  useEffect(() => {
    const timer = setInterval(updateCountdown, 1000);
    return () => clearInterval(timer);
  }, [timings, nextPrayer]);

  const updateCountdown = () => {
    if (!timings || !nextPrayer) return;
    const now = new Date();
    const [h, m] = timings[nextPrayer].split(":").map(Number);
    const target = new Date();
    target.setHours(h, m, 0);
    
    if (target < now) target.setDate(target.getDate() + 1);
    
    const diff = target.getTime() - now.getTime();
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const secs = Math.floor((diff % (1000 * 60)) / 1000);
    
    setTimeRemaining(`${hours}h ${mins}m ${secs}s`);
  };

  const fetchPrayerTimes = async (customCoords?: { lat: number, lng: number }) => {
    try {
      const today = new Date();
      const dateStr = `${today.getDate()}-${today.getMonth() + 1}-${today.getFullYear()}`;
      
      let url = `${ALADHAN_BASE}/timingsByAddress/${dateStr}?address=${encodeURIComponent(address)}&method=3`;
      
      if (customCoords) {
        url = `${ALADHAN_BASE}/timings/${dateStr}?latitude=${customCoords.lat}&longitude=${customCoords.lng}&method=3`;
      }

      const res = await fetch(url);
      const data = await res.json();
      
      if (data.code === 200) {
        setTimings(data.data.timings);
        determineNextPrayer(data.data.timings);
        if (customCoords) setAddress("My Location");
      }
    } catch (error) {
      console.error("Error fetching prayer times:", error);
    } finally {
      setLoading(false);
    }
  };

  const determineNextPrayer = (times: any) => {
    const now = new Date();
    const currentTime = now.getHours() * 60 + now.getMinutes();

    const prayerOrder = ["Fajr", "Dhuhr", "Asr", "Maghrib", "Isha"];
    let next = "Fajr";

    for (const p of prayerOrder) {
      const [h, m] = times[p].split(":").map(Number);
      const prayerTime = h * 60 + m;
      if (prayerTime > currentTime) {
        next = p;
        break;
      }
    }
    setNextPrayer(next);
  };

  if (loading && !timings) {
    return <div className="w-full h-full bg-slate-50 animate-pulse rounded-[2.5rem]" />;
  }

  return (
    <Link href="/prayer-times" className="block h-full group">
      <div className="relative h-full bg-slate-900 rounded-[2.5rem] overflow-hidden transition-all duration-500 hover:shadow-[0_20px_50px_rgba(0,0,0,0.2)] hover:scale-[1.02] border border-white/5">
        {/* Background Visual */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-transparent opacity-50" />
        <div className="absolute -right-10 -top-10 w-40 h-40 bg-primary/20 rounded-full blur-[80px]" />

        <div className="relative z-10 p-8 h-full flex flex-col">
          <div className="flex items-center justify-between mb-auto">
            <div className="w-12 h-12 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 flex items-center justify-center text-primary">
              <Clock className="w-6 h-6" />
            </div>
            <div className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-500 text-[10px] font-black uppercase tracking-widest border border-emerald-500/20">
              In Session
            </div>
          </div>

          <div className="mt-8">
            <h3 className="text-xs font-black uppercase tracking-[0.2em] text-white/40 mb-2">Up Next</h3>
            <div className="text-4xl font-black text-white tracking-tighter mb-2">{nextPrayer}</div>
            <div className="flex items-center gap-3 text-primary">
              <Timer className="w-5 h-5" />
              <span className="text-xl font-bold font-mono tracking-wider">{timeRemaining}</span>
            </div>
          </div>

          <div className="mt-auto pt-6 flex items-center justify-between">
            <div className="flex items-center gap-2 text-white/30">
              <MapPin className="w-3 h-3" />
              <span className="text-[10px] font-bold uppercase tracking-widest truncate max-w-[150px]">{address}</span>
            </div>
            <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-white/20 group-hover:bg-primary group-hover:text-white transition-all">
              <ChevronRight className="w-4 h-4" />
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
