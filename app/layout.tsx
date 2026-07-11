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

export const metadata: Metadata = {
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
    title: "Mable Logistics LLC",
    description:
      "Reliable freight transportation, dispatching, logistics management, and courier services — regional and national.",
    type: "website",
    locale: "en_US",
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
