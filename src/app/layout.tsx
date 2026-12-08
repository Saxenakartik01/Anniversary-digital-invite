import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Our Anniversary · Harry & Olivia",
  description:
    "You are cordially invited to our Anniversary Celebration — Saturday, November 14th at The Royal Paradise, New Delhi.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#1b2844",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=EB+Garamond:ital,wght@0,400;0,500;0,600;1,400&family=Great+Vibes&family=Pinyon+Script&display=swap"
        />
        <link
          rel="preload"
          as="image"
          href="/images/intro-bg.webp"
          imageSrcSet="/images/intro-bg-sm.webp 430w, /images/intro-bg.webp 576w"
          imageSizes="(max-width: 600px) 100vw, 430px"
        />
        <link
          rel="preload"
          as="image"
          href="/images/hero-arch.webp"
          imageSrcSet="/images/hero-arch-sm.webp 430w, /images/hero-arch.webp 576w"
          imageSizes="(max-width: 600px) 100vw, 430px"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
