"use client";

import { create } from "zustand";
import type { AppMode, HotspotData, Language } from "@/types";
import { EXTERIOR_CAMERAS, INTERIOR_ROOMS } from "@/config/site";

interface AppState {
  mode: AppMode;
  language: Language;
  soundEnabled: boolean;
  showHotspots: boolean;
  wishModalOpen: boolean;
  communityModalOpen: boolean;
  activeHotspot: HotspotData | null;
  cameraTargetPos: [number, number, number];
  cameraLookAt: [number, number, number];
  activeCameraId: string;
  cameraTransitionId: number;
  sceneLoaded: boolean;

  setMode: (mode: AppMode) => void;
  setLanguage: (lang: Language) => void;
  toggleSound: () => void;
  toggleHotspots: () => void;
  setWishModalOpen: (open: boolean) => void;
  setCommunityModalOpen: (open: boolean) => void;
  setActiveHotspot: (hs: HotspotData | null) => void;
  flyTo: (
    pos: [number, number, number],
    target: [number, number, number],
    id?: string
  ) => void;
  enterMansion: () => void;
  exitMansion: () => void;
  resetCamera: () => void;
  setSceneLoaded: (loaded: boolean) => void;
}

const defaultCam = EXTERIOR_CAMERAS[0];
const defaultInterior = INTERIOR_ROOMS[0];

export const useAppStore = create<AppState>((set) => ({
  mode: "landing",
  language: "en",
  soundEnabled: false,
  showHotspots: true,
  wishModalOpen: false,
  communityModalOpen: false,
  activeHotspot: null,
  cameraTargetPos: defaultCam.position,
  cameraLookAt: defaultCam.target,
  activeCameraId: defaultCam.id,
  cameraTransitionId: 0,
  sceneLoaded: false,

  setMode: (mode) => set({ mode }),
  setLanguage: (language) => {
    if (typeof window !== "undefined") {
      try {
        localStorage.setItem("christmas_island_lang", language);
      } catch {
        // ignore storage errors
      }
    }
    set({ language });
  },
  toggleSound: () => set((s) => ({ soundEnabled: !s.soundEnabled })),
  toggleHotspots: () => set((s) => ({ showHotspots: !s.showHotspots })),
  setWishModalOpen: (wishModalOpen) =>
    set({ wishModalOpen, communityModalOpen: false, activeHotspot: null }),
  setCommunityModalOpen: (communityModalOpen) =>
    set({ communityModalOpen, wishModalOpen: false, activeHotspot: null }),
  setActiveHotspot: (activeHotspot) => set({ activeHotspot }),
  flyTo: (position, target, id = "custom") =>
    set((s) => ({
      cameraTargetPos: position,
      cameraLookAt: target,
      activeCameraId: id,
      cameraTransitionId: s.cameraTransitionId + 1,
    })),
  enterMansion: () =>
    set((s) => ({
      mode: "interior",
      activeHotspot: null,
      cameraTargetPos: defaultInterior.position,
      cameraLookAt: defaultInterior.target,
      activeCameraId: defaultInterior.id,
      cameraTransitionId: s.cameraTransitionId + 1,
    })),
  exitMansion: () =>
    set((s) => ({
      mode: "explore",
      activeHotspot: null,
      cameraTargetPos: EXTERIOR_CAMERAS[1].position,
      cameraLookAt: EXTERIOR_CAMERAS[1].target,
      activeCameraId: EXTERIOR_CAMERAS[1].id,
      cameraTransitionId: s.cameraTransitionId + 1,
    })),
  resetCamera: () =>
    set((s) => ({
      cameraTargetPos:
        s.mode === "interior" ? defaultInterior.position : defaultCam.position,
      cameraLookAt:
        s.mode === "interior" ? defaultInterior.target : defaultCam.target,
      activeCameraId:
        s.mode === "interior" ? defaultInterior.id : defaultCam.id,
      cameraTransitionId: s.cameraTransitionId + 1,
    })),
  setSceneLoaded: (sceneLoaded) => set({ sceneLoaded }),
}));
