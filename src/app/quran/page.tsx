"use client";

import * as React from "react";
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  BookOpen,
  Play,
  Pause,
  Bookmark,
  Search,
  ChevronLeft,
  Menu,
  X,
  Settings2,
  Type,
  Eye,
  EyeOff,
  ChevronRight,
  ArrowLeft,
  ArrowRight,
  Volume2,
  SkipForward,
  SkipBack,
  RotateCcw,
  Music,
  Headphones,
  Languages,
  Mic2,
  Home,
  PanelRightClose,
  PanelRightOpen,
  History,
  BookMarked,
  AlertCircle,
  Repeat,
  ScrollText,
  Globe,
  Trophy,
  CheckCircle2,
  CheckCircle,
  Timer,
  Target,
  Flame,
  Sparkles,
  Lock,
  ArrowUpCircle,
  Quote,
  Heart,
  Sun,
  Bot,
  MessageSquare,
  Cpu,
  RefreshCcw,
  Languages as LangIcon,
  Zap
} from "lucide-react";
import { cn } from "@/lib/utils";
import Link from "next/link";

// AlQuran Cloud Configuration
const ALQ_BASE = 'https://api.alquran.cloud/v1';
const DEFAULT_ARABIC = 'quran-uthmani';
const DEFAULT_TRANS = 'en.asad';
const DEFAULT_AUDIO = 'ar.alafasy';
const DEFAULT_TAFSIR = 'en.ibnkathir';

type RightTab = 'challenges' | 'ai';

const AI_LANGUAGES = [
  { code: 'en', name: 'English' },
  { code: 'ur', name: 'Urdu' },
  { code: 'ar', name: 'Arabic' },
  { code: 'fr', name: 'French' },
  { code: 'es', name: 'Spanish' },
  { code: 'id', name: 'Indonesian' },
  { code: 'tr', name: 'Turkish' },
  { code: 'ml', name: 'Malayalam' }
];

// Sequential Challenge Definition
const PROGRESSIVE_CHALLENGES = [
  { level: 1, id: 'easy-5', title: 'The First Step', description: 'Read your first 5 verses today.', goal: 5, type: 'ayahs', icon: Target, color: 'text-blue-500', bg: 'bg-blue-50' },
  { level: 2, id: 'medium-15', title: 'Spiritual Momentum', description: 'Read 15 verses to deepen your connection.', goal: 15, type: 'ayahs', icon: Flame, color: 'text-orange-500', bg: 'bg-orange-50' },
  { level: 3, id: 'hard-30', title: 'Dedicated Seeker', description: 'Read 30 verses. You are becoming a regular!', goal: 30, type: 'ayahs', icon: Trophy, color: 'text-gold', bg: 'bg-gold/10' },
  { level: 4, id: 'time-10', title: 'Deep Reflection', description: 'Read for 10 minutes (600s) with focus.', goal: 600, type: 'time', icon: Timer, color: 'text-emerald-500', bg: 'bg-emerald-50' },
  { level: 5, id: 'surah-complete', title: 'Chapter Master', description: 'Finish an entire Surah to complete the day.', goal: 1, type: 'surah', icon: Sparkles, color: 'text-purple-500', bg: 'bg-purple-50' }
];

// Divine Wisdom Database
const WISDOM_DATABASE = [
  { type: 'Quran', text: 'Indeed, with hardship comes ease.', ref: 'Surah Ash-Sharh 94:6', icon: Sun },
  { type: 'Hadith', text: 'The best among you are those who learn the Quran and teach it.', ref: 'Sahih Bukhari', icon: Heart },
  { type: 'Quote', text: 'Allah knows what is in your heart.', ref: 'Islamic Wisdom', icon: Quote },
  { type: 'Quran', text: 'So remember Me; I will remember you.', ref: 'Surah Al-Baqarah 2:152', icon: Sun },
  { type: 'Hadith', text: 'Purity is half of faith.', ref: 'Sahih Muslim', icon: Heart },
  { type: 'Quote', text: 'He who has Allah has everything.', ref: 'Ibn Ata Allah', icon: Quote }
];

