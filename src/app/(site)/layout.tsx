import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import EnquiryCTA from "@/components/sections/EnquiryCTA";
import ExploreLinks from "@/components/sections/ExploreLinks";

// Layout for the public-facing website. The /admin and /api routes live
// outside this route group, so they don't get the site Navbar/Footer chrome.
export default function SiteLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      {/* Offset for the fixed header so page content starts below it. The
          height lives in --header-h (globals.css) so this and the header itself
          cannot disagree. */}
      <main className="flex-1 pt-[var(--header-h)]">{children}</main>
      <ExploreLinks />
      <EnquiryCTA />
      <Footer />
    </div>
  );
}
