import type { CameraPreset, HotspotData } from "@/types";

export function getSiteOrigin(): string {
  if (typeof window !== "undefined" && window.location?.origin) {
    return window.location.origin.replace(/\/$/, "");
  }
  if (process.env.NEXT_PUBLIC_SITE_URL) {
    return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "");
  }
  const vercelProd =
    process.env.VERCEL_PROJECT_PRODUCTION_URL ||
    process.env.NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL;
  if (vercelProd) {
    return `https://${vercelProd.replace(/^https?:\/\//, "").replace(/\/$/, "")}`;
  }
  const vercelPreview =
    process.env.VERCEL_URL || process.env.NEXT_PUBLIC_VERCEL_URL;
  if (vercelPreview) {
    return `https://${vercelPreview.replace(/^https?:\/\//, "").replace(/\/$/, "")}`;
  }
  return "http://localhost:3000";
}

export const SITE_CONFIG = {
  name: "CHRISTMAS ISLAND",
  tagline: "A magical little world where Christmas wishes come to life.",
  organization: "Tervux Technologies",
  motto: "Learn • Practice • Build",
  christmasDate: "2026-12-25T00:00:00",
  modelPath: "/models/Christmas_Island.glb?v=2",
  community: {
    whatsappChannelUrl:
      "https://whatsapp.com/channel/0029Vb6z2Hp7YSczTRHtmr0N",
    whatsappGroupUrl:
      "https://chat.whatsapp.com/CAmxN3oOVxwGmoyYO0NfQv?s=cl&p=a&mlu=4&ilr=4&iam=2",
  },
} as const;

// Three.js Y-up coordinates matching Blender export (X_three = X_bl, Y_three = Z_bl, Z_three = -Y_bl)
export const EXTERIOR_CAMERAS: CameraPreset[] = [
  {
    id: "hero",
    label: { en: "Island Overview", sw: "Mwonekano wa Kisiwa" },
    position: [42, 26, 48],
    target: [1, 5, 0],
    mode: "explore",
  },
  {
    id: "front",
    label: { en: "Mansion Front", sw: "Mbele ya Jumba" },
    position: [0, 9.5, 31],
    target: [0, 7, -2],
    mode: "explore",
  },
  {
    id: "tree",
    label: { en: "Grand Tree", sw: "Mti Mkuu wa Krismasi" },
    position: [-12, 7.5, 22],
    target: [0, 5.5, 10.5],
    mode: "explore",
  },
  {
    id: "sleigh",
    label: { en: "Santa's Sleigh & Reindeer", sw: "Sleigh ya Santa & Reindeer" },
    position: [19, 6.2, 22],
    target: [11, 3.6, 12.5],
    mode: "explore",
  },
  {
    id: "cars",
    label: { en: "Vintage Cars", sw: "Magari ya Zamani" },
    position: [-14, 5.2, 19],
    target: [-7.4, 3.2, 12],
    mode: "explore",
  },
  {
    id: "dock",
    label: { en: "Winter Harbor", sw: "Bandari ya Baridi" },
    position: [12, 6, 39],
    target: [0, 2.2, 30],
    mode: "explore",
  },
];

