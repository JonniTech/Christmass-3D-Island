"use client";

import { ExternalLink, Megaphone, MessagesSquare, TreePine, X } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { CardCornerAccents } from "@/components/ui/CornerDecorations";
import { useAppStore } from "@/store/useAppStore";

export function CommunityModal() {
  const open = useAppStore((s) => s.communityModalOpen);
  const setOpen = useAppStore((s) => s.setCommunityModalOpen);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/75 p-3 backdrop-blur-sm sm:p-4">
      <div className="animate-card-reveal relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border-2 border-[#E60023] bg-gradient-to-b from-[#0A361E] via-[#072816] to-[#051C10] text-white shadow-2xl sm:rounded-3xl">
        {/* Festive Real Christmas Red Top Banner */}
        <div className="sticky top-0 z-10 flex items-center justify-between bg-gradient-to-r from-[#B8001C] via-[#E60023] to-[#B8001C] px-4 py-3 sm:px-6 sm:py-4">
          <div className="flex items-center gap-2">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#008F39] text-[#FFD700] shadow sm:h-7 sm:w-7">
              <TreePine className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            </span>
            <span className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-white sm:text-xs sm:tracking-[0.16em]">
              {SITE_CONFIG.organization}
            </span>
          </div>

          {/* Cancel / Close X Button */}
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Funga"
            className="rounded-full border border-white/35 bg-black/20 p-1.5 text-white transition hover:bg-black/40"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="relative p-4 sm:p-7">
          <CardCornerAccents />

          <h2 className="text-lg font-extrabold leading-snug text-white sm:text-[26px] sm:leading-tight">
            Jiunge na WhatsApp Channel & Group ya{" "}
            <span className="text-[#FFD700]">Tervux Technologies</span>
          </h2>
          <p className="mt-1.5 text-xs leading-relaxed text-white/90 sm:mt-2.5 sm:text-sm">
            Karibu tujifunze pamoja! Tunashiriki ujuzi wa teknolojia, mafunzo ya
            kutengeneza mifumo na websites za kisasa, pamoja na taarifa mpya za
            tech kila siku.
          </p>

          <div className="mt-4 grid gap-2.5 sm:mt-6 sm:grid-cols-2 sm:gap-3.5">
            {/* WhatsApp Channel Card (Vibrant Christmas Green) */}
            <div className="flex flex-col justify-between rounded-xl border-2 border-[#00C846]/70 bg-[#0D4225] p-3 shadow-lg sm:rounded-2xl sm:p-4">
              <div>
                <div className="flex items-center gap-2.5 sm:block">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#00A83F] text-white shadow sm:h-10 sm:w-10 sm:rounded-xl">
                    <Megaphone className="h-4 w-4 sm:h-5 sm:w-5" />
                  </div>
                  <h3 className="text-sm font-extrabold text-[#FFD700] sm:mt-3 sm:text-base">
                    WhatsApp Channel
                  </h3>
                </div>
                <p className="mt-1.5 text-[11px] leading-relaxed text-white/90 sm:mt-1 sm:text-xs">
                  Pata taarifa mpya za teknolojia, dondoo fupi za kujifunza na
                  matangazo yetu moja kwa moja.
                </p>
              </div>
              <a
                href={SITE_CONFIG.community.whatsappChannelUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2.5 flex items-center justify-center gap-1.5 rounded-xl bg-[#00B843] px-3 py-2 text-xs font-extrabold text-white shadow-md ring-1 ring-[#FFD700]/60 transition hover:bg-[#00cc4b] sm:mt-4 sm:px-3.5 sm:py-3"
              >
                <span>Fuata Channel</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>

            {/* WhatsApp Group Card (Vibrant Christmas Red) */}
            <div className="flex flex-col justify-between rounded-xl border-2 border-[#FF3347]/80 bg-[#6E0818] p-3 shadow-lg sm:rounded-2xl sm:p-4">
              <div>
                <div className="flex items-center gap-2.5 sm:block">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#E60023] text-[#FFD700] shadow sm:h-10 sm:w-10 sm:rounded-xl">
                    <MessagesSquare className="h-4 w-4 sm:h-5 sm:w-5" />
                  </div>
                  <h3 className="text-sm font-extrabold text-[#FFD700] sm:mt-3 sm:text-base">
                    WhatsApp Group
                  </h3>
                </div>
                <p className="mt-1.5 text-[11px] leading-relaxed text-white/90 sm:mt-1 sm:text-xs">
                  Kutana na wadau wengine wa teknolojia, uliza maswali na
                  badilishana mawazo ya kujenga.
                </p>
              </div>
              <a
                href={SITE_CONFIG.community.whatsappGroupUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2.5 flex items-center justify-center gap-1.5 rounded-xl bg-[#E60023] px-3 py-2 text-xs font-extrabold text-white shadow-md ring-1 ring-[#FFD700]/60 transition hover:bg-[#ff1f3d] sm:mt-4 sm:px-3.5 sm:py-3"
              >
                <span>Jiunge na Group</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* Clear Cancel / Continue Button */}
          <div className="mt-4 flex flex-col items-center gap-1.5 border-t border-white/15 pt-3 sm:mt-6 sm:gap-2 sm:pt-4">
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="w-full rounded-xl border border-white/30 bg-white/10 px-4 py-2 text-[11px] font-bold text-white transition hover:bg-white/20 sm:w-auto sm:px-10 sm:py-2.5 sm:text-xs"
            >
              Sio Sasa — Endelea Kutuma Salamu
            </button>
            <p className="text-[10px] font-semibold text-[#FFD700]/90 sm:text-[11px]">
              {SITE_CONFIG.organization} • {SITE_CONFIG.motto}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
