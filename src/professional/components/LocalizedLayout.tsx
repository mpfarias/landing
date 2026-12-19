import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Barlow_Condensed, Inter, Manrope, Source_Sans_3 } from "next/font/google";
import { copy, type ProfessionalLocale } from "@/professional/data/localized";
import { site } from "@/professional/data/site";
import "@/app/globals.css";

const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-source-sans",
  display: "swap",
});

const barlow = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-barlow",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#07111F",
};

export function localizedMetadata(locale: ProfessionalLocale): Metadata {
  const t = copy[locale];
  const path = locale === "en" ? "/" : "/pt-br";
  const image = new URL("/opengraph-image", site.url).toString();
  return {
    metadataBase: new URL(site.url),
    title: t.metaTitle,
    description: t.metaDescription,
    applicationName: "Marcelo Farias",
    authors: [{ name: site.name }],
    alternates: {
      canonical: path,
      languages: { en: "/", "pt-BR": "/pt-br", "x-default": "/" },
    },
    openGraph: {
      type: "website",
      locale: locale === "en" ? "en_US" : "pt_BR",
      alternateLocale: locale === "en" ? ["pt_BR"] : ["en_US"],
      url: path,
      siteName: site.name,
      title: t.metaTitle,
      description: t.metaDescription,
      ...(locale === "en" ? { images: [{ url: image, width: 1200, height: 630, alt: t.metaTitle }] } : {}),
    },
    twitter: { card: "summary_large_image", title: t.metaTitle, description: t.metaDescription, ...(locale === "en" ? { images: [image] } : {}) },
    robots: { index: true, follow: true },
  };
}

export function LocalizedLayout({ children, locale }: { children: ReactNode; locale: ProfessionalLocale }) {
  return (
    <html lang={locale === "en" ? "en" : "pt-BR"} data-theme="professional" data-scroll-behavior="smooth"
      className={`${inter.variable} ${manrope.variable} ${sourceSans.variable} ${barlow.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-background text-ink">{children}</body>
    </html>
  );
}