export const INTERIOR_ROOMS: CameraPreset[] = [
  {
    id: "entrance",
    label: { en: "Grand Entrance Hall", sw: "Ukumbi Mkuu" },
    position: [0, 5.3, 1.8],
    target: [0, 5.1, -5.5],
    mode: "interior",
    description: {
      en: "Step inside the grand timber hall with the central staircase.",
      sw: "Karibu ndani ya ukumbi mkuu wenye ngazi za mbao.",
    },
  },
  {
    id: "living",
    label: { en: "Living Room & Fireplace", sw: "Sebule & Moto wa Mahali" },
    position: [-4.5, 5.3, 1.5],
    target: [-9.2, 4.9, -1.5],
    mode: "interior",
    description: {
      en: "Cozy stone fireplace, decorated indoor tree, and warm sofas.",
      sw: "Sebule yenye fireplace ya mawe, mti wa Krismasi na sofa.",
    },
  },
  {
    id: "dining",
    label: { en: "Dining Room", sw: "Chumba cha Chakula" },
    position: [4.5, 5.3, 1.5],
    target: [7.6, 4.8, -1.0],
    mode: "interior",
    description: {
      en: "Festive wooden banquet table beneath a golden chandelier.",
      sw: "Meza kubwa ya sikukuu chini ya taa ya dhahabu.",
    },
  },
  {
    id: "kitchen",
    label: { en: "Christmas Kitchen", sw: "Jiko la Krismasi" },
    position: [4.6, 5.3, -5.6],
    target: [8.4, 4.8, -9.2],
    mode: "interior",
    description: {
      en: "Warm holiday kitchen with marble counters and baking island.",
      sw: "Jiko la kisasa lenye kaunta za marumaru.",
    },
  },
  {
    id: "gifts",
    label: { en: "Gift Room", sw: "Chumba cha Zawadi" },
    position: [-4.8, 5.3, -6.5],
    target: [-8.5, 4.8, -9.2],
    mode: "interior",
    description: {
      en: "Shelves stocked with colorful wrapped Christmas presents.",
      sw: "Rafu zilizojaa zawadi za Krismasi zilizofungwa vizuri.",
    },
  },
  {
    id: "garage",
    label: { en: "Integrated Garage", sw: "Gereji ya Jumba" },
    position: [14.6, 4.9, -1.0],
    target: [14.6, 4.5, -5.8],
    mode: "interior",
    description: {
      en: "Timber workshop and festive holiday storage wing.",
      sw: "Gereji iliyounganishwa na jumba ikiwa na rafu na vifaa.",
    },
  },
  {
    id: "master",
    label: { en: "Master Bedroom (Upstairs)", sw: "Chumba Kikuu (Ghorofa ya Juu)" },
    position: [-4.6, 8.6, 1.4],
    target: [-8.8, 7.9, -1.6],
    mode: "interior",
    description: {
      en: "Upper-floor suite overlooking the snowy winter island.",
      sw: "Chumba kikuu cha ghorofa ya juu chenye mandhari ya kisiwa.",
    },
  },
  {
    id: "attic",
    label: { en: "Cozy Attic", sw: "Dari la Mbao" },
    position: [-2.2, 11.7, -1.6],
    target: [3.2, 11.2, -4.4],
    mode: "interior",
    description: {
      en: "Exposed timber roof beams and holiday treasure crates.",
      sw: "Dari lenye mihimili ya mbao na masanduku ya mapambo.",
    },
  },
];

export const HOTSPOTS: HotspotData[] = [
  {
    id: "hs-entrance",
    title: { en: "Grand Mansion Entrance", sw: "Mlango Mkuu wa Jumba" },
    description: {
      en: "Admire the snow-covered timber gables, frozen icicles, glowing lanterns, and festive wreaths.",
      sw: "Tazama paa lenye barafu zilizoganda, taa zinazong'aa, na mapambo ya Krismasi mlangoni.",
    },
    position: [0, 5.6, 5.2],
    cameraPosition: [0, 7.2, 16],
    cameraTarget: [0, 6.2, 2],
    action: "focus",
    zone: "exterior",
  },
  {
    id: "hs-tree",
    title: { en: "Grand Christmas Tree", sw: "Mti Mkuu wa Krismasi" },
    description: {
      en: "Make a personalized Christmas wish for someone special under the tree!",
      sw: "Tengeneza salamu ya kipekee ya Krismasi kwa mpendwa wako!",
    },
    position: [0, 9.2, 10.5],
    cameraPosition: [-10, 7.5, 20],
    cameraTarget: [0, 6.0, 10.5],
    action: "open-wish",
    zone: "exterior",
  },
  {
    id: "hs-sleigh",
    title: { en: "Santa's Sleigh & Reindeer", sw: "Sleigh ya Santa & Reindeer" },
    description: {
      en: "Rudolph and the reindeer team are harnessed and ready for Christmas Eve.",
      sw: "Rudolph na kundi la reindeer wako tayari kwa safari ya Krismasi.",
    },
    position: [11.5, 4.8, 12.2],
    cameraPosition: [18, 6.0, 21],
    cameraTarget: [11.5, 3.6, 12.2],
    action: "focus",
    zone: "exterior",
  },
  {
    id: "hs-cars",
    title: { en: "Vintage Holiday Fleet", sw: "Magari ya Zamani ya Sikukuu" },
    description: {
      en: "Classic red & green vintage Christmas cars parked along the cobblestone loop.",
      sw: "Magari ya zamani mekundu na ya kijani yakiwa yameegeshwa kwa uzuri.",
    },
    position: [-7.4, 4.4, 12.0],
    cameraPosition: [-14, 5.2, 19],
    cameraTarget: [-7.4, 3.2, 12.0],
    action: "focus",
    zone: "exterior",
  },
  {
    id: "hs-community",
    title: { en: "Tervux Technologies", sw: "Tervux Technologies" },
    description: {
      en: "Discover the Tervux Technologies WhatsApp Channel & Community Group.",
      sw: "Jiunge na Tervux Technologies kwenye WhatsApp Channel & Group.",
    },
    position: [-3.4, 4.2, 24.5],
    cameraPosition: [-9, 5.5, 31],
    cameraTarget: [-3.4, 3.5, 24.5],
    action: "open-community",
    zone: "exterior",
  },
];
