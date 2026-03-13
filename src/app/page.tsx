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
