import type React from "react";
import type { Metadata } from "next";
import "./globals.css";
import localFont from "next/font/local";
import ColorModeProvider from "@/provider/ThemeProvider";
import LocaleProvider from "@/provider/LocaleProvider";
import Navbar from "@/components/globals/navbar";
import LenisWrapper from "@/components/wrappers/lenis-wrapper";
import { getServerLocale } from "@/lib/i18n-server";
import { getDictionary } from "@/content/locales";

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

export function generateMetadata(): Metadata {
  const locale = getServerLocale();
  const t = getDictionary(locale);

  return {
    metadataBase: new URL("https://www.sulavbaral.com.np"),
    title: {
      default: t.metadata.defaultTitle,
      template: t.metadata.titleTemplate,
    },
    description: t.metadata.description,
    alternates: { canonical: "/" },
    openGraph: {
      type: "website",
      locale: t.metadata.ogLocale,
      siteName: "Sulav Baral",
      url: "/",
      title: t.metadata.defaultTitle,
      description: t.metadata.ogDescription,
      images: [
        {
          url: "/opengraph-image",
          width: 1200,
          height: 630,
          alt: t.metadata.ogAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: t.metadata.defaultTitle,
      images: ["/opengraph-image"],
    },
    robots: { index: true, follow: true },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const locale = getServerLocale();
  const t = getDictionary(locale);

  return (
    <html lang={locale} suppressHydrationWarning>
      <body
        className={`${averta.variable} ${avertaSemibold.variable} ${avertaBold.variable}`}
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-md focus:bg-background focus:px-4 focus:py-3 focus:text-foreground"
        >
          {t.common.skipToContent}
        </a>
        <LocaleProvider initialLocale={locale}>
          <LenisWrapper>
            <ColorModeProvider>
              <Navbar />
              {children}
            </ColorModeProvider>
          </LenisWrapper>
        </LocaleProvider>
      </body>
    </html>
  );
}
