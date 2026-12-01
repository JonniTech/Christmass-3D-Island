"use client";

import { useState } from "react";
import confetti from "canvas-confetti";
import { CheckCircle2, Gift, Heart, TreePine } from "lucide-react";
import { CONSTANT_CHRISTMAS_MESSAGE } from "@/lib/wish-generator";
import { christmasAudio } from "@/lib/audio";
import { CardCornerAccents } from "@/components/ui/CornerDecorations";
import { GiftBox3D } from "@/components/wishes/GiftBox3D";

interface GiftRevealExperienceProps {
  recipientName: string;
  senderName?: string | null;
  onFinished: () => void;
}

const CHRISTMAS_COLORS = ["#FF1A2B", "#00C846", "#FFD700", "#FFFFFF"];

function fireGiftOpenExplosion() {
  void confetti({
    particleCount: 95,
    spread: 95,
    startVelocity: 40,
    origin: { x: 0.5, y: 0.55 },
    colors: CHRISTMAS_COLORS,
  });
  window.setTimeout(() => {
    void confetti({
      particleCount: 55,
      angle: 60,
      spread: 70,
      origin: { x: 0, y: 0.7 },
      colors: CHRISTMAS_COLORS,
    });
    void confetti({
      particleCount: 55,
      angle: 120,
      spread: 70,
      origin: { x: 1, y: 0.7 },
      colors: CHRISTMAS_COLORS,
    });
  }, 220);
}

function fireMegaCelebrationShow() {
  const end = Date.now() + 2200;
  const frame = () => {
    void confetti({
      particleCount: 7,
      angle: 60,
      spread: 65,
      origin: { x: 0, y: 0.65 },
      colors: CHRISTMAS_COLORS,
    });
    void confetti({
      particleCount: 7,
      angle: 120,
      spread: 65,
      origin: { x: 1, y: 0.65 },
      colors: CHRISTMAS_COLORS,
    });
    if (Date.now() < end) {
      requestAnimationFrame(frame);
    }
  };
  frame();

  void confetti({
    particleCount: 110,
    spread: 140,
    origin: { x: 0.5, y: 0.2 },
    colors: CHRISTMAS_COLORS,
  });
}

