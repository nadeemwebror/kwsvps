import type { Metadata } from "next";
import { Geist, Playfair_Display, Josefin_Sans, Caveat } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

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

export const metadata: Metadata = {
  title: "Khaitan World School | Premier School in Ghaziabad",
  description:
    "Khaitan World School - A premier CBSE affiliated school in Ghaziabad nurturing minds and shaping futures for over 25 years. Admissions open for 2025-26.",
  keywords: "CBSE school, Ghaziabad, best school, Khaitan World School, admissions, education",
  icons: {
    icon: [{ url: "/kw_fevicon.jpeg", type: "image/jpeg" }],
    shortcut: "/kw_fevicon.jpeg",
    apple: "/kw_fevicon.jpeg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geist.variable} ${playfair.variable} ${josefin.variable} ${caveat.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col lg:pr-[52px]">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
