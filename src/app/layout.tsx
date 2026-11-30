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
  title: { default: "Sulav Baral — Software Engineer", template: "%s | Sulav Baral" },
  description: "Software engineer from Kathmandu, now based in Ilmenau, Germany, pursuing a Master's in Data Science at TU Ilmenau and building web applications and products.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website", locale: "en_US", siteName: "Sulav Baral", url: "/",
    title: "Sulav Baral — Software Engineer",
    description: "Software engineer from Kathmandu, now based in Ilmenau, Germany. Data Science Master's student at TU Ilmenau. Selected work, background, and contact.",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Sulav Baral — Software Engineer" }],
  },
  twitter: { card: "summary_large_image", title: "Sulav Baral — Software Engineer", images: ["/opengraph-image"] },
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
