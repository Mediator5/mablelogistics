import type { Metadata } from "next";
import { Manrope, Sora } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
});

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://mablelogistics.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Mable Logistics LLC | Freight Transportation & Logistics — Sugar Land, TX",
    template: "%s | Mable Logistics LLC",
  },
  description:
    "Mable Logistics LLC delivers reliable freight transportation, dispatching, logistics management, and courier services across Texas and nationwide. Get a free quote today.",
  keywords: [
    "freight transportation",
    "dispatching services",
    "logistics management",
    "courier services",
    "Sugar Land TX logistics",
    "regional freight",
    "national freight",
  ],
  openGraph: {
    title: "Mable Logistics LLC | Freight Transportation & Logistics",
    description:
      "Reliable freight transportation, dispatching, logistics management, and courier services — regional and national. Based in Sugar Land, TX.",
    type: "website",
    locale: "en_US",
    siteName: "Mable Logistics LLC",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Mable Logistics LLC — Freight Transportation, Dispatching, Logistics Management, and Courier Services",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mable Logistics LLC | Freight Transportation & Logistics",
    description:
      "Reliable freight transportation, dispatching, logistics management, and courier services — regional and national. Based in Sugar Land, TX.",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${manrope.variable} ${sora.variable}`}>
      <body className="flex min-h-screen flex-col font-sans">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
