import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { LogOut, FileText, UserCog } from "lucide-react";
import { auth, signOut } from "@/auth";

export const metadata: Metadata = {
  title: "Admin",
  robots: { index: false, follow: false },
};

export default async function ProtectedAdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();
  if (!session?.user) redirect("/admin/login");

  async function handleSignOut() {
    "use server";
    await signOut({ redirectTo: "/admin/login" });
  }

  return (
    <div className="min-h-screen bg-light-gray">
      <header className="bg-maroon text-white">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/admin" className="flex items-center gap-2 font-serif text-lg font-bold">
            <FileText size={20} /> KWS CMS
          </Link>
          <div className="flex items-center gap-4 text-sm">
            <span className="text-white/70 hidden sm:inline">{session.user.email}</span>
            <Link
              href="/admin/account"
              className="flex items-center gap-1.5 hover:text-gold transition-colors"
            >
              <UserCog size={16} /> Account
            </Link>
            <form action={handleSignOut}>
              <button
                type="submit"
                className="flex items-center gap-1.5 hover:text-gold transition-colors"
              >
                <LogOut size={16} /> Sign out
              </button>
            </form>
          </div>
        </div>
      </header>
      <main className="max-w-6xl mx-auto px-6 py-10">{children}</main>
    </div>
  );
}
