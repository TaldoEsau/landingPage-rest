import type { Metadata } from "next";
import { Fraunces, Inter, Caveat } from "next/font/google";
import "./globals.css";
import { Announcement } from "@/components/site/Announcement";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";

const display = Fraunces({
  subsets: ["latin"],
  variable: "--font-display-src",
  display: "swap",
  axes: ["SOFT", "WONK", "opsz"],
});

const body = Inter({
  subsets: ["latin"],
  variable: "--font-body-src",
  display: "swap",
});

const hand = Caveat({
  subsets: ["latin"],
  variable: "--font-hand-src",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Firefly Restaurant · Noe Valley, San Francisco",
  description:
    "A Noe Valley kitchen where globe-trotting comfort food meets seasonal California produce — and a little witchy magic. Reservations Tuesday–Saturday.",
  metadataBase: new URL("https://www.fireflysf.com"),
  openGraph: {
    title: "Firefly Restaurant · Noe Valley, San Francisco",
    description:
      "Globe-trotting comfort food, seasonal California produce, a little witchy magic. Tuesday–Saturday, after dark.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${hand.variable}`}>
      <body>
        <Announcement />
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