export function GiftRevealExperience({
  recipientName,
  senderName,
  onFinished,
}: GiftRevealExperienceProps) {
  const [stage, setStage] = useState<
    "closed" | "opening" | "revealed" | "celebrating"
  >("closed");

  const handleOpenGift = () => {
    if (stage !== "closed") return;
    christmasAudio.start();
    setStage("opening");
    fireGiftOpenExplosion();
    window.setTimeout(() => {
      setStage("revealed");
    }, 950);
  };

  const handleAcceptWish = () => {
    setStage("celebrating");
    fireMegaCelebrationShow();
    window.setTimeout(() => {
      onFinished();
    }, 2500);
  };

  return (
    <div className="pointer-events-auto fixed inset-0 z-30 flex items-center justify-center overflow-y-auto bg-[#08111f]/55 p-3 backdrop-blur-[2px] sm:p-4">
      {/* Stage 1: Real 3D Animated Gift Box */}
      {(stage === "closed" || stage === "opening") && (
        <div className="relative w-full max-w-[350px] overflow-hidden rounded-2xl border-2 border-[#E60023] bg-gradient-to-b from-[#09321C]/95 to-[#051C10]/96 text-center shadow-2xl sm:max-w-md sm:rounded-3xl">
          <div className="bg-gradient-to-r from-[#B8001C] via-[#E60023] to-[#B8001C] px-4 py-2.5 sm:px-6 sm:py-3">
            <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-white sm:text-xs">
              <TreePine className="h-3.5 w-3.5 text-[#FFD700]" />
              <span>Zawadi Maalum ya Krismasi</span>
            </span>
          </div>

          <div className="relative px-5 pb-6 pt-4 sm:px-7 sm:pb-8 sm:pt-6">
            <CardCornerAccents />

            <h1 className="text-2xl font-extrabold tracking-tight text-white sm:text-4xl">
              Habari, <span className="text-[#FFD700]">{recipientName}</span>!
            </h1>
            <p className="mt-1.5 text-xs text-white/90 sm:text-sm">
              {senderName ? (
                <>
                  Una zawadi maalum ya Krismasi kutoka kwa{" "}
                  <strong className="text-[#FFD700]">{senderName}</strong>!
                </>
              ) : (
                "Gusa box la zawadi hapa chini ufungue salamu yako ya Krismasi."
              )}
            </p>

            {/* Real 3D Three.js Animated Gift Box */}
            <div className="my-1 sm:my-2">
              <GiftBox3D
                isOpening={stage === "opening"}
                onClick={handleOpenGift}
              />
            </div>

            <button
              type="button"
              onClick={handleOpenGift}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#D90429] to-[#E60023] px-6 py-3 text-xs font-bold text-white shadow-xl ring-2 ring-[#FFD700]/75 transition hover:scale-105 hover:brightness-110 sm:px-8 sm:py-3.5 sm:text-sm"
            >
              <Gift className="h-4 w-4 text-[#FFD700]" />
              <span>Fungua Zawadi Yako 🎁</span>
            </button>
          </div>
        </div>
      )}

      {/* Stage 2: Revealed Personalized Christmas Card with Sender Name */}
      {stage === "revealed" && (
        <div className="animate-card-reveal relative w-full max-w-[360px] overflow-hidden rounded-2xl border-2 border-[#E60023] bg-gradient-to-b from-[#09321C]/96 to-[#051C10]/96 text-center shadow-2xl sm:max-w-lg sm:rounded-3xl">
          <div className="bg-gradient-to-r from-[#B8001C] via-[#E60023] to-[#B8001C] px-4 py-2.5 sm:px-6 sm:py-3.5">
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white sm:text-xs">
              🎄 Heri ya Krismasi 2026 🎄
            </p>
          </div>

          <div className="relative px-5 pb-6 pt-4 sm:px-7 sm:pb-8 sm:pt-6">
            <CardCornerAccents />

            <h1 className="text-2xl font-extrabold text-white sm:text-4xl">
              Heri ya Krismasi,{" "}
              <span className="text-[#FFD700]">{recipientName}</span>!
            </h1>

            <div className="mt-4 rounded-xl border border-[#00C846]/55 bg-[#0D4225]/75 p-4 sm:mt-5 sm:rounded-2xl sm:p-5">
              <p className="text-sm leading-relaxed text-white sm:text-lg">
                &ldquo;{CONSTANT_CHRISTMAS_MESSAGE}&rdquo;
              </p>
            </div>

            {/* Clear Sender Attribution Badge */}
            <div className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-[#FFD700]/45 bg-[#6E0818]/85 px-4 py-1.5 text-xs font-bold text-white sm:text-sm">
              <Heart className="h-3.5 w-3.5 fill-[#FF1A2B] text-[#FF1A2B]" />
              <span>
                Kutoka kwa:{" "}
                <strong className="text-[#FFD700]">
                  {senderName || "Mpendwa Wako"}
                </strong>
              </span>
            </div>

            <div className="mt-5 sm:mt-6">
              <button
                type="button"
                onClick={handleAcceptWish}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#D90429] to-[#E60023] px-6 py-3 text-xs font-bold text-white shadow-xl ring-2 ring-[#FFD700]/70 transition hover:scale-[1.03] sm:w-auto sm:px-8 sm:py-3.5 sm:text-sm"
              >
                <CheckCircle2 className="h-4 w-4 text-[#FFD700] sm:h-5 sm:w-5" />
                <span>Pokea Salamu & Sherehekea 🎉</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Stage 3: Mega Celebration Screen */}
      {stage === "celebrating" && (
        <div className="animate-card-reveal relative max-w-[340px] rounded-2xl border-2 border-[#FFD700] bg-gradient-to-b from-[#B8001C]/95 to-[#0A361E]/95 px-6 py-7 text-center shadow-2xl sm:max-w-md sm:rounded-3xl sm:px-8 sm:py-9">
          <div className="text-4xl sm:text-5xl">🎉🎄✨</div>
          <h2 className="mt-3 text-xl font-extrabold text-white sm:mt-4 sm:text-3xl">
            Sherehekea Krismasi Njema,{" "}
            <span className="text-[#FFD700]">{recipientName}</span>!
          </h2>
          <p className="mt-2 text-xs text-white/90 sm:text-sm">
            Baraka, amani na furaha tele ziwe nawe msimu huu wote wa sikukuu!
          </p>
        </div>
      )}
    </div>
  );
}
