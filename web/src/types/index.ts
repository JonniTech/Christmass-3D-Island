export type Language = "en" | "sw";

export type WishTheme =
  | "general"
  | "romantic"
  | "family"
  | "friends"
  | "funny"
  | "professional";

export type AppMode = "landing" | "explore" | "interior";

export interface CameraPreset {
  id: string;
  label: { en: string; sw: string };
  position: [number, number, number];
  target: [number, number, number];
  mode: "explore" | "interior";
  description?: { en: string; sw: string };
}

export interface HotspotData {
  id: string;
  title: { en: string; sw: string };
  description: { en: string; sw: string };
  position: [number, number, number];
  cameraPosition: [number, number, number];
  cameraTarget: [number, number, number];
  action?: "enter-mansion" | "open-wish" | "open-community" | "focus";
  zone: "exterior" | "interior";
}

export interface WishData {
  to: string;
  from: string;
  theme: WishTheme;
  message: string;
}
