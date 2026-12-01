"use client";

import { useEffect, useState } from "react";
import {
  Compass,
  Gift,
  Music,
  SkipForward,
  TreePine,
  Users,
  Volume2,
  VolumeX,
} from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { christmasAudio, type ChristmasTrack } from "@/lib/audio";
import { useAppStore } from "@/store/useAppStore";

export function TopNav() {
  const mode = useAppStore((s) => s.mode);
  const setMode = useAppStore((s) => s.setMode);
  const setCommunityModalOpen = useAppStore((s) => s.setCommunityModalOpen);

  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTrack, setCurrentTrack] = useState<ChristmasTrack>(
    christmasAudio.getCurrentTrack()
  );

  useEffect(() => {
    const unsub = christmasAudio.subscribe((track, playing) => {
      setCurrentTrack(track);
      setIsPlaying(playing);
    });

    void christmasAudio.tryAutoplay().then((started) => {
      if (started) return;
      const unlock = () => {
        if (!christmasAudio.isUserMuted() && !christmasAudio.isPlaying()) {
          christmasAudio.start();
        }
        window.removeEventListener("pointerdown", unlock);
        window.removeEventListener("keydown", unlock);
        window.removeEventListener("touchstart", unlock);
      };
      window.addEventListener("pointerdown", unlock, { passive: true });
      window.addEventListener("keydown", unlock, { passive: true });
      window.addEventListener("touchstart", unlock, { passive: true });
    });

    return () => {
      unsub();
    };
  }, []);

  const handleToggleSound = () => {
    if (isPlaying) {
      christmasAudio.stop();
    } else {
      christmasAudio.start();
    }
  };

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-20 flex items-center justify-between gap-1.5 p-2.5 sm:gap-2 sm:p-5">
      {/* Top-Left Brand Badge with Christmas Pine Tree Icon */}
      <button
        type="button"
        onClick={() => setMode("landing")}
        className="pointer-events-auto flex items-center gap-1.5 rounded-full border-2 border-[#E60023] bg-[#082917]/92 px-2.5 py-1.5 text-white shadow-lg backdrop-blur-md transition hover:border-[#FFD700] sm:gap-2 sm:px-4 sm:py-2"
      >
        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#E60023] text-white sm:h-6 sm:w-6">
          <TreePine className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
        </span>
        <span className="text-[11px] font-extrabold tracking-wide sm:text-sm sm:tracking-wider">
          {SITE_CONFIG.name}
        </span>
      </button>

      {/* Top-Right Action Pills */}
      <nav className="pointer-events-auto flex items-center gap-1 rounded-full border-2 border-[#00A83F]/75 bg-[#082917]/92 p-1 text-[11px] font-bold text-white shadow-lg backdrop-blur-md sm:gap-1.5 sm:text-xs">
        {mode === "explore" ? (
          <button
            type="button"
            onClick={() => setMode("landing")}
            className="flex items-center gap-1 rounded-full bg-[#E60023] px-2.5 py-1 text-white transition hover:bg-[#ff1f3d] sm:gap-1.5 sm:px-3.5 sm:py-1.5"
          >
            <Gift className="h-3.5 w-3.5 text-[#FFD700]" />
            <span className="hidden xs:inline sm:inline">Salamu</span>
          </button>
        ) : (
          <button
            type="button"
            onClick={() => setMode("explore")}
            className="flex items-center gap-1 rounded-full bg-[#008F39] px-2.5 py-1 text-white transition hover:bg-[#00a843] sm:gap-1.5 sm:px-3 sm:py-1.5"
          >
            <Compass className="h-3.5 w-3.5 text-[#FFD700]" />
            <span>3D</span>
          </button>
        )}

        <button
          type="button"
          onClick={() => setCommunityModalOpen(true)}
          aria-label="Group na Channel ya Tervux Technologies"
          className="flex items-center gap-1 rounded-full bg-[#E60023] px-2.5 py-1 text-white transition hover:bg-[#ff1f3d] sm:gap-1.5 sm:px-3 sm:py-1.5"
        >
          <Users className="h-3.5 w-3.5 text-[#FFD700]" />
          <span className="hidden sm:inline">Group / Channel</span>
        </button>

        {/* Christmas Music Player */}
        <div className="flex items-center gap-0.5 rounded-full border border-[#FFD700]/55 bg-[#051c10] px-1.5 py-0.5">
          <button
            type="button"
            onClick={handleToggleSound}
            aria-label={isPlaying ? "Zima Muziki" : "Washa Muziki"}
            title={isPlaying ? `Inacheza: ${currentTrack.title}` : "Washa Muziki"}
            className={`flex items-center gap-1.5 rounded-full px-2 py-1 transition ${
              isPlaying
                ? "bg-[#FFD700] text-[#051c10]"
                : "text-white hover:bg-white/10"
            }`}
          >
            {isPlaying ? (
              <Volume2 className="h-3.5 w-3.5" />
            ) : (
              <VolumeX className="h-3.5 w-3.5" />
            )}
            <span className="hidden max-w-[110px] truncate text-[11px] lg:inline">
              {isPlaying ? currentTrack.title : "Muziki"}
            </span>
          </button>

          <button
            type="button"
            onClick={() => christmasAudio.nextTrack()}
            aria-label="Badili Wimbo"
            title="Badili Wimbo"
            className="flex items-center justify-center rounded-full p-1 text-[#FFD700] transition hover:bg-white/10"
          >
            {isPlaying ? (
              <SkipForward className="h-3.5 w-3.5" />
            ) : (
              <Music className="h-3.5 w-3.5" />
            )}
          </button>
        </div>
      </nav>
    </header>
  );
}
