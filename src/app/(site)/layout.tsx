import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import EnquiryCTA from "@/components/sections/EnquiryCTA";

// Layout for the public-facing website. The /admin and /api routes live
// outside this route group, so they don't get the site Navbar/Footer chrome.
export default function SiteLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">{children}</main>
      <EnquiryCTA />
      <Footer />
    </div>
  );
}
