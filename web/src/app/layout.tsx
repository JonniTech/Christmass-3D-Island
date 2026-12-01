import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import { SITE_CONFIG, getSiteOrigin } from "@/config/site";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(getSiteOrigin()),
  title: `${SITE_CONFIG.name} — Heri ya Krismasi kutoka ${SITE_CONFIG.organization}`,
  description: `Tuma na pokea salamu maalum ya Krismasi juu ya kisiwa kizuri cha 3D — Christmas Island na ${SITE_CONFIG.organization}.`,
  openGraph: {
    title: `${SITE_CONFIG.name} — Una Zawadi Maalum ya Krismasi 🎁`,
    description:
      "Fungua zawadi yako ya Krismasi na umtakie mpendwa wako Heri ya Krismasi kwa link ya kipekee!",
    siteName: SITE_CONFIG.name,
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="sw" className={outfit.variable}>
      <body className="min-h-screen bg-[#08111f] font-sans text-[#F3F5F7] antialiased">
        {children}
      </body>
    </html>
  );
}
