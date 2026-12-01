"use client";

import { Html } from "@react-three/drei";
import { Sparkles, DoorOpen, Gift, Users, MapPin } from "lucide-react";
import { HOTSPOTS } from "@/config/site";
import { useAppStore } from "@/store/useAppStore";
import type { HotspotData } from "@/types";

export function InteractiveHotspots() {
  const mode = useAppStore((s) => s.mode);
  const showHotspots = useAppStore((s) => s.showHotspots);
  const flyTo = useAppStore((s) => s.flyTo);
  const setMode = useAppStore((s) => s.setMode);
  const setCommunityModalOpen = useAppStore((s) => s.setCommunityModalOpen);
  const setActiveHotspot = useAppStore((s) => s.setActiveHotspot);

  if (mode === "landing" || !showHotspots) return null;

  const visibleHotspots = HOTSPOTS.filter((h) => h.zone === "exterior");

  const handleSelect = (hs: HotspotData) => {
    if (hs.action === "open-wish") {
      flyTo(hs.cameraPosition, hs.cameraTarget, hs.id);
      setMode("landing");
      return;
    }
    if (hs.action === "open-community") {
      flyTo(hs.cameraPosition, hs.cameraTarget, hs.id);
      setCommunityModalOpen(true);
      return;
    }
    flyTo(hs.cameraPosition, hs.cameraTarget, hs.id);
    setActiveHotspot(hs);
  };

  const renderIcon = (action?: HotspotData["action"]) => {
    switch (action) {
      case "enter-mansion":
        return <DoorOpen className="h-3.5 w-3.5" />;
      case "open-wish":
        return <Gift className="h-3.5 w-3.5" />;
      case "open-community":
        return <Users className="h-3.5 w-3.5" />;
      default:
        return <Sparkles className="h-3.5 w-3.5" />;
    }
  };

  return (
    <group>
      {visibleHotspots.map((hs) => (
        <Html
          key={hs.id}
          position={hs.position}
          center
          distanceFactor={mode === "interior" ? 10 : 28}
          zIndexRange={[10, 0]}
        >
          <button
            type="button"
            onClick={() => handleSelect(hs)}
            className="group flex items-center gap-1.5 whitespace-nowrap rounded-full border border-[#E8B85C]/80 bg-[#17283D]/90 px-3 py-1.5 text-xs font-semibold text-[#F3F5F7] shadow-lg transition hover:scale-105 hover:bg-[#A9232D] hover:border-[#F3F5F7]"
          >
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#E8B85C] text-[#17283D] group-hover:bg-[#F3F5F7]">
              {renderIcon(hs.action) ?? <MapPin className="h-3.5 w-3.5" />}
            </span>
            <span>{hs.title.sw}</span>
          </button>
        </Html>
      ))}
    </group>
  );
}
