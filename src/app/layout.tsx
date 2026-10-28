import type React from "react";
import type { Metadata } from "next";
import "./globals.css";
import localFont from "next/font/local";
import ColorModeProvider from "@/provider/ThemeProvider";
import Navbar from "@/components/globals/navbar";
import LenisWrapper from "@/components/wrappers/lenis-wrapper";

const averta = localFont({
  src: "../fonts/averta/id-averta-2.woff",
  variable: "--font-averta",
  display: "swap",
});

const avertaSemibold = localFont({
  src: "../fonts/averta/id-averta-1.woff",
  variable: "--font-averta-semibold",
  display: "swap",
});

const avertaBold = localFont({
  src: "../fonts/averta/id-averta-3.woff",
  variable: "--font-averta-bold",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.sulavbaral.com.np"),
  title: { default: "Sulav Baral — Frontend Developer", template: "%s | Sulav Baral" },
  description: "Frontend developer in Kathmandu building React and Next.js websites and applications. Explore selected work and get in touch about a project.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website", locale: "en_US", siteName: "Sulav Baral", url: "/",
    title: "Sulav Baral — Frontend Developer",
    description: "Websites and applications, built in Kathmandu. Selected work, background, and contact.",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Sulav Baral — Frontend Developer" }],
  },
  twitter: { card: "summary_large_image", title: "Sulav Baral — Frontend Developer", images: ["/opengraph-image"] },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${averta.variable} ${avertaSemibold.variable} ${avertaBold.variable}`}
      >
        <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-md focus:bg-background focus:px-4 focus:py-3 focus:text-foreground">Skip to content</a>
        <LenisWrapper>
          <ColorModeProvider>
            <Navbar />
            {children}
          </ColorModeProvider>
        </LenisWrapper>
      </body>
    </html>
  );
}
