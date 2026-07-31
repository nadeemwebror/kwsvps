import type { Metadata } from "next";
import { Geist, Playfair_Display, Josefin_Sans, Caveat, Lobster, Fraunces, Instrument_Sans } from "next/font/google";
import "./globals.css";
import { SITE_URL } from "@/lib/site";

const geist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});



const playfair = Playfair_Display({
  
  variable: "--font-playfair",
  subsets: ["latin"],
  style: ["normal", "italic"],
  weight: ["400", "500", "600", "700", "800"],
});

const josefin = Josefin_Sans({
  variable: "--font-josefin",
  subsets: ["latin"],
  weight: ["300", "400", "600", "700"],
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const lobster = Lobster({
  variable: "--font-lobster-src",
  subsets: ["latin"],
  weight: ["400"],
});

// Reference-site fonts (khaitan-world-ghaziabad.vercel.app) — used by the hero
const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  weight: ["600", "700", "800", "900"],
});

const instrumentSans = Instrument_Sans({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Khaitan World School | Premier School in Ghaziabad",
    template: "%s | Khaitan World School",
  },
  description:
    "Khaitan World School - A premier CBSE affiliated school in Ghaziabad nurturing minds and shaping futures for over 25 years. Admissions open for 2025-26.",
  keywords: "CBSE school, Ghaziabad, best school, Khaitan World School, admissions, education",
  icons: {
    icon: [{ url: "/kw_fevicon.jpeg", type: "image/jpeg" }],
    shortcut: "/kw_fevicon.jpeg",
    apple: "/kw_fevicon.jpeg",
  },
  openGraph: {
    type: "website",
    siteName: "Khaitan World School",
    locale: "en_IN",
    url: SITE_URL,
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${geist.variable} ${playfair.variable} ${josefin.variable} ${caveat.variable} ${lobster.variable} ${fraunces.variable} ${instrumentSans.variable} h-full antialiased`}>
      <body className="min-h-full" suppressHydrationWarning>{children}</body>
    </html>
  );
}
