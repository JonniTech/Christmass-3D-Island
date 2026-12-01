"use client";

import { Gift, RotateCcw } from "lucide-react";
import { EXTERIOR_CAMERAS } from "@/config/site";
import { useAppStore } from "@/store/useAppStore";

export function ExploreControls() {
  const mode = useAppStore((s) => s.mode);
  const activeCameraId = useAppStore((s) => s.activeCameraId);

  const setMode = useAppStore((s) => s.setMode);
  const flyTo = useAppStore((s) => s.flyTo);
  const resetCamera = useAppStore((s) => s.resetCamera);

  if (mode === "landing") return null;

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-20 flex flex-col items-center gap-2 p-2.5 sm:gap-2.5 sm:p-4">
      {/* Bottom-Center Shortcut Actions: Tuma Salamu za Krismasi + Rudisha Kamera */}
      <div className="pointer-events-auto flex flex-wrap items-center justify-center gap-2 sm:gap-2.5">
        <button
          type="button"
          onClick={() => setMode("landing")}
          className="flex items-center gap-1.5 rounded-full border-2 border-[#FFD700] bg-gradient-to-r from-[#C8001D] to-[#E60023] px-3.5 py-2 text-[11px] font-extrabold text-white shadow-xl transition hover:scale-105 hover:brightness-110 sm:gap-2 sm:px-5 sm:py-2.5 sm:text-sm"
        >
          <Gift className="h-3.5 w-3.5 text-[#FFD700] sm:h-4 sm:w-4" />
          <span>Tuma Salamu za Krismasi</span>
        </button>

        <button
          type="button"
          onClick={resetCamera}
          className="flex items-center gap-1.5 rounded-full border border-[#00C846]/70 bg-[#082917]/92 px-3 py-2 text-[11px] font-bold text-white shadow-lg transition hover:bg-[#0d3d23] sm:px-4 sm:py-2.5 sm:text-xs"
        >
          <RotateCcw className="h-3 w-3 text-[#FFD700] sm:h-3.5 sm:w-3.5" />
          <span>Rudisha Kamera</span>
        </button>
      </div>

      {/* Exterior Camera Presets */}
      <div className="pointer-events-auto flex max-w-full items-center gap-1 overflow-x-auto rounded-xl border-2 border-[#00A83F]/65 bg-[#082917]/92 p-1 shadow-xl sm:gap-1.5 sm:rounded-2xl sm:p-1.5">
        {EXTERIOR_CAMERAS.map((preset) => {
          const active = activeCameraId === preset.id;
          return (
            <button
              key={preset.id}
              type="button"
              onClick={() => flyTo(preset.position, preset.target, preset.id)}
              className={`whitespace-nowrap rounded-lg px-2.5 py-1 text-[11px] font-bold transition sm:rounded-xl sm:px-3 sm:py-1.5 sm:text-xs ${
                active
                  ? "bg-[#E60023] text-white ring-1 ring-[#FFD700]"
                  : "text-white/90 hover:bg-white/10"
              }`}
            >
              {preset.label.sw}
            </button>
          );
        })}
      </div>

      <p className="hidden rounded-full border border-[#00A83F]/40 bg-[#082917]/90 px-3.5 py-1 text-[11px] font-semibold text-white/95 shadow sm:block">
        Buruta kuzungusha • Scroll kukuza na kutazama kisiwa
      </p>
    </div>
  );
}
