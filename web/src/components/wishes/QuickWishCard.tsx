"use client";

import { useState } from "react";
import confetti from "canvas-confetti";
import {
  Check,
  Compass,
  Copy,
  ExternalLink,
  Gift,
  MessageCircle,
  TreePine,
} from "lucide-react";
import { getSiteOrigin } from "@/config/site";
import { buildWhatsAppShareUrl, copyToClipboard } from "@/lib/sharing";
import { MAX_NAME_LENGTH, sanitizeText } from "@/lib/validation";
import { buildSimpleWishUrl } from "@/lib/wish-generator";
import { CardCornerAccents } from "@/components/ui/CornerDecorations";
import { useAppStore } from "@/store/useAppStore";

export function QuickWishCard() {
  const setMode = useAppStore((s) => s.setMode);
  const [recipientName, setRecipientName] = useState("");
  const [senderName, setSenderName] = useState("");
  const [generatedTo, setGeneratedTo] = useState<string | null>(null);
  const [generatedFrom, setGeneratedFrom] = useState<string>("");
  const [generatedUrl, setGeneratedUrl] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanTo = sanitizeText(recipientName, MAX_NAME_LENGTH);
    const cleanFrom = sanitizeText(senderName, MAX_NAME_LENGTH);
    if (!cleanTo || !cleanFrom) return;
    const origin = getSiteOrigin();
    const url = buildSimpleWishUrl(cleanTo, cleanFrom, origin);
    setGeneratedTo(cleanTo);
    setGeneratedFrom(cleanFrom);
    setGeneratedUrl(url);
    void confetti({
      particleCount: 55,
      spread: 80,
      origin: { y: 0.6 },
      colors: ["#FF1A2B", "#00C846", "#FFD700", "#FFFFFF"],
    });
  };

  const handleCopy = async () => {
    if (!generatedUrl) return;
    const ok = await copyToClipboard(generatedUrl);
    if (ok) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    }
  };

  const handleReset = () => {
    setRecipientName("");
    setGeneratedTo(null);
    setGeneratedUrl(null);
    setCopied(false);
  };

  return (
    <div className="pointer-events-auto relative w-full max-w-[360px] overflow-hidden rounded-2xl border-2 border-[#E60023] bg-gradient-to-b from-[#09321C]/95 to-[#051C10]/96 text-center text-white shadow-2xl sm:max-w-md sm:rounded-3xl sm:backdrop-blur-md">
      {/* Vibrant Real Christmas Red Top Ribbon */}
      <div className="bg-gradient-to-r from-[#B8001C] via-[#E60023] to-[#B8001C] px-4 py-2 sm:px-5 sm:py-2.5">
        <div className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-white sm:text-[11px]">
          <TreePine className="h-3 w-3 text-[#FFD700] sm:h-3.5 sm:w-3.5" />
          <span>Heri ya Krismasi 2026</span>
          <TreePine className="h-3 w-3 text-[#FFD700] sm:h-3.5 sm:w-3.5" />
        </div>
      </div>

      <div className="relative px-4 pb-4 pt-3.5 sm:px-6 sm:pb-6 sm:pt-5">
        <CardCornerAccents />

        <h1 className="text-lg font-extrabold leading-snug tracking-tight text-white sm:text-3xl">
          Mtakie Mpendwa Wako{" "}
          <span className="text-[#FFD700]">Krismasi Njema</span>
        </h1>

        {!generatedUrl ? (
          <form onSubmit={handleGenerate} className="mt-3.5 space-y-2.5 sm:mt-5 sm:space-y-3">
            <input
              type="text"
              required
              maxLength={MAX_NAME_LENGTH}
              value={recipientName}
              onChange={(e) => setRecipientName(e.target.value)}
              placeholder="Jina la unayemtakia (mfano: Amina)"
              className="w-full rounded-xl border-2 border-[#E60023]/70 bg-[#07101d]/95 px-3.5 py-2.5 text-center text-xs font-medium text-white placeholder:text-white/50 focus:border-[#00C846] focus:outline-none sm:rounded-2xl sm:px-4 sm:py-3 sm:text-sm"
            />

            <input
              type="text"
              required
              maxLength={MAX_NAME_LENGTH}
              value={senderName}
              onChange={(e) => setSenderName(e.target.value)}
              placeholder="Jina lako (mfano: Juma)"
              className="w-full rounded-xl border-2 border-[#00B843]/70 bg-[#07101d]/95 px-3.5 py-2.5 text-center text-xs font-medium text-white placeholder:text-white/50 focus:border-[#FFD700] focus:outline-none sm:rounded-2xl sm:px-4 sm:py-3 sm:text-sm"
            />

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#D90429] to-[#FF1A2B] px-4 py-2.5 text-xs font-bold text-white shadow-lg ring-1 ring-[#FFD700]/60 transition hover:scale-[1.01] hover:brightness-110 sm:rounded-2xl sm:px-5 sm:py-3.5 sm:text-sm"
            >
              <Gift className="h-4 w-4 text-[#FFD700]" />
              <span>Tengeneza Link ya Salamu 🎁</span>
            </button>
          </form>
        ) : (
          <div className="mt-3.5 space-y-2.5 sm:mt-5 sm:space-y-3.5">
            <div className="rounded-xl border border-[#00B843]/60 bg-[#07101d]/90 p-2.5 sm:rounded-2xl sm:p-3.5">
              <p className="text-[11px] font-bold text-[#FFD700] sm:text-xs">
                Link ya {generatedTo} iko tayari! 🎁
              </p>
              <p className="mt-1 break-all rounded-lg bg-black/40 px-2.5 py-1.5 text-[11px] text-white/90 sm:text-xs">
                {generatedUrl}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2 sm:gap-2.5">
              <a
                href={buildWhatsAppShareUrl(
                  generatedTo || "Rafiki",
                  generatedFrom,
                  generatedUrl
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-[#008F39] to-[#00B843] px-3 py-2.5 text-xs font-bold text-white shadow-md transition hover:brightness-110 sm:rounded-2xl sm:px-4 sm:py-3 sm:text-sm"
              >
                <MessageCircle className="h-3.5 w-3.5 text-white sm:h-4 sm:w-4" />
                <span>WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={handleCopy}
                className="flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-[#D90429] to-[#E60023] px-3 py-2.5 text-xs font-bold text-white shadow-md transition hover:brightness-110 sm:rounded-2xl sm:px-4 sm:py-3 sm:text-sm"
              >
                {copied ? (
                  <Check className="h-3.5 w-3.5 text-[#FFD700] sm:h-4 sm:w-4" />
                ) : (
                  <Copy className="h-3.5 w-3.5 text-[#FFD700] sm:h-4 sm:w-4" />
                )}
                <span>{copied ? "Imenakiliwa" : "Nakili Link"}</span>
              </button>
            </div>

            <div className="flex items-center justify-center gap-3 pt-0.5 text-[11px] sm:gap-4 sm:text-xs">
              <a
                href={generatedUrl}
                className="inline-flex items-center gap-1 font-bold text-[#FFD700] hover:underline"
              >
                <ExternalLink className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                <span>Fungua Uone</span>
              </a>
              <span className="text-white/30">•</span>
              <button
                type="button"
                onClick={handleReset}
                className="font-semibold text-white/85 hover:text-white"
              >
                Mtakie Mwingine
              </button>
            </div>
          </div>
        )}

        <div className="mt-3.5 border-t border-white/10 pt-2.5 sm:mt-5 sm:pt-3.5">
          <button
            type="button"
            onClick={() => setMode("explore")}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#00B843]/70 bg-[#009E3A]/25 px-3.5 py-1.5 text-[11px] font-bold text-white transition hover:bg-[#009E3A]/45 sm:px-4 sm:py-2 sm:text-xs"
          >
            <Compass className="h-3.5 w-3.5 text-[#FFD700]" />
            <span>Tazama Kisiwa cha 3D</span>
          </button>
        </div>
      </div>
    </div>
  );
}
