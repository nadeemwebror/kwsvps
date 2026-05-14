import type { Metadata } from "next";
import { Geist, Playfair_Display } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import StickyApplyButton from "@/components/StickyApplyButton";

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

export const metadata: Metadata = {
  title: "Khaitan World School | Premier CBSE School in Ghaziabad",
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
    <html lang="en" className={`${geist.variable} ${playfair.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <StickyApplyButton />
      </body>
    </html>
  );
}
