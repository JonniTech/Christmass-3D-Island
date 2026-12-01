"use client";

import { useEffect, useState } from "react";
import { SITE_CONFIG } from "@/config/site";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function calculateTimeLeft(): TimeLeft {
  const target = new Date(SITE_CONFIG.christmasDate).getTime();
  const diff = Math.max(0, target - Date.now());
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);

  useEffect(() => {
    setTimeLeft(calculateTimeLeft());
    const id = window.setInterval(() => setTimeLeft(calculateTimeLeft()), 1000);
    return () => window.clearInterval(id);
  }, []);

  if (!timeLeft) return null;

  const items = [
    { value: timeLeft.days, label: "Siku" },
    { value: timeLeft.hours, label: "Saa" },
    { value: timeLeft.minutes, label: "Dak" },
    { value: timeLeft.seconds, label: "Sek" },
  ];

  return (
    <div className="inline-flex flex-col items-center gap-1 rounded-xl border-2 border-[#E60023] bg-gradient-to-r from-[#B8001C]/95 via-[#0B1E14]/95 to-[#007A2F]/95 px-3 py-1.5 text-white shadow-xl backdrop-blur-md sm:gap-1.5 sm:rounded-2xl sm:px-5 sm:py-2.5">
      <span className="text-[9px] font-bold uppercase tracking-[0.14em] text-[#FFD700] sm:text-[11px] sm:tracking-[0.18em]">
        🎄 Siku Zilizobaki Hadi Krismasi 🎄
      </span>
      <div className="flex items-center gap-1.5 sm:gap-3.5">
        {items.map((item) => (
          <div
            key={item.label}
            className="flex min-w-[36px] flex-col items-center rounded-lg border border-[#FFD700]/45 bg-black/45 px-1.5 py-0.5 sm:min-w-[44px] sm:rounded-xl sm:px-2 sm:py-1"
          >
            <span className="text-sm font-extrabold tabular-nums leading-none text-white sm:text-xl">
              {String(item.value).padStart(2, "0")}
            </span>
            <span className="mt-0.5 text-[8px] font-bold uppercase text-[#FFD700] sm:text-[10px]">
              {item.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
