"use client";

import { useState, useEffect } from "react";

export default function GlitchCountdown() {
  const [daysLeft, setDaysLeft] = useState(30);

  useEffect(() => {
    const interval = setInterval(() => {
      setDaysLeft((prev) => (prev > 0 ? prev - 1 : 30));
    }, 86400000);
    return () => clearInterval(interval);
  }, []);

  return (
    <main className="min-h-screen bg-[#0A1628] flex flex-col items-center justify-center relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="helix-strand" />
        <div className="helix-strand" />
        <div className="helix-strand" />
      </div>

      <div className="relative z-10 text-center">
        <div className="glitch-container mb-12">
          <h1
            className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-wider"
            data-text="HELIX DATA ANALYTICS"
          >
            HELIX DATA ANALYTICS
          </h1>
        </div>

        <div className="text-[var(--color-text-secondary)] text-lg md:text-xl mb-8 tracking-widest uppercase">
          Return Date
        </div>

        <div className="countdown-box">
          <div className="text-8xl md:text-9xl lg:text-[12rem] font-bold gradient-text leading-none">
            {daysLeft}
          </div>
          <div className="text-xl md:text-2xl text-[var(--color-text-secondary)] mt-4 tracking-widest uppercase">
            Days Remaining
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 text-sm text-[var(--color-text-secondary)]">
        Helix Data Analytics • Independent Biotech Research
      </div>
    </main>
  );
}
