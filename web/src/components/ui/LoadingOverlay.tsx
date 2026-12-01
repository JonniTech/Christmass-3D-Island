"use client";

import { useEffect } from "react";
import { useProgress } from "@react-three/drei";
import { Snowflake } from "lucide-react";
import { useAppStore } from "@/store/useAppStore";

export function LoadingOverlay() {
  const sceneLoaded = useAppStore((s) => s.sceneLoaded);
  const setSceneLoaded = useAppStore((s) => s.setSceneLoaded);
  const { active, progress } = useProgress();

  useEffect(() => {
    if (sceneLoaded) return;
    if (!active && progress >= 100) {
      const doneTimer = window.setTimeout(() => setSceneLoaded(true), 150);
      return () => window.clearTimeout(doneTimer);
    }
    const fallbackTimer = window.setTimeout(() => {
      setSceneLoaded(true);
    }, 8000);
    return () => window.clearTimeout(fallbackTimer);
  }, [active, progress, sceneLoaded, setSceneLoaded]);

  if (sceneLoaded) return null;

  const pct = Math.min(100, Math.max(8, Math.round(progress)));

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#08111f] p-6 text-center text-[#F3F5F7]">
      <div className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#E60023] bg-[#0f1f33]">
        <Snowflake className="h-8 w-8 animate-spin text-[#FFD700]" />
      </div>
      <h2 className="mt-5 text-lg font-bold tracking-wide text-[#F3F5F7]">
        Inaandaa Kisiwa cha Krismasi... {pct}%
      </h2>
      <p className="mt-1.5 text-xs text-[#F3F5F7]/70">
        Theluji, taa za Krismasi na zawadi yako vinakuja sekunde chache tu
      </p>
      <div className="mt-5 h-2 w-56 overflow-hidden rounded-full bg-white/10">
        <div
          className="h-full rounded-full bg-gradient-to-r from-[#E60023] via-[#FFD700] to-[#00C846] transition-all duration-300"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
