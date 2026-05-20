"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ArrowLeft, 
  Navigation, 
  MapPin, 
  Info, 
  AlertCircle,
  Compass,
  Sparkles,
  LocateFixed
} from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

const KAABA_COORDS = { lat: 21.4225, lng: 39.8262 };

export default function QiblaPage() {
  const [heading, setHeading] = useState(0);
  const [qiblaDirection, setQiblaDirection] = useState<number | null>(null);
  const [location, setLocation] = useState<{ lat: number, lng: number } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isCalibrated, setIsCalibrated] = useState(false);
  const [permissionState, setPermissionState] = useState<'prompt' | 'granted' | 'denied'>('prompt');

  // Calculate Qibla bearing
  const calculateQibla = (lat: number, lng: number) => {
    const phiK = (KAABA_COORDS.lat * Math.PI) / 180.0;
    const lambdaK = (KAABA_COORDS.lng * Math.PI) / 180.0;
    const phi = (lat * Math.PI) / 180.0;
    const lambda = (lng * Math.PI) / 180.0;

    const psi = Math.atan2(
      Math.sin(lambdaK - lambda),
      Math.cos(phi) * Math.tan(phiK) - Math.sin(phi) * Math.cos(lambdaK - lambda)
    );

    return (psi * 180.0) / Math.PI;
  };

  const startTracking = async () => {
    try {
      // 1. Get Location
      navigator.geolocation.getCurrentPosition(
        async (pos) => {
          const { latitude, longitude } = pos.coords;
          setLocation({ lat: latitude, lng: longitude });
          
          // Fetch from Aladhan API
          try {
            const res = await fetch(`https://api.aladhan.com/v1/qibla/${latitude}/${longitude}`);
            const data = await res.json();
            if (data.code === 200) {
              setQiblaDirection(data.data.direction);
            } else {
              // Fallback to local calculation if API fails
              const qibla = calculateQibla(latitude, longitude);
              setQiblaDirection(qibla);
            }
          } catch (err) {
            const qibla = calculateQibla(latitude, longitude);
            setQiblaDirection(qibla);
          }
          
          setPermissionState('granted');
        },
        (err) => {
          setError("Location access is required to find Qibla.");
          setPermissionState('denied');
        }
      );

      // 2. Handle Orientation (iOS requires explicit permission)
      if (typeof (DeviceOrientationEvent as any).requestPermission === 'function') {
        const response = await (DeviceOrientationEvent as any).requestPermission();
        if (response === 'granted') {
          window.addEventListener('deviceorientation', handleOrientation, true);
        }
      } else {
        window.addEventListener('deviceorientationabsolute', handleOrientation, true);
        // Fallback to non-absolute if absolute is not supported
        window.addEventListener('deviceorientation', handleOrientation, true);
      }
    } catch (err) {
      setError("Your device doesn't support compass features.");
    }
  };

  const handleOrientation = (e: DeviceOrientationEvent) => {
    let compass = (e as any).webkitCompassHeading || e.alpha;
    if (compass !== null && compass !== undefined) {
      // On some devices alpha is CCW, so we might need 360 - alpha
      // but absoluteOrientation or webkitCompassHeading is usually CW
      setHeading(compass);
      setIsCalibrated(true);
    }
  };

  // Calculate the relative rotation for the needle
  // The qiblaDirection is the absolute bearing from North
  // The heading is our current orientation from North
  const relativeQibla = qiblaDirection !== null ? (qiblaDirection - heading + 360) % 360 : 0;
  
  // Alignment check (within 5 degrees)
  const isAligned = Math.abs(relativeQibla) < 5 || Math.abs(relativeQibla - 360) < 5;

  useEffect(() => {
    if (isAligned && "vibrate" in navigator) {
      navigator.vibrate(20);
    }
  }, [isAligned]);

  return (
    <div className="min-h-screen bg-[#FDFCF8] text-slate-800 islamic-pattern overflow-hidden">
      <div className="max-w-2xl mx-auto px-6 py-12 min-h-screen flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between mb-12">
          <Link href="/" className="p-4 bg-white text-slate-400 rounded-2xl hover:bg-white hover:text-primary transition-all active:scale-90 shadow-sm border border-slate-100">
            <ArrowLeft className="w-6 h-6" />
          </Link>
          <div className="text-center">
            <h1 className="text-xl font-black tracking-tight uppercase">Qibla Finder</h1>
            <div className="flex items-center justify-center gap-2 text-primary text-[10px] font-bold uppercase tracking-widest mt-1">
              <Navigation className="w-3 h-3" /> Real-time Compass
            </div>
          </div>
          <div className="w-14" /> {/* Spacer */}
        </div>

        <div className="flex-1 flex flex-col items-center justify-center relative">
          {permissionState !== 'granted' ? (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center space-y-8 max-w-sm"
            >
              <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Compass className="w-12 h-12 text-primary animate-pulse" />
              </div>
              <h2 className="text-2xl font-black text-slate-800">Find the Kaaba</h2>
              <p className="text-slate-500 leading-relaxed">
                We need your location and compass access to point you in the right direction. For best results, place your phone flat.
              </p>
              <button 
                onClick={startTracking}
                className="w-full py-5 bg-primary text-white rounded-[2rem] font-bold shadow-xl shadow-primary/20 hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-3"
              >
                <LocateFixed className="w-5 h-5" />
                Enable Finder
              </button>
            </motion.div>
          ) : (
            <>
              {/* Distance Display */}
              <motion.div 
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="absolute top-0 text-center"
              >
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-100 shadow-sm mb-2">
                  <MapPin className="w-3 h-3 text-primary" />
                  <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                    Your Location: {location?.lat.toFixed(2)}°, {location?.lng.toFixed(2)}°
                  </span>
                </div>
              </motion.div>

              {/* The Compass */}
              <div className="relative w-72 h-72 md:w-96 md:h-96">
                {/* Outer Ring */}
                <div className="absolute inset-0 rounded-full border-[12px] border-white shadow-[0_30px_100px_rgba(0,0,0,0.05)]" />
                
                {/* Degree Marks */}
                <div className="absolute inset-4 rounded-full border border-slate-100">
                   {[...Array(12)].map((_, i) => (
                     <div 
                      key={i} 
                      className="absolute top-0 left-1/2 -translate-x-1/2 w-0.5 h-3 bg-slate-200 origin-[0_140px] md:origin-[0_180px]"
                      style={{ transform: `rotate(${i * 30}deg)` }}
                     />
                   ))}
                </div>

                {/* Compass Heading (North) */}
                <motion.div 
                  className="absolute inset-0 flex items-center justify-center"
                  animate={{ rotate: -heading }}
                  transition={{ type: "spring", stiffness: 40, damping: 20 }}
                >
                  <span className="absolute top-6 font-black text-xs text-red-500">N</span>
                  <span className="absolute bottom-6 font-black text-xs text-slate-300">S</span>
                  <span className="absolute right-6 font-black text-xs text-slate-300">E</span>
                  <span className="absolute left-6 font-black text-xs text-slate-300">W</span>
                </motion.div>

                {/* Qibla Needle */}
                <motion.div 
                  className="absolute inset-0 flex items-center justify-center z-10"
                  animate={{ rotate: relativeQibla }}
                  transition={{ type: "spring", stiffness: 30, damping: 15 }}
                >
                  {/* The Arrow */}
                  <div className="relative h-full w-full flex flex-col items-center">
                    <div className={cn(
                      "mt-8 w-1 h-32 md:h-44 rounded-full transition-colors duration-500",
                      isAligned ? "bg-primary shadow-[0_0_30px_rgba(16,185,129,0.5)]" : "bg-slate-300"
                    )} />
                    <div className={cn(
                      "absolute top-0 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-500",
                      isAligned ? "bg-primary scale-125 text-white" : "bg-slate-200 text-slate-400"
                    )}>
                      <Compass className="w-4 h-4" />
                    </div>
                  </div>
                </motion.div>

                {/* Center Point */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-white border-4 border-primary rounded-full z-20 shadow-lg" />
              </div>

              {/* Status Message */}
              <div className="mt-16 text-center">
                <AnimatePresence mode="wait">
                  {isAligned ? (
                    <motion.div
                      key="aligned"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="flex flex-col items-center gap-3"
                    >
                      <div className="px-6 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-black uppercase tracking-widest">
                        Perfectly Aligned
                      </div>
                      <p className="text-slate-500 text-sm">Facing the Kaaba Makkah</p>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="searching"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="text-slate-400 text-sm italic"
                    >
                      Rotate your phone to align with the arrow
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </>
          )}
        </div>

        {/* Footer Info */}
        <div className="mt-auto p-6 bg-white/50 border border-white rounded-3xl flex items-start gap-4">
          <Info className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
          <div className="text-xs text-slate-500 leading-relaxed">
            <p className="font-bold text-slate-700 mb-1">Calibration Tips:</p>
            Place your phone flat on a surface and keep it away from magnetic objects or electronics for better accuracy.
          </div>
        </div>
      </div>
    </div>
  );
}
