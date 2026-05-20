"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Mic, 
  Square, 
  Send, 
  Play, 
  RotateCcw, 
  BookOpen, 
  ArrowLeft,
  AlertCircle,
  Sparkles,
  ChevronRight
} from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export default function AITafsirPage() {
  const [isRecording, setIsRecording] = useState(false);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);
  const [timer, setTimer] = useState(0);
  
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const startRecording = async () => {
    setError(null);
    setResult(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      audioChunksRef.current = [];

      mediaRecorder.ondataavailable = (e) => {
        if (e.data.size > 0) audioChunksRef.current.push(e.data);
      };

      mediaRecorder.onstop = () => {
        const blob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
        setAudioUrl(URL.createObjectURL(blob));
      };

      mediaRecorder.start();
      setIsRecording(true);
      
      setTimer(0);
      timerRef.current = setInterval(() => {
        setTimer(prev => prev + 1);
      }, 1000);

    } catch (err) {
      setError("Microphone access denied. Please check your permissions.");
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      if (timerRef.current) clearInterval(timerRef.current);
    }
  };

  const resetRecording = () => {
    setAudioUrl(null);
    setResult(null);
    setError(null);
    setTimer(0);
  };

  const sendToAI = async () => {
    if (!audioUrl) return;
    setIsProcessing(true);
    setError(null);

    try {
      const blob = await fetch(audioUrl).then(r => r.blob());
      const formData = new FormData();
      formData.append('audio', blob, 'recording.webm');

      const response = await fetch('https://anshaad0007.app.n8n.cloud/webhook/voice-upload', {
        method: 'POST',
        body: formData
      });

      if (!response.ok) throw new Error('Failed to get response from AI.');
      
      const data = await response.json();
      let tafsirData = null;

      if (data.output) {
        let jsonStr = data.output.trim();
        if (jsonStr.startsWith('```json')) {
          jsonStr = jsonStr.replace(/^```json\n/, '').replace(/\n```$/, '');
        }
        try {
          tafsirData = JSON.parse(jsonStr);
        } catch (e) {
          console.error("JSON Parse Error", e);
        }
      }

      if (tafsirData && (tafsirData.tafsir || tafsirData.tafsir_english)) {
        setResult(tafsirData);
      } else {
        setError("No tafsir could be found for this query. Try speaking more clearly.");
      }
    } catch (err) {
      setError("Error connecting to AI service. Please try again later.");
    } finally {
      setIsProcessing(false);
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="min-h-screen bg-background islamic-pattern py-24 px-4 md:px-8">
      <div className="max-w-4xl mx-auto">
        <Link href="/" className="inline-flex items-center gap-2 text-primary font-bold hover:gap-3 transition-all mb-8 group">
          <ArrowLeft className="w-5 h-5" />
          Back to Home
        </Link>

        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent text-sm font-bold border border-accent/20 mb-6"
          >
            <Sparkles className="w-4 h-4" />
            AI-Powered Wisdom
          </motion.div>
          <h1 className="text-4xl md:text-6xl font-black tracking-tighter text-primary mb-6">
            Voice Recognized <br />
            <span className="text-accent italic font-amiri">Tafsir Search</span>
          </h1>
          <p className="text-lg text-foreground/60 max-w-2xl mx-auto">
            Speak your query or recite a verse, and our AI will instantly find the most relevant Tafsir and translations for you.
          </p>
        </div>

        {/* Recording Interface */}
        <div className="glass p-8 md:p-12 rounded-[3rem] border-border/50 shadow-2xl mb-12 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-accent/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
          
          <div className="relative flex flex-col items-center">
            <div className="relative mb-12">
              <AnimatePresence>
                {isRecording && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1.5 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    className="absolute inset-0 bg-accent/20 rounded-full blur-2xl"
                  />
                )}
              </AnimatePresence>
              
              <button
                onClick={isRecording ? stopRecording : startRecording}
                disabled={isProcessing}
                className={cn(
                  "relative w-24 h-24 md:w-32 md:h-32 rounded-full flex items-center justify-center transition-all duration-500 shadow-2xl active:scale-95",
                  isRecording 
                    ? "bg-red-500 text-white animate-pulse" 
                    : "bg-primary text-primary-foreground hover:scale-105 hover:shadow-primary/30"
                )}
              >
                {isRecording ? <Square className="w-8 h-8 md:w-12 md:h-12" /> : <Mic className="w-8 h-8 md:w-12 md:h-12" />}
              </button>
            </div>

            {isRecording && (
              <div className="text-center mb-8">
                <div className="text-3xl font-mono font-black text-primary mb-2">{formatTime(timer)}</div>
                <div className="flex items-center gap-1 justify-center">
                  {[...Array(5)].map((_, i) => (
                    <motion.div
                      key={i}
                      animate={{ height: [10, 30, 10] }}
                      transition={{ duration: 0.5, repeat: Infinity, delay: i * 0.1 }}
                      className="w-1 bg-accent rounded-full"
                    />
                  ))}
                </div>
              </div>
            )}

            {!isRecording && audioUrl && (
              <div className="flex flex-wrap items-center justify-center gap-4">
                <audio src={audioUrl} controls className="h-10 rounded-full" />
                <button
                  onClick={resetRecording}
                  className="p-3 rounded-full bg-background border border-border/50 hover:bg-accent/5 text-foreground/60 transition-colors"
                >
                  <RotateCcw className="w-5 h-5" />
                </button>
                <button
                  onClick={sendToAI}
                  disabled={isProcessing}
                  className="inline-flex items-center gap-2 px-8 py-3 rounded-2xl bg-accent text-accent-foreground font-bold hover:opacity-90 transition-all disabled:opacity-50"
                >
                  {isProcessing ? "Analyzing..." : "Get Tafsir"}
                  {isProcessing ? (
                    <div className="w-4 h-4 border-2 border-accent-foreground/20 border-t-accent-foreground rounded-full animate-spin" />
                  ) : (
                    <Send className="w-4 h-4" />
                  )}
                </button>
              </div>
            )}
            
            {!isRecording && !audioUrl && (
              <p className="text-sm font-bold text-foreground/40 uppercase tracking-widest">
                Tap to start recording
              </p>
            )}
          </div>
        </div>

        {/* Results Section */}
        <AnimatePresence>
          {error && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-6 rounded-2xl bg-red-50 border border-red-100 flex items-start gap-4 text-red-600 mb-12"
            >
              <AlertCircle className="w-6 h-6 flex-shrink-0" />
              <p className="font-medium">{error}</p>
            </motion.div>
          )}

          {result && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-8"
            >
              {/* Ayah Card */}
              <div className="glass p-8 md:p-12 rounded-[3rem] border-border/50 shadow-xl relative overflow-hidden">
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary font-bold">
                      {result.surah?.split(' ')[0] || "1"}
                    </div>
                    <div>
                      <h3 className="font-bold text-primary">{result.surah || "Selected Surah"}</h3>
                      <p className="text-xs text-foreground/40">Ayah {result.ayah_number || result.ayah || "1"}</p>
                    </div>
                  </div>
                  <BookOpen className="text-accent/20 w-8 h-8" />
                </div>
                
                {result.ayah_arabic && (
                  <div className="font-amiri text-4xl md:text-5xl leading-relaxed text-right mb-12 text-primary border-r-4 border-accent/20 pr-8">
                    {result.ayah_arabic}
                  </div>
                )}

                <div className="space-y-10">
                  <div className="relative pl-8 border-l-2 border-border">
                    <div className="absolute -left-[9px] top-0 w-4 h-4 bg-accent rounded-full border-4 border-background" />
                    <h4 className="text-xs font-black uppercase tracking-widest text-accent mb-4">English Tafsir</h4>
                    <p className="text-lg text-foreground/70 leading-relaxed italic">
                      {result.tafsir_english || result.tafsir}
                    </p>
                  </div>

                  {(result.tafsir_malayalam || result['tafsir in malayalam']) && (
                    <div className="relative pl-8 border-l-2 border-border">
                      <div className="absolute -left-[9px] top-0 w-4 h-4 bg-gold rounded-full border-4 border-background" />
                      <h4 className="text-xs font-black uppercase tracking-widest text-gold mb-4">Malayalam Translation</h4>
                      <p className="text-lg text-foreground/70 leading-relaxed font-medium">
                        {result.tafsir_malayalam || result['tafsir in malayalam']}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
