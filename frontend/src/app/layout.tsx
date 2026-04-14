import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { queryStrapi } from "@/lib/strapi";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export async function generateMetadata(): Promise<Metadata> {
  try {
    const global = await queryStrapi("global").catch(() => null);
    return {
      title: global?.data?.Site_Name || "Digital Media Portal",
      description: "Premium Digital Archive and Content Management Portal",
    };
  } catch (error) {
    return {
      title: "Digital Media Portal",
      description: "Premium Digital Archive",
    };
  }
}

import { AudioProvider } from "@/context/AudioContext";
import { StickyPlayer } from "@/components/Player/StickyPlayer";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col" suppressHydrationWarning>
        <AudioProvider>
          {children}
          <StickyPlayer />
        </AudioProvider>
      </body>
    </html>
  );
}
