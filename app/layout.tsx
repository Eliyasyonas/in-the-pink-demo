import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Caveat, Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";
import MobileActionBar from "@/components/MobileActionBar";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-script",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.inthepink.ae"),
  title: {
    default: "In The Pink — Ladies-only Pilates, spa & cafe in Dubai Hills",
    template: "%s — In The Pink",
  },
  description:
    "Your moment. Your movement. Your pink sanctuary. Ladies-only Pilates, spa and cafe in Dubai Hills. First trial class AED 90.",
  openGraph: {
    title: "In The Pink — Your pink sanctuary in Dubai Hills",
    description:
      "Ladies-only Pilates, spa and cafe in Dubai Hills. First trial class AED 90.",
    type: "website",
    images: [
      {
        url: "/images/hero-studio.jpg",
        width: 1792,
        height: 1024,
        alt: "Sunlit blush-pink Pilates studio with arched doorways and reformers",
      },
    ],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#FCF8F3",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${manrope.variable} ${caveat.variable}`}>
      <body>
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        {children}
        <MobileActionBar />
      </body>
    </html>
  );
}
