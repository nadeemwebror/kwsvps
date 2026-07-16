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
      {/* Offset for the fixed 88px header so page content starts below it */}
      <main className="flex-1 pt-[88px]">{children}</main>
      <ExploreLinks />
      <EnquiryCTA />
      <Footer />
    </div>
  );
}
