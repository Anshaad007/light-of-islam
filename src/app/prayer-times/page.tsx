"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Clock, 
  MapPin, 
  ChevronLeft, 
  Search, 
  Navigation, 
  Calendar,
  Bell,
  Volume2,
  Wind,
  CheckCircle2
} from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

const ALADHAN_BASE = 'https://api.aladhan.com/v1';

const ATHAN_TONES = [
  { id: 'makkah', name: 'Makkah (Haram)', url: 'https://www.islamcan.com/adhan/makkah.mp3' },
  { id: 'madinah', name: 'Madinah (Nabawi)', url: 'https://www.islamcan.com/adhan/madinah.mp3' },
  { id: 'alaqsa', name: 'Al-Aqsa (Quds)', url: 'https://www.islamcan.com/adhan/alaqsa.mp3' },
  { id: 'mishary', name: 'Mishary Rashid', url: 'https://www.islamcan.com/adhan/mishary.mp3' },
];

export default function PrayerTimesPage() {
  const [timings, setTimings] = useState<any>(null);
  const [address, setAddress] = useState("Kochi, Kerala");
  const [loading, setLoading] = useState(true);
  const [searchInput, setSearchInput] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const [dateData, setDateData] = useState<any>(null);
  const [activeNotifications, setActiveNotifications] = useState<Set<string>>(new Set());
  const [toast, setToast] = useState<{ message: string, visible: boolean }>({ message: "", visible: false });
  const [selectedAthan, setSelectedAthan] = useState(ATHAN_TONES[0]);
  const [isPlayingAthan, setIsPlayingAthan] = useState(false);
  const audioRef = React.useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const savedTone = localStorage.getItem('alq-athanTone');
    if (savedTone) {
      const found = ATHAN_TONES.find(t => t.id === savedTone);
      if (found) setSelectedAthan(found);
    }
  }, []);

  useEffect(() => {
    const saved = localStorage.getItem('alq-notifications');
    if (saved) setActiveNotifications(new Set(JSON.parse(saved)));
  }, []);

  useEffect(() => {
    fetchPrayerTimes();
  }, [address]);

  const fetchPrayerTimes = async (customCoords?: { lat: number, lng: number }) => {
    setLoading(true);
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
        setDateData(data.data.date);
        if (customCoords) setAddress("Current Location");
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const [toneModalOpen, setToneModalOpen] = useState(false);

  const playAthanPreview = (tone: typeof ATHAN_TONES[0]) => {
    if (audioRef.current) {
      audioRef.current.pause();
      if (selectedAthan.id === tone.id && isPlayingAthan) {
        setIsPlayingAthan(false);
        return;
      }
    }
    
    const audio = new Audio(tone.url);
    audioRef.current = audio;
    
    audio.play().then(() => {
      setIsPlayingAthan(true);
      setSelectedAthan(tone);
      localStorage.setItem('alq-athanTone', tone.id);
      showToast(`Athan Set: ${tone.name}`);
    }).catch(err => {
      console.error("Audio Playback Error:", err);
      showToast("Sound Blocked or Unavailable");
      setIsPlayingAthan(false);
    });
    
    audio.onended = () => setIsPlayingAthan(false);
    audio.onerror = () => {
      showToast("Error Loading Athan Tone");
      setIsPlayingAthan(false);
    };
  };

  const showToast = (message: string) => {
    setToast({ message, visible: true });
    setTimeout(() => setToast({ message: "", visible: false }), 3000);
  };

  const toggleNotification = async (prayer: string) => {
    if ("Notification" in window) {
      const permission = await Notification.requestPermission();
      if (permission === "granted") {
        const newNotifications = new Set(activeNotifications);
        if (newNotifications.has(prayer)) {
          newNotifications.delete(prayer);
          showToast(`${prayer} Notification Disabled`);
        } else {
          newNotifications.add(prayer);
          showToast(`${prayer} Athan Alert Enabled!`);
        }
        setActiveNotifications(newNotifications);
        localStorage.setItem('alq-notifications', JSON.stringify(Array.from(newNotifications)));
      } else {
        showToast("Permission Denied: Enable in Browser");
      }
    }
  };

  const useGPS = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition((position) => {
        fetchPrayerTimes({
          lat: position.coords.latitude,
          lng: position.coords.longitude
        });
      });
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchInput.trim()) {
      setAddress(searchInput);
      setIsSearching(false);
      setSearchInput("");
    }
  };

  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const getRemainingTime = (timeStr: string) => {
    if (!timeStr) return null;
    const [h, m] = timeStr.split(":").map(Number);
    const target = new Date(currentTime);
    target.setHours(h, m, 0);
    
    if (target < currentTime) target.setDate(target.getDate() + 1);
    
    const diff = target.getTime() - currentTime.getTime();
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    
    if (hours > 0) return `${hours}h ${mins}m`;
    return `${mins}m`;
  };

  const prayerIcons: any = {
    Fajr: "🌅",
    Dhuhr: "☀️",
    Asr: "🌥️",
    Maghrib: "🌇",
    Isha: "🌙"
  };

  return (
    <div className="min-h-screen bg-[#FDFCF8] islamic-pattern pb-20">
      {/* Premium Header */}
      <header className="h-24 bg-white/80 backdrop-blur-xl border-b border-slate-100 px-8 flex items-center justify-between sticky top-0 z-50">
        <div className="flex items-center gap-6">
          <Link href="/quran" className="p-3 bg-slate-50 text-slate-600 rounded-2xl hover:bg-slate-100 transition-all active:scale-90">
            <ChevronLeft className="w-6 h-6" />
          </Link>
          <div>
            <h1 className="text-xl font-black text-slate-800 tracking-tight">Prayer Times</h1>
            <p className="text-[10px] font-bold text-primary uppercase tracking-[0.2em]">Athan Schedule</p>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <button onClick={useGPS} className="flex items-center gap-3 px-6 py-3 bg-primary text-white rounded-2xl shadow-xl shadow-primary/30 hover:scale-105 active:scale-95 transition-all font-black text-[10px] uppercase tracking-widest">
            <Navigation className="w-4 h-4 fill-current" /> Use GPS
          </button>
        </div>
      </header>

      <main className="container mx-auto px-4 mt-12 max-w-4xl">
        {/* Location & Date Status */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-12">
          <div className="flex items-center gap-6">
            <div className="w-20 h-20 rounded-[2rem] bg-primary flex items-center justify-center text-white shadow-2xl shadow-primary/30">
              <Calendar className="w-8 h-8" />
            </div>
            <div>
              <h2 className="text-2xl font-black text-slate-800 tracking-tighter">{dateData?.readable || 'Loading...'}</h2>
              <div className="flex items-center gap-2 text-slate-400 font-bold text-xs uppercase tracking-widest">
                <MapPin className="w-4 h-4 text-primary" />
                {address}
              </div>
            </div>
          </div>

          <div className="w-full md:w-auto">
            {!isSearching ? (
              <button 
                onClick={() => setIsSearching(true)}
                className="w-full md:w-auto px-8 py-4 bg-white border border-slate-100 rounded-3xl shadow-sm flex items-center justify-center gap-3 text-sm font-black text-slate-600 hover:border-primary/30 transition-all"
              >
                <Search className="w-5 h-5" /> Change Location
              </button>
            ) : (
              <form onSubmit={handleSearch} className="flex items-center gap-3 w-full md:w-80">
                <input 
                  autoFocus
                  type="text" 
                  placeholder="Enter City Name..." 
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  className="w-full bg-white border border-primary/20 rounded-2xl px-6 py-4 text-sm font-bold focus:outline-none focus:ring-2 ring-primary/10"
                />
              </form>
            )}
          </div>
        </div>

        {/* Schedule Grid */}
        <div className="grid grid-cols-1 md:grid-cols-1 gap-4">
          {loading ? (
            <div className="h-96 flex flex-col items-center justify-center gap-6 text-slate-300">
              <div className="w-12 h-12 border-4 border-primary/10 border-t-primary rounded-full animate-spin" />
              <p className="text-[10px] font-black uppercase tracking-widest">Fetching Athan Times</p>
            </div>
          ) : (
            <AnimatePresence>
              {["Fajr", "Dhuhr", "Asr", "Maghrib", "Isha"].map((p, index) => {
                const remaining = getRemainingTime(timings?.[p]);
                return (
                  <motion.div 
                    key={p}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="group relative overflow-hidden bg-white border border-slate-100 p-8 rounded-[2.5rem] flex items-center justify-between hover:shadow-xl hover:shadow-primary/5 transition-all hover:border-primary/20"
                  >
                    <div className="flex items-center gap-8 relative z-10">
                      <div className="text-4xl">{prayerIcons[p]}</div>
                      <div>
                        <h3 className="text-sm font-black text-slate-400 uppercase tracking-[0.2em] mb-1">{p}</h3>
                        <div className="text-3xl font-black text-slate-800 tracking-tighter">{timings?.[p]}</div>
                      </div>
                    </div>
                  
                    <div className="flex items-center gap-6 relative z-10">
                      {remaining && (
                        <span className="text-[10px] font-black text-primary/30 uppercase tracking-widest group-hover:text-primary transition-colors duration-500">
                          in {remaining}
                        </span>
                      )}
                      <div className="flex items-center gap-3">
                        <button 
                          onClick={() => toggleNotification(p)}
                          className={cn(
                            "p-4 rounded-2xl transition-all",
                            activeNotifications.has(p) ? "bg-primary text-white shadow-lg shadow-primary/20" : "bg-slate-50 text-slate-300 hover:text-primary"
                          )}
                        >
                          <Bell className={cn("w-5 h-5", activeNotifications.has(p) && "fill-current")} />
                        </button>
                        <button 
                          onClick={() => setToneModalOpen(true)}
                          className={cn(
                            "p-4 rounded-2xl transition-all hover:bg-emerald-500/10 hover:text-emerald-500",
                            isPlayingAthan ? "bg-emerald-500 text-white shadow-lg shadow-emerald-500/20 animate-pulse" : "bg-slate-50 text-slate-300"
                          )}
                        >
                          <Volume2 className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        )}

        {/* Athan Tone Selection Modal */}
        <AnimatePresence>
          {toneModalOpen && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
              <motion.div 
                initial={{ opacity: 0 }} 
                animate={{ opacity: 1 }} 
                exit={{ opacity: 0 }} 
                onClick={() => setToneModalOpen(false)}
                className="absolute inset-0 bg-slate-900/60 backdrop-blur-md"
              />
              <motion.div 
                initial={{ scale: 0.9, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.9, opacity: 0, y: 20 }}
                className="relative w-full max-w-md bg-white rounded-[3rem] shadow-2xl overflow-hidden"
              >
                <div className="p-10 border-b border-slate-50 flex items-center justify-between">
                  <div>
                    <h3 className="text-xl font-black text-slate-800 tracking-tight">Select Athan</h3>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Athan Tone Settings</p>
                  </div>
                  <button onClick={() => setToneModalOpen(false)} className="p-3 hover:bg-slate-50 rounded-2xl text-slate-300">
                    <ChevronLeft className="rotate-90 w-6 h-6" />
                  </button>
                </div>
                <div className="p-6 space-y-3">
                  {ATHAN_TONES.map(tone => (
                    <button 
                      key={tone.id}
                      onClick={() => playAthanPreview(tone)}
                      className={cn(
                        "w-full p-6 rounded-[2rem] border-2 transition-all flex items-center justify-between group",
                        selectedAthan.id === tone.id ? "bg-primary/5 border-primary shadow-sm" : "bg-white border-slate-50 hover:border-slate-100"
                      )}
                    >
                      <div className="flex items-center gap-5">
                        <div className={cn(
                          "w-12 h-12 rounded-2xl flex items-center justify-center transition-all",
                          selectedAthan.id === tone.id ? "bg-primary text-white" : "bg-slate-50 text-slate-300 group-hover:text-primary"
                        )}>
                          {selectedAthan.id === tone.id && isPlayingAthan ? <Wind className="w-6 h-6 animate-spin" /> : <Volume2 className="w-6 h-6" />}
                        </div>
                        <div className="text-left">
                          <div className="font-black text-slate-800 text-sm tracking-tight">{tone.name}</div>
                          <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Premium Tone</div>
                        </div>
                      </div>
                      {selectedAthan.id === tone.id && <CheckCircle2 className="w-6 h-6 text-primary" />}
                    </button>
                  ))}
                </div>
                <div className="p-8 bg-slate-50/50">
                  <button 
                    onClick={() => setToneModalOpen(false)}
                    className="w-full py-5 bg-slate-900 text-white rounded-[1.5rem] font-black text-xs uppercase tracking-widest hover:scale-105 active:scale-95 transition-all shadow-xl"
                  >
                    Set as Default
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* Premium Toast Pop-up */}
        <AnimatePresence>
          {toast.visible && (
            <motion.div 
              initial={{ opacity: 0, y: 100 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 100 }}
              className="fixed bottom-12 left-1/2 -translate-x-1/2 z-[100]"
            >
              <div className="bg-slate-900/90 backdrop-blur-2xl text-white px-8 py-5 rounded-[2rem] border border-white/10 shadow-[0_30px_60px_rgba(0,0,0,0.3)] flex items-center gap-4">
                <div className="w-8 h-8 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-400">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <span className="text-xs font-black uppercase tracking-widest">{toast.message}</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        </div>

        {/* Additional Info */}
        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: "Sunrise", time: timings?.Sunrise, icon: <Sun className="w-4 h-4" /> },
            { label: "Sunset", time: timings?.Sunset, icon: <Wind className="w-4 h-4" /> },
            { label: "Imsak", time: timings?.Imsak, icon: <Clock className="w-4 h-4" /> },
            { label: "Midnight", time: timings?.Midnight, icon: <Clock className="w-4 h-4" /> },
          ].map((item) => (
            <div key={item.label} className="bg-white/50 border border-slate-100 p-6 rounded-3xl text-center">
              <div className="flex justify-center mb-3 text-primary opacity-40">{item.icon}</div>
              <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{item.label}</div>
              <div className="text-lg font-black text-slate-800 tracking-tight">{item.time}</div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

function Sun(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2" />
      <path d="M12 20v2" />
      <path d="m4.93 4.93 1.41 1.41" />
      <path d="m17.66 17.66 1.41 1.41" />
      <path d="M2 12h2" />
      <path d="M20 12h2" />
      <path d="m6.34 17.66-1.41 1.41" />
      <path d="m19.07 4.93-1.41 1.41" />
    </svg>
  )
}
