import type { Metadata } from "next";
import Script from "next/script";
import { Geist, Playfair_Display, Josefin_Sans, Caveat, Lobster, Fraunces, Instrument_Sans } from "next/font/google";
import "./globals.css";
import { SITE_URL } from "@/lib/site";


/** Google Tag Manager container — everything else (GA4, Ads, pixels) is
    configured inside GTM rather than added to the site. */
const GTM_ID = "GTM-W5M9V93J";

/*
 * Production only. Development traffic is a handful of people reloading the
 * same pages all day, and none of it belongs in the numbers the container
 * feeds. NODE_ENV is substituted at build time, so in a dev build the tags
 * below compile away rather than being fetched and ignored.
 *
 * `next build && next start` counts as production — that is where to check the
 * tag before a deploy, since `npm run dev` will not load it.
 */
const GTM_ENABLED = process.env.NODE_ENV === "production";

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
      <body className="min-h-full" suppressHydrationWarning>
        {/* GTM's no-JavaScript fallback. It has to be the first thing in the
            body, which is why it sits here rather than beside the script. */}
        {GTM_ENABLED && (
          <noscript>
            <iframe
              src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
              height="0"
              width="0"
              style={{ display: "none", visibility: "hidden" }}
              title="Google Tag Manager"
            />
          </noscript>
        )}
        {children}
        {/*
         * GTM's loader, verbatim apart from the container id. The App Router
         * has no hand-written <head>, so this goes through next/script:
         * `afterInteractive` injects it into the head once the page is
         * interactive, which is what Next recommends for tag managers and what
         * @next/third-parties does internally. Loading it `beforeInteractive`
         * would block first paint on a third-party request for no gain — GTM
         * queues into dataLayer either way.
         */}
        {GTM_ENABLED && (
          <Script id="google-tag-manager" strategy="afterInteractive">
            {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${GTM_ID}');`}
          </Script>
        )}
      </body>
    </html>
  );
}
