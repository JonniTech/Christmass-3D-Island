"use client";

import { Suspense, useState } from "react";
import dynamic from "next/dynamic";
import { useSearchParams } from "next/navigation";
import { ExternalLink } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { extractWishParams } from "@/lib/wish-generator";
import { TopNav } from "@/components/navigation/TopNav";
import { ExploreControls } from "@/components/navigation/ExploreControls";
import { LoadingOverlay } from "@/components/ui/LoadingOverlay";
import { ScreenCornerDecorations } from "@/components/ui/CornerDecorations";
import { CountdownTimer } from "@/components/christmas/CountdownTimer";
import BalloonBackground from "@/components/christmas/BalloonBackground";
import { GiftRevealExperience } from "@/components/wishes/GiftRevealExperience";
import { QuickWishCard } from "@/components/wishes/QuickWishCard";
import { CommunityModal } from "@/components/community/CommunityModal";
import { useAppStore } from "@/store/useAppStore";

const IslandCanvas = dynamic(
  () =>
    import("@/components/3d/IslandCanvas").then((mod) => mod.IslandCanvas),
  { ssr: false }
);

function ChristmasIslandExperience() {
  const searchParams = useSearchParams();
  const mode = useAppStore((s) => s.mode);
  const sceneLoaded = useAppStore((s) => s.sceneLoaded);
  const setCommunityModalOpen = useAppStore((s) => s.setCommunityModalOpen);

  const { to: recipientName, from: senderName } = extractWishParams(
    new URLSearchParams(searchParams.toString())
  );
  const [revealCompleted, setRevealCompleted] = useState(false);

  const showGiftReveal = Boolean(recipientName && !revealCompleted);

  const handleGiftRevealFinished = () => {
    setRevealCompleted(true);
    setCommunityModalOpen(true);
  };

  return (
    <main className="relative h-screen w-screen overflow-hidden bg-[#08111f]">
      {/* Live 3D Christmas Island Background + Interactive Christmas Balloons */}
      <IslandCanvas />
      {sceneLoaded && <BalloonBackground />}
      <ScreenCornerDecorations />
      <LoadingOverlay />
      <TopNav />

      {/* If opened via a shared wish link (?to=Jina&from=Juma), show Gift Box Reveal first! */}
      {showGiftReveal && recipientName && (
        <GiftRevealExperience
          recipientName={recipientName}
          senderName={senderName}
          onFinished={handleGiftRevealFinished}
        />
      )}

      {/* Clean Mobile-Responsive Landing Overlay */}
      {!showGiftReveal && mode === "landing" && (
        <div className="pointer-events-none fixed inset-0 z-20 flex flex-col items-center justify-between px-3 pb-2.5 pt-14 sm:px-4 sm:pb-4 sm:pt-20">
          <div className="pointer-events-auto">
            <CountdownTimer />
          </div>

          <QuickWishCard />

          {/* Compact Festive Footer (slim on mobile!) */}
          <footer className="pointer-events-auto flex flex-wrap items-center justify-center gap-x-2.5 gap-y-0.5 rounded-xl border border-[#00A83F]/65 bg-[#082917]/95 px-3 py-1.5 text-center text-[10px] text-white/90 shadow-lg sm:flex-col sm:rounded-2xl sm:px-4 sm:py-2 sm:text-[11px] sm:backdrop-blur-md">
            <div>
              <strong className="hidden text-white sm:inline">
                {SITE_CONFIG.name} •{" "}
              </strong>
              <span className="font-bold text-[#FFD700]">
                {SITE_CONFIG.organization}
              </span>
            </div>
            <div className="flex items-center gap-2 sm:gap-3">
              <a
                href={SITE_CONFIG.community.whatsappChannelUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-bold text-[#FFD700] hover:underline"
              >
                <span>Channel</span>
                <ExternalLink className="h-2.5 w-2.5 sm:h-3 sm:w-3" />
              </a>
              <span className="text-white/35">|</span>
              <a
                href={SITE_CONFIG.community.whatsappGroupUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-bold text-white hover:text-[#FFD700] hover:underline"
              >
                <span>Group</span>
                <ExternalLink className="h-2.5 w-2.5 sm:h-3 sm:w-3" />
              </a>
            </div>
          </footer>
        </div>
      )}

      <ExploreControls />
      <CommunityModal />
    </main>
  );
}

export default function HomePage() {
  return (
    <Suspense
      fallback={
        <div className="flex h-screen w-screen items-center justify-center bg-[#08111f] text-sm font-semibold text-[#E8B85C]">
          Inaandaa Christmas Island...
        </div>
      }
    >
      <ChristmasIslandExperience />
    </Suspense>
  );
}
