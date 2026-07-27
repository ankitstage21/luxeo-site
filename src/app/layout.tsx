import type { Metadata } from "next";
import { Hanken_Grotesk, Newsreader, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const hanken = Hanken_Grotesk({
  variable: "--font-hanken",
  subsets: ["latin"],
  display: "swap",
});

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  // This build is a client review copy, not production. Luxeo has a live site
  // and a paid SEO engagement — an indexable duplicate would compete with it.
  // Remove `robots` (and public/robots.txt) when this becomes the real site.
  robots: { index: false, follow: false, nocache: true },
  title: "Luxeo Labs — Fragrance manufacturer, UAE & France",
  description:
    "Luxeo Labs manufactures fragrance oils for fine fragrance, personal care, home and air care and fabric care. ISO 9001, ISO 22716, GMP, IFRA and Halal certified, with facilities in Sharjah, Grasse and Mumbai.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${hanken.variable} ${newsreader.variable} ${plexMono.variable} h-full`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
