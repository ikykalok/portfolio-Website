import type { Metadata, Viewport } from "next";
import { DM_Mono, Instrument_Serif, Silkscreen } from "next/font/google";
import "./globals.css";

const dmMono = DM_Mono({
  variable: "--font-dm-mono",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
});

const silkscreen = Silkscreen({
  variable: "--font-silkscreen",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: "Shreyas Raj OS | Interactive portfolio",
  description:
    "Shreyas Raj is a Pune-based AI builder and founder of RapidXAI and EducateX AI. Explore his AI voice, automation, website and teaching work.",
  icons: {
    icon: "/sites/shreyasraj-os/favicon.svg",
  },
  openGraph: {
    type: "website",
    title: "Shreyas Raj | AI YouTuber & RapidXAI Founder",
    description:
      "Meet Shreyas Raj, the Pune-based founder of RapidXAI. Explore public work across AI voice agents, automation, software, websites and production AI.",
    images: ["/sites/shreyasraj-os/assets/case-studies/systems-map.png"],
  },
  twitter: {
    card: "summary_large_image",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#f3b1be",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${dmMono.variable} ${instrumentSerif.variable} ${silkscreen.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