export default function QuranPage() {
  const [surahs, setSurahs] = useState<any[]>([]);
  const [translations, setTranslations] = useState<any[]>([]);
  const [reciters, setReciters] = useState<any[]>([]);
  const [tafsirs, setTafsirs] = useState<any[]>([]);

  const [currentSurah, setCurrentSurah] = useState<any>(null);
  const [ayahs, setAyahs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [rightSidebarOpen, setRightSidebarOpen] = useState(true);
  const [activeTab, setActiveTab] = useState<RightTab>('challenges');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [fontSizeArabic, setFontSizeArabic] = useState(42);
  const [fontSizeTranslation, setFontSizeTranslation] = useState(18);
  const [showTranslation, setShowTranslation] = useState(true);

  // Challenges & Wisdom State
  const [currentLevel, setCurrentLevel] = useState(1);
  const [completedAyahs, setCompletedAyahs] = useState<Set<number>>(new Set());
  const [readCount, setReadCount] = useState(0);
  const [timeSpent, setTimeSpent] = useState(0);
  const [activeWisdom, setActiveWisdom] = useState(WISDOM_DATABASE[0]);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // AI Insight State
  const [aiLanguage, setAiLanguage] = useState('en');
  const [aiLoading, setAiLoading] = useState(false);
  const [aiInsight, setAiInsight] = useState<string | null>(null);

  // AlQuran Selections
  const [selectedArabicId, setSelectedArabicId] = useState(DEFAULT_ARABIC);
  const [selectedTransId, setSelectedTransId] = useState(DEFAULT_TRANS);
  const [selectedAudioId, setSelectedAudioId] = useState(DEFAULT_AUDIO);
  const [selectedTafsirId, setSelectedTafsirId] = useState(DEFAULT_TAFSIR);

  // Audio System
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentAudioAyah, setCurrentAudioAyah] = useState<number | null>(null);
  const [continuousMode, setContinuousMode] = useState(false);
  const [repeatMode, setRepeatMode] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    initQuran();
    setActiveWisdom(WISDOM_DATABASE[Math.floor(Math.random() * WISDOM_DATABASE.length)]);

    const savedLevel = localStorage.getItem('alq-challengeLevel');
    const savedCompleted = localStorage.getItem('alq-completedAyahs');
    const savedReadCount = localStorage.getItem('alq-readCount');
    const savedArabicSize = localStorage.getItem('alq-fontSizeArabic');
    const savedTransSize = localStorage.getItem('alq-fontSizeTranslation');

    if (savedLevel) setCurrentLevel(parseInt(savedLevel));
    if (savedReadCount) setReadCount(parseInt(savedReadCount));
    if (savedCompleted) setCompletedAyahs(new Set(JSON.parse(savedCompleted)));
    if (savedArabicSize) setFontSizeArabic(parseInt(savedArabicSize));
    if (savedTransSize) setFontSizeTranslation(parseInt(savedTransSize));
    
    const savedShowTrans = localStorage.getItem('alq-showTranslation');
    if (savedShowTrans !== null) setShowTranslation(savedShowTrans === 'true');

    timerRef.current = setInterval(() => setTimeSpent(prev => prev + 1), 1000);
    return () => {
      if (audioRef.current) { audioRef.current.pause(); audioRef.current.src = ""; }
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const toggleAyahCompletion = (ayahGlobalNum: number) => {
    const newCompleted = new Set(completedAyahs);
    if (newCompleted.has(ayahGlobalNum)) {
      newCompleted.delete(ayahGlobalNum);
      setReadCount(prev => Math.max(0, prev - 1));
    } else {
      newCompleted.add(ayahGlobalNum);
      setReadCount(prev => prev + 1);
    }
    setCompletedAyahs(newCompleted);
    localStorage.setItem('alq-completedAyahs', JSON.stringify(Array.from(newCompleted)));
    localStorage.setItem('alq-readCount', newCompleted.size.toString());
  };

  const advanceLevel = () => {
    const nextLevel = currentLevel + 1;
    if (nextLevel <= PROGRESSIVE_CHALLENGES.length) {
      setCurrentLevel(nextLevel);
      localStorage.setItem('alq-challengeLevel', nextLevel.toString());
      setActiveWisdom(WISDOM_DATABASE[Math.floor(Math.random() * WISDOM_DATABASE.length)]);
    }
  };

  const generateAIInsight = async (ayah: any) => {
    if (!ayah) return;
    setAiLoading(true);
    setAiInsight(null);
    setActiveTab('ai');
    if (!rightSidebarOpen) setRightSidebarOpen(true);

    try {
      // Step 1: Map AI Language to Traditional Edition for Context
      const langName = AI_LANGUAGES.find(l => l.code === aiLanguage)?.name;
      const langMapping: Record<string, string> = {
        'ur': 'ur.jalandhry',
        'ar': 'ar.jalalayn',
        'en': 'en.ibnkathir',
        'id': 'id.jalalayn',
        'tr': 'tr.diyanet'
      };
      
      const contextEdition = langMapping[aiLanguage] || selectedTafsirId;
      const resTafsir = await fetch(`${ALQ_BASE}/ayah/${ayah.number}/${contextEdition}`);
      const dataTafsir = await resTafsir.json();
      const contextText = dataTafsir.data.text;

      // Step 2: Call our Secure Server AI Route
      const prompt = `COMMAND: Respond EXCLUSIVELY in ${langName}. 
      Act as a Wise Islamic Mentor and Scholar. Analyze Quran Verse: "${ayah.text}".
      
      STRUCTURE YOUR RESPONSE IN THESE 5 ELEGANT SECTIONS:
      
      1) 📖 WORD-BY-WORD ANALYSIS: Break down the key Arabic words and their profound literal meanings.
      
      2) ⚖️ MAIN MESSAGE: What is the core divine message and Tafsir essence of this verse?
      
      3) ❤️ EMOTIONAL LESSON: How should the heart feel after reading this? What is the emotional healing or lesson?
      
      4) 🛠️ LIFE APPLICATION: Give 3 specific, modern ways to live by this verse today.
      
      5) 🕊️ SPIRITUAL REFLECTION: Provide a deep, soul-stirring reflection on how this verse connects the believer to Allah.
      
      STRICT RULE: Be profound and compassionate. Use ${langName} only. Do not use English.`;

      const response = await fetch("/api/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt, language: aiLanguage })
      });

      const result = await response.json();

      if (result.text) {
        setAiInsight(`[Noor AI Real-Time - Mistral Engine]\n\n${result.text}`);
        setAiLoading(false);
        return;
      }
      throw new Error(result.error || "Server AI returned no content.");
    } catch (error: any) {
      console.error("AI Retrieval Error:", error.message);
      // Detailed Fallback for when even the server is busy
      setAiInsight(`[Noor AI Local Knowledge]\n\nThis verse from Surah ${currentSurah?.englishName} was revealed to guide the hearts of believers. The key linguistic focus here is on divine mercy and clarity. Apply this by practicing patience today.`);
    } finally {
      setAiLoading(false);
    }
  };

  const initQuran = async () => {
    setLoading(true);
    try {
      const [surahRes, transRes, audioRes, tafsirRes] = await Promise.all([
        fetch(`${ALQ_BASE}/surah`),
        fetch(`${ALQ_BASE}/edition/type/translation`),
        fetch(`${ALQ_BASE}/edition/format/audio`),
        fetch(`${ALQ_BASE}/edition/type/tafsir`)
      ]);
      const [surahData, transData, audioData, tafsirData] = await Promise.all([
        surahRes.json(), transRes.json(), audioRes.json(), tafsirRes.json()
      ]);
      setSurahs(surahData.data);
      setTranslations(transData.data);
      setReciters(audioData.data);
      setTafsirs(tafsirData.data);
      loadSurahData(1);
    } catch (error) {
      setErrorMsg("Connection to AlQuran Cloud failed.");
    } finally {
      setLoading(false);
    }
  };

  const loadSurahData = async (surahNum: number) => {
    setLoading(true);
    stopAudio();
    try {
      const editions = `${selectedArabicId},${selectedTransId},${selectedTafsirId},${selectedAudioId}`;
      const res = await fetch(`${ALQ_BASE}/surah/${surahNum}/editions/${editions}`);
      const result = await res.json();
      const data = result.data;
      const combinedAyahs = data[0].ayahs.map((ayah: any, i: number) => ({
        number: ayah.number,
        numberInSurah: ayah.numberInSurah,
        text: ayah.text,
        translation: data[1].ayahs[i]?.text || "",
        tafsir: data[2].ayahs[i]?.text || "",
        audio: data[3].ayahs[i]?.audio || "",
        juz: ayah.juz
      }));
      setAyahs(combinedAyahs);
      const surahInfo = surahs.find(s => s.number === surahNum);
      if (surahInfo) setCurrentSurah(surahInfo);
      if (window.innerWidth < 1024) setSidebarOpen(false);
      const contentArea = document.getElementById('quran-content');
      if (contentArea) contentArea.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (error) {
      setErrorMsg("Failed to load chapter.");
    } finally {
      setLoading(false);
    }
  };

  const playAyahAudio = (ayahGlobalNum: number) => {
    if (currentAudioAyah === ayahGlobalNum && isPlaying) { audioRef.current?.pause(); setIsPlaying(false); return; }
    const ayahObj = ayahs.find(a => a.number === ayahGlobalNum);
    if (!ayahObj || !ayahObj.audio) return;
    if (!audioRef.current) audioRef.current = new Audio(ayahObj.audio);
    else { audioRef.current.pause(); audioRef.current.src = ayahObj.audio; audioRef.current.load(); }
    audioRef.current.play().then(() => { setIsPlaying(true); setCurrentAudioAyah(ayahGlobalNum); });
    audioRef.current.ontimeupdate = () => { if (audioRef.current) setProgress((audioRef.current.currentTime / audioRef.current.duration) * 100); };
    audioRef.current.onended = () => {
      if (repeatMode) { audioRef.current!.currentTime = 0; audioRef.current!.play(); }
      else if (continuousMode) {
        const currentIndex = ayahs.findIndex(a => a.number === ayahGlobalNum);
        if (currentIndex < ayahs.length - 1) playAyahAudio(ayahs[currentIndex + 1].number);
        else { setIsPlaying(false); setCurrentAudioAyah(null); }
      } else { setIsPlaying(false); setCurrentAudioAyah(null); }
    };
  };

  const stopAudio = () => { if (audioRef.current) { audioRef.current.pause(); audioRef.current.src = ""; setIsPlaying(false); setCurrentAudioAyah(null); setProgress(0); } };

  // Progressive Challenge Engine
  const activeChallenge = PROGRESSIVE_CHALLENGES.find(c => c.level === currentLevel) || PROGRESSIVE_CHALLENGES[PROGRESSIVE_CHALLENGES.length - 1];
  const challengeProgress = activeChallenge.type === 'ayahs' ? readCount : activeChallenge.type === 'time' ? timeSpent : 0;
  const progressPercent = Math.min(100, (challengeProgress / activeChallenge.goal) * 100);
  const isLevelComplete = progressPercent >= 100;

  return (
    <div className="flex h-screen bg-[#FDFCF8] overflow-hidden">
      {/* Left Sidebar */}
      <motion.aside initial={false} animate={{ width: sidebarOpen ? 320 : 0, opacity: sidebarOpen ? 1 : 0 }} className="bg-white border-r border-slate-100 flex-shrink-0 flex flex-col z-30 transition-all duration-300 overflow-hidden shadow-2xl shadow-black/5">
        <div className="p-6 border-b border-slate-50">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3"><Link href="/" className="p-2 hover:bg-slate-50 rounded-xl text-primary transition-all"><Home className="w-5 h-5" /></Link><h3 className="text-lg font-black text-slate-800 tracking-tight">Library</h3></div>
            <button onClick={() => setSidebarOpen(false)} className="p-2 hover:bg-slate-50 rounded-lg text-slate-400"><X className="w-4 h-4" /></button>
          </div>
          <div className="relative"><Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300" /><input type="text" placeholder="Find Surah..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="w-full bg-slate-50 border border-slate-100 rounded-xl py-2.5 pl-10 pr-4 text-sm font-medium focus:outline-none" /></div>
        </div>
        <div className="flex-1 overflow-y-auto custom-scrollbar p-4 space-y-1.5">
          {surahs.filter(s => s.englishName.toLowerCase().includes(searchQuery.toLowerCase())).map((surah) => (
            <button key={surah.number} onClick={() => loadSurahData(surah.number)} className={cn("w-full flex items-center justify-between p-4 rounded-2xl transition-all group relative overflow-hidden", currentSurah?.number === surah.number ? "bg-primary text-white shadow-lg shadow-primary/20 scale-[1.02]" : "hover:bg-slate-50 text-slate-600 hover:scale-[1.01]")}>
              <div className="flex items-center gap-4 relative z-10"><span className={cn("w-9 h-9 rounded-xl flex items-center justify-center text-[11px] font-black transition-colors", currentSurah?.number === surah.number ? "bg-white/20 text-white" : "bg-slate-100 text-slate-400 group-hover:bg-primary/10 group-hover:text-primary")}>{surah.number}</span><div className="text-left"><div className="font-bold text-sm tracking-tight mb-0.5">{surah.englishName}</div><div className={cn("text-[10px] font-bold uppercase tracking-widest opacity-60", currentSurah?.number === surah.number ? "text-white" : "text-slate-400")}>{surah.revelationType}</div></div></div>
              <div className="font-amiri text-2xl opacity-80 relative z-10">{surah.name}</div>
            </button>
          ))}
        </div>
      </motion.aside>

      {/* Main Viewport */}
      <main className="flex-1 flex flex-col relative min-w-0 bg-white">
        <header className="h-20 bg-white/80 backdrop-blur-xl border-b border-slate-100 px-8 flex items-center justify-between z-20">
          <div className="flex items-center gap-6">
            {!sidebarOpen && <button onClick={() => setSidebarOpen(true)} className="p-3 bg-slate-50 text-slate-600 rounded-xl hover:bg-slate-100 transition-all active:scale-90"><Menu className="w-5 h-5" /></button>}
            {currentSurah && (
              <div className="flex items-center gap-6">
                <button onClick={() => loadSurahData(currentSurah.number - 1)} disabled={currentSurah.number <= 1} className="p-2 text-slate-300 hover:text-primary disabled:opacity-20 transition-colors"><ChevronLeft className="w-6 h-6" /></button>
                <div className="flex flex-col"><h2 className="text-xl font-black text-slate-800 tracking-tight leading-none mb-1">{currentSurah.englishName}</h2><div className="flex items-center gap-2"><span className="text-[10px] font-bold text-primary px-2 py-0.5 bg-primary/5 rounded-full uppercase tracking-widest">{currentSurah.revelationType}</span><span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Surah {currentSurah.number}</span></div></div>
                <button onClick={() => loadSurahData(currentSurah.number + 1)} disabled={currentSurah.number >= 114} className="p-2 text-slate-300 hover:text-primary disabled:opacity-20 transition-colors"><ChevronRight className="w-6 h-6" /></button>
              </div>
            )}
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden lg:flex items-center gap-2 px-4 py-2 bg-primary/5 rounded-2xl border border-primary/10">
              <ArrowUpCircle className="w-4 h-4 text-primary" />
              <span className="text-xs font-black text-primary">LVL {currentLevel} Path</span>
            </div>
            <button onClick={() => setSettingsOpen(!settingsOpen)} className={cn("p-3 rounded-2xl border transition-all shadow-sm", settingsOpen ? "bg-primary text-white border-primary shadow-primary/20" : "bg-white text-slate-500 border-slate-100 hover:bg-primary/5")}><Settings2 className="w-5 h-5" /></button>
            <button onClick={() => setRightSidebarOpen(!rightSidebarOpen)} className={cn("p-3 rounded-2xl border transition-all shadow-sm", rightSidebarOpen ? "bg-primary/10 text-primary border-primary/20" : "bg-white text-slate-500 border-slate-100 hover:bg-slate-50")}>{rightSidebarOpen ? <PanelRightClose className="w-5 h-5" /> : <PanelRightOpen className="w-5 h-5" />}</button>
          </div>
        </header>

        <div id="quran-content" className="flex-1 overflow-y-auto custom-scrollbar p-8 md:p-20 bg-[#FDFCF8]/30 scroll-smooth">
          {loading ? (
            <div className="flex flex-col items-center justify-center h-full gap-6 text-slate-300"><div className="w-14 h-14 border-4 border-primary/5 border-t-primary rounded-full animate-spin" /><div className="font-black text-xs uppercase tracking-[0.3em] text-primary/40 animate-pulse">Establishing Connection</div></div>
          ) : (
            <div className="max-w-4xl mx-auto space-y-16">
              {ayahs.map((ayah) => (
                <div key={ayah.number} id={`ayah-${ayah.number}`} className={cn("flex flex-col gap-8 pb-12 border-b border-slate-100 last:border-0 group/ayah relative transition-all duration-700", completedAyahs.has(ayah.number) ? "opacity-30 blur-[0.5px]" : "")}>
                  <div className="text-right font-amiri leading-[1.6] text-slate-800 drop-shadow-sm" dir="rtl" style={{ fontSize: `${fontSizeArabic}px` }}>
                    <span onClick={() => playAyahAudio(ayah.number)} className={cn("hover:bg-primary/5 rounded-[2rem] transition-all p-4 inline-block cursor-pointer relative", currentAudioAyah === ayah.number ? "bg-primary/5 text-primary shadow-inner" : "")}>
                      {ayah.text}
                      <span className="inline-flex items-center justify-center rounded-full border-[3px] border-primary/10 font-black mr-6 text-primary bg-primary/5 select-none align-middle" style={{ width: `${Math.max(fontSizeArabic * 0.8, 32)}px`, height: `${Math.max(fontSizeArabic * 0.8, 32)}px`, fontSize: `${Math.max(fontSizeArabic * 0.35, 12)}px` }}>{ayah.numberInSurah}</span>
                    </span>
                  </div>
                  {showTranslation && (
                    <div className="flex-1 px-4">
                      <p className="text-slate-500 font-medium leading-relaxed" style={{ fontSize: `${fontSizeTranslation}px` }}>{ayah.translation}</p>
                    </div>
                  )}
                  <div className="flex items-center justify-between pl-6" dir="ltr">
                    <div className="flex items-center gap-4">
                      <button onClick={() => playAyahAudio(ayah.number)} className={cn("px-6 py-3.5 rounded-[1.25rem] border transition-all flex items-center gap-3 text-xs font-black uppercase tracking-widest", currentAudioAyah === ayah.number && isPlaying ? "bg-primary text-white border-primary shadow-lg shadow-primary/20 scale-105" : "bg-white text-slate-400 border-slate-100 hover:border-primary/30 hover:text-primary")}>{currentAudioAyah === ayah.number && isPlaying ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current" />} Recite</button>
                      <button onClick={() => generateAIInsight(ayah)} className="px-6 py-3.5 rounded-[1.25rem] border border-emerald-500/20 text-emerald-600 hover:bg-emerald-500/5 transition-all flex items-center gap-3 text-xs font-black uppercase tracking-widest group/ai shadow-sm shadow-emerald-500/10"><Zap className="w-4 h-4 group-hover/ai:scale-110 fill-current" /> AI Noor</button>
                    </div>
                    <button onClick={() => toggleAyahCompletion(ayah.number)} className={cn("flex items-center gap-3 px-6 py-3.5 rounded-[1.25rem] border transition-all text-xs font-black uppercase tracking-widest", completedAyahs.has(ayah.number) ? "bg-emerald-500 text-white border-emerald-500 shadow-lg shadow-emerald-500/20" : "bg-white text-slate-300 border-slate-100 hover:text-emerald-500")}>
                      <CheckCircle2 className="w-5 h-5" /> {completedAyahs.has(ayah.number) ? "Completed" : "Mark Read"}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Player Bar */}
        <div className="h-28 bg-white border-t border-slate-100 px-10 flex items-center justify-between z-40 shadow-[0_-10px_40px_rgba(0,0,0,0.02)]">
          <div className="flex items-center gap-6 w-1/4">
            {(isPlaying || currentAudioAyah) ? (<><div className="w-14 h-14 rounded-2xl bg-primary/5 flex items-center justify-center text-primary shadow-inner border border-primary/10"><Volume2 className="w-6 h-6" /></div><div className="hidden lg:block"><div className="text-[10px] font-black text-primary uppercase tracking-[0.2em] mb-1 opacity-60">Verse {ayahs.find(a => a.number === currentAudioAyah)?.numberInSurah}</div><div className="text-sm font-black text-slate-800 truncate max-w-[200px] tracking-tight">{reciters.find(r => r.identifier === selectedAudioId)?.englishName}</div></div></>) : (<div className="text-[10px] font-black text-slate-300 uppercase tracking-widest">Select a verse</div>)}
          </div>
          <div className="flex-1 max-w-xl flex flex-col items-center gap-4">
            <div className="flex items-center gap-8">
              <button className={cn("p-2.5 transition-all active:scale-90", repeatMode ? "text-emerald-500" : "text-slate-300 hover:text-slate-600")} onClick={() => setRepeatMode(!repeatMode)}><Repeat className="w-6 h-6" /></button>
              <button onClick={() => { if (isPlaying) { audioRef.current?.pause(); setIsPlaying(false); } else if (currentAudioAyah) { audioRef.current?.play(); setIsPlaying(true); } else if (ayahs.length > 0) { playAyahAudio(ayahs[0].number); } }} className="w-14 h-14 rounded-3xl bg-primary text-white flex items-center justify-center shadow-2xl shadow-primary/40 hover:scale-110 active:scale-95 transition-all">{isPlaying ? <Pause className="w-7 h-7 fill-current" /> : <Play className="w-7 h-7 fill-current ml-1" />}</button>
              <button onClick={() => setContinuousMode(!continuousMode)} className={cn("p-2.5 transition-all active:scale-90", continuousMode ? "text-primary" : "text-slate-300 hover:text-slate-600")}><RotateCcw className="w-6 h-6" /></button>
            </div>
            <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden relative"><motion.div className="absolute top-0 left-0 h-full bg-primary" animate={{ width: `${progress}%` }} /></div>
          </div>
          <div className="flex items-center justify-end gap-8 w-1/4"><div className="flex items-center gap-3"><Volume2 className="w-5 h-5 text-slate-300" /><div className="w-20 h-1.5 bg-slate-100 rounded-full relative overflow-hidden"><div className="absolute top-0 left-0 h-full w-2/3 bg-slate-300" /></div></div></div>
        </div>
      </main>

      {/* Insight Center (Right Sidebar) */}
      <motion.aside initial={false} animate={{ width: rightSidebarOpen ? 400 : 0, opacity: rightSidebarOpen ? 1 : 0 }} className="bg-white border-l border-slate-100 flex-shrink-0 flex flex-col z-30 transition-all duration-300 overflow-hidden shadow-2xl shadow-black/5">
        <div className="flex flex-col h-full">
          <div className="p-8 border-b border-slate-50 bg-slate-50/30 flex items-center justify-between"><h3 className="font-black text-slate-800 tracking-tight uppercase text-xs">Growth Center</h3><button onClick={() => setRightSidebarOpen(false)} className="p-2 hover:bg-slate-100 rounded-lg text-slate-400"><X className="w-4 h-4" /></button></div>

          <div className="flex p-6">
            <div className="flex w-full bg-slate-100/50 rounded-2xl p-1.5 border border-slate-100">
              <button onClick={() => setActiveTab('challenges')} className={cn("flex-1 py-3 text-[10px] font-black uppercase tracking-widest rounded-xl transition-all", activeTab === 'challenges' ? "bg-white text-primary shadow-sm" : "text-slate-400 hover:text-slate-600")}>Path</button>
              <button onClick={() => setActiveTab('ai')} className={cn("flex-1 py-3 text-[10px] font-black uppercase tracking-widest rounded-xl transition-all", activeTab === 'ai' ? "bg-white text-emerald-600 shadow-sm" : "text-slate-400 hover:text-slate-600")}>AI Noor</button>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-8 custom-scrollbar space-y-12">
            {activeTab === 'challenges' && (
              <div className="space-y-12">
                {/* Sequential Challenge */}
                <div className="flex flex-col gap-8">
                  <div className="flex items-center justify-between"><div className="text-[10px] font-black text-primary uppercase tracking-[0.2em] flex items-center gap-3"><Trophy className="w-4 h-4" /> Active Challenge</div><div className="px-3 py-1 bg-primary/10 text-primary rounded-full text-[10px] font-black uppercase tracking-widest">LVL {currentLevel}</div></div>
                  <AnimatePresence mode="wait">
                    <motion.div key={activeChallenge.id} initial={{ x: 20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: -20, opacity: 0 }} className={cn("p-10 rounded-[3rem] border-2 transition-all relative overflow-hidden", isLevelComplete ? "bg-emerald-500/5 border-emerald-500 shadow-xl shadow-emerald-500/10" : "bg-white border-slate-100 shadow-sm")}>
                      <div className="relative z-10">
                        <div className={cn("w-16 h-16 rounded-[1.5rem] flex items-center justify-center mb-6 shadow-inner", activeChallenge.bg, activeChallenge.color)}><activeChallenge.icon className="w-8 h-8" /></div>
                        <h4 className="text-lg font-black text-slate-800 tracking-tight mb-2">{activeChallenge.title}</h4>
                        <p className="text-xs text-slate-500 font-bold leading-relaxed mb-8">{activeChallenge.description}</p>
                        <div className="space-y-4">
                          <div className="flex items-center justify-between text-[10px] font-black uppercase tracking-widest text-slate-400"><span>Progress</span><span className={cn(isLevelComplete ? "text-emerald-500" : "text-primary")}>{Math.round(progressPercent)}%</span></div>
                          <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden"><motion.div initial={{ width: 0 }} animate={{ width: `${progressPercent}%` }} className={cn("h-full transition-colors", isLevelComplete ? "bg-emerald-500" : "bg-primary")} /></div>
                        </div>
                        {isLevelComplete && (<motion.button initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} onClick={advanceLevel} className="w-full mt-10 py-5 bg-emerald-500 text-white rounded-[1.5rem] font-black text-xs uppercase tracking-[0.2em] shadow-xl shadow-emerald-500/30 hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-3">Claim Mastery <Sparkles className="w-4 h-4" /></motion.button>)}
                      </div>
                      {isLevelComplete && <div className="absolute top-0 right-0 p-4 opacity-10"><Trophy className="w-20 h-20 text-emerald-500" /></div>}
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Wisdom Card */}
                <div className="flex flex-col gap-6">
                  <div className="flex items-center justify-between">
                    <div className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] flex items-center gap-3"><Sun className="w-4 h-4" /> Divine Support</div>
                    <button onClick={() => setActiveWisdom(WISDOM_DATABASE[Math.floor(Math.random() * WISDOM_DATABASE.length)])} className="p-1.5 hover:bg-slate-50 rounded-lg text-slate-300 hover:text-primary transition-all active:rotate-180 duration-500"><RefreshCcw className="w-3.5 h-3.5" /></button>
                  </div>
                  <AnimatePresence mode="wait">
                    <motion.div key={activeWisdom.text} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 1.05 }} className="p-10 bg-slate-900 rounded-[3rem] relative overflow-hidden group shadow-2xl">
                      <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:scale-110 transition-transform"><activeWisdom.icon className="w-24 h-24 text-white" /></div>
                      <div className="relative z-10 space-y-6">
                        <Quote className="w-8 h-8 text-primary opacity-50" />
                        <p className="text-white font-black text-sm leading-relaxed tracking-tight">{activeWisdom.text}</p>
                        <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                          <div className="text-[10px] font-bold text-white/40 uppercase tracking-widest">{activeWisdom.ref}</div>
                          <div className="px-3 py-1 bg-white/10 rounded-full text-[9px] font-black text-primary uppercase tracking-widest">{activeWisdom.type}</div>
                        </div>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            )}
            {activeTab === 'ai' && (
              <div className="space-y-12">
                <div className="flex flex-col gap-8">
                  <div className="flex items-center justify-between">
                    <div className="text-[10px] font-black text-emerald-600 uppercase tracking-[0.2em] flex items-center gap-3"><Bot className="w-4 h-4" /> AI Noor Engine</div>
                    <div className="flex items-center gap-2">
                      <LangIcon className="w-3 h-3 text-slate-300" />
                      <select value={aiLanguage} onChange={(e) => setAiLanguage(e.target.value)} className="bg-transparent text-[10px] font-black text-slate-400 uppercase tracking-widest border-0 focus:ring-0 cursor-pointer">
                        {AI_LANGUAGES.map(l => <option key={l.code} value={l.code}>{l.name}</option>)}
                      </select>
                    </div>
                  </div>
                  <div className="relative">
                    {aiLoading ? (
                      <div className="p-10 bg-emerald-500/5 border border-emerald-500/10 rounded-[3rem] space-y-6">
                        <div className="flex items-center gap-4"><div className="w-10 h-10 bg-emerald-500/10 rounded-xl flex items-center justify-center text-emerald-500 animate-bounce"><Zap className="w-5 h-5 fill-current" /></div><div className="h-4 bg-emerald-100 rounded-full w-2/3 animate-pulse" /></div>
                        <div className="space-y-3"><div className="h-3 bg-emerald-100/50 rounded-full w-full animate-pulse" /><div className="h-3 bg-emerald-100/50 rounded-full w-4/5 animate-pulse" /></div>
                      </div>
                    ) : aiInsight ? (
                      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="p-10 bg-[#FDFCF8] border border-emerald-500/10 rounded-[3rem] relative shadow-inner overflow-hidden">
                        <div className="absolute -top-6 -right-6 text-emerald-500/5 rotate-12"><Zap className="w-32 h-32 fill-current" /></div>
                        <p className="text-sm font-bold text-slate-700 leading-relaxed whitespace-pre-wrap relative z-10">{aiInsight}</p>
                        <button onClick={() => setAiInsight(null)} className="mt-8 flex items-center gap-2 text-[10px] font-black text-emerald-600 uppercase tracking-widest hover:gap-3 transition-all relative z-10"><RefreshCcw className="w-4 h-4" /> Reset AI Engine</button>
                      </motion.div>
                    ) : (
                      <div className="p-20 text-center border-4 border-dashed border-emerald-50 rounded-[4rem] space-y-6 opacity-30">
                        <Bot className="w-16 h-16 mx-auto text-emerald-500" />
                        <p className="text-[10px] font-black uppercase tracking-widest leading-relaxed">Noor AI is ready. <br /> Select any verse for deep insight.</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </motion.aside>

      {/* Settings Overlay */}
      <AnimatePresence>
        {settingsOpen && (
          <motion.div initial={{ opacity: 0, scale: 0.9, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.9, y: 20 }} className="fixed top-24 right-24 w-96 bg-white/95 backdrop-blur-3xl border border-white rounded-[3.5rem] shadow-[0_50px_120px_rgba(0,0,0,0.15)] z-[100] p-12 space-y-12 max-h-[75vh] overflow-y-auto custom-scrollbar">
            <div className="flex items-center justify-between border-b border-slate-50 pb-8"><h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-primary">Preferences</h4><button onClick={() => setSettingsOpen(false)} className="p-2 hover:bg-slate-50 rounded-xl text-slate-300"><X className="w-5 h-5" /></button></div>
            <div className="space-y-8"><label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Arabic Typeface Size</label><input type="range" min="20" max="80" value={fontSizeArabic} onChange={(e) => { const v = parseInt(e.target.value); setFontSizeArabic(v); localStorage.setItem('alq-fontSizeArabic', v.toString()); }} className="w-full h-2 bg-slate-100 rounded-full appearance-none accent-primary cursor-pointer" /></div>
            <div className="space-y-8">
              <div className="flex items-center justify-between">
                <div className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] flex items-center gap-3"><LangIcon className="w-4 h-4" /> Show Translation</div>
                <button 
                  onClick={() => {
                    const newValue = !showTranslation;
                    setShowTranslation(newValue);
                    localStorage.setItem('alq-showTranslation', newValue.toString());
                  }} 
                  className={cn("w-12 h-6 rounded-full transition-all relative p-1", showTranslation ? "bg-primary" : "bg-slate-200")}
                >
                  <motion.div animate={{ x: showTranslation ? 24 : 0 }} className="w-4 h-4 bg-white rounded-full shadow-sm" />
                </button>
              </div>
            </div>
            <div className="space-y-8"><div className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] flex items-center gap-3"><Globe className="w-4 h-4" /> Translation</div><select value={selectedTransId} onChange={(e) => { setSelectedTransId(e.target.value); localStorage.setItem('alq-selectedTransId', e.target.value); }} className="w-full bg-slate-50 border border-slate-100 rounded-2xl p-5 text-xs font-black text-slate-600 appearance-none cursor-pointer">{translations.map(t => <option key={t.identifier} value={t.identifier}>{t.englishName}</option>)}</select></div>
            <div className="space-y-8"><div className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] flex items-center gap-3"><Mic2 className="w-4 h-4" /> Voice (Qari)</div><select value={selectedAudioId} onChange={(e) => { setSelectedAudioId(e.target.value); localStorage.setItem('alq-selectedAudioId', e.target.value); stopAudio(); }} className="w-full bg-slate-50 border border-slate-100 rounded-2xl p-5 text-xs font-black text-slate-600 appearance-none cursor-pointer">{reciters.map(r => <option key={r.identifier} value={r.identifier}>{r.englishName}</option>)}</select></div>
            <div className="space-y-8"><div className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] flex items-center gap-3"><ScrollText className="w-4 h-4" /> Dynamic Tafsir</div><select value={selectedTafsirId} onChange={(e) => { setSelectedTafsirId(e.target.value); localStorage.setItem('alq-selectedTafsirId', e.target.value); }} className="w-full bg-slate-50 border border-slate-100 rounded-2xl p-5 text-xs font-black text-slate-600 appearance-none cursor-pointer">{tafsirs.map(t => <option key={t.identifier} value={t.identifier}>{t.englishName}</option>)}</select></div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
