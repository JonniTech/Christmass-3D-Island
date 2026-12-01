"use client";

import { Compass, ExternalLink, Gift, Sparkles } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { TRANSLATIONS } from "@/data/translations";
import { CountdownTimer } from "@/components/christmas/CountdownTimer";
import { useAppStore } from "@/store/useAppStore";

export function LandingOverlay() {
  const mode = useAppStore((s) => s.mode);
  const language = useAppStore((s) => s.language);
  const setMode = useAppStore((s) => s.setMode);
  const setWishModalOpen = useAppStore((s) => s.setWishModalOpen);
  const t = TRANSLATIONS[language];

  if (mode !== "landing") return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-20 flex flex-col items-center justify-between px-4 pb-5 pt-20 text-center">
      {/* Top Countdown */}
      <div className="pointer-events-auto">
        <CountdownTimer />
      </div>

      {/* Center Hero Title & CTAs */}
      <div className="pointer-events-auto my-auto max-w-xl rounded-3xl border border-[#E8B85C]/30 bg-[#17283D]/75 px-6 py-7 text-[#F3F5F7] shadow-2xl backdrop-blur-sm">
        <div className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-[#123C2D] px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-[#E8B85C]">
          <Sparkles className="h-3.5 w-3.5" />
          <span>{SITE_CONFIG.name}</span>
        </div>

        <h1 className="text-3xl font-extrabold tracking-tight text-[#F3F5F7] sm:text-5xl">
          {t.welcomeTitle}
        </h1>

        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#F3F5F7]/85 sm:text-base">
          {t.welcomeSubtitle}
        </p>

        <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <button
            type="button"
            onClick={() => setMode("explore")}
            className="flex w-full items-center justify-center gap-2 rounded-full bg-[#E8B85C] px-6 py-3 text-sm font-bold text-[#17283D] shadow-lg transition hover:bg-[#f3cb7b] sm:w-auto"
          >
            <Compass className="h-4 w-4" />
            <span>{t.exploreIsland}</span>
          </button>

          <button
            type="button"
            onClick={() => setWishModalOpen(true)}
            className="flex w-full items-center justify-center gap-2 rounded-full bg-[#A9232D] px-6 py-3 text-sm font-bold text-white shadow-lg transition hover:bg-[#c02a35] sm:w-auto"
          >
            <Gift className="h-4 w-4" />
            <span>{t.createWish}</span>
          </button>
        </div>
      </div>

      {/* Tasteful TERVUX TECHNOLOGIES Footer with Permanent Community Links */}
      <footer className="pointer-events-auto flex flex-col items-center gap-2 rounded-2xl border border-white/15 bg-[#17283D]/85 px-4 py-2.5 text-xs text-[#F3F5F7]/80">
        <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1">
          <span className="font-bold text-[#F3F5F7]">{SITE_CONFIG.name}</span>
          <span>•</span>
          <span>
            {t.footerTagline}{" "}
            <strong className="text-[#E8B85C]">
              {SITE_CONFIG.organization}
            </strong>
          </span>
          <span className="hidden sm:inline">• {SITE_CONFIG.motto}</span>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <a
            href={SITE_CONFIG.community.whatsappChannelUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-semibold text-[#E8B85C] hover:underline"
          >
            <span>{t.followChannel}</span>
            <ExternalLink className="h-3 w-3" />
          </a>
          <span className="text-white/30">|</span>
          <a
            href={SITE_CONFIG.community.whatsappGroupUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-semibold text-[#F3F5F7] hover:text-[#E8B85C] hover:underline"
          >
            <span>{t.joinGroup}</span>
            <ExternalLink className="h-3 w-3" />
          </a>
        </div>
      </footer>
    </div>
  );
}
