"use client";

import { useState, useEffect } from "react";

export default function LoadingScreen() {
  const [dots, setDots] = useState("");

  useEffect(() => {
    const interval = setInterval(() => {
      setDots((d) => (d.length >= 3 ? "" : d + "."));
    }, 500);
    return () => clearInterval(interval);
  }, []);

  return (
    <main className="min-h-screen bg-black flex flex-col items-center justify-center relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="scanlines" />
        <div className="noise" />
      </div>

      <div className="relative z-10 text-center">
        <div className="mb-8">
          <svg width="48" height="48" viewBox="0 0 48 48" fill="none" className="mx-auto">
            <path
              d="M24 4C24 4 8 14 8 24C8 34 24 44 24 44"
              stroke="white"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path
              d="M24 4C24 4 40 14 40 24C40 34 24 44 24 44"
              stroke="white"
              strokeWidth="2"
              strokeLinecap="round"
              strokeOpacity="0.5"
            />
            <circle cx="24" cy="10" r="3" fill="white" />
            <circle cx="16" cy="20" r="2.5" fill="white" />
            <circle cx="32" cy="20" r="2.5" fill="white" strokeOpacity="0.5" />
            <circle cx="14" cy="30" r="2.5" fill="white" />
            <circle cx="34" cy="30" r="2.5" fill="white" strokeOpacity="0.5" />
            <circle cx="24" cy="40" r="3" fill="white" strokeOpacity="0.5" />
          </svg>
        </div>

        <h1 className="text-3xl md:text-5xl font-light tracking-[0.3em] text-white mb-12 uppercase">
          Helix Data Analytics
        </h1>

        <div className="flex items-center justify-center gap-1">
          <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
          <div className="w-2 h-2 bg-white rounded-full animate-pulse" style={{ animationDelay: "0.2s" }} />
          <div className="w-2 h-2 bg-white rounded-full animate-pulse" style={{ animationDelay: "0.4s" }} />
        </div>
        <p className="text-white/60 text-sm mt-4 tracking-widest">LOADING</p>
      </div>

      <div className="absolute bottom-8 text-xs text-white/30 tracking-widest">
        INDEPENDENT BIOTECH RESEARCH
      </div>
    </main>
  );
}
