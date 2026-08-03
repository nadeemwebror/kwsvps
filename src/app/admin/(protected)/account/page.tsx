import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { auth } from "@/auth";
import ChangePasswordForm from "@/components/admin/ChangePasswordForm";

export const dynamic = "force-dynamic";

export default async function AccountPage() {
  const session = await auth();

  return (
    <div>
      <Link
        href="/admin"
        className="inline-flex items-center gap-1.5 text-sm text-warm-gray hover:text-maroon transition-colors mb-6"
      >
        <ArrowLeft size={16} /> Back to posts
      </Link>

      <h1 className="font-serif text-3xl font-bold text-charcoal mb-2">
        Account
      </h1>
      <p className="text-warm-gray mb-8">
        Signed in as{" "}
        <span className="font-medium text-charcoal">{session?.user?.email}</span>
      </p>

      <div className="bg-white rounded-2xl shadow-sm p-8">
        <h2 className="font-serif text-xl font-bold text-charcoal mb-6">
          Change password
        </h2>
        <ChangePasswordForm />
      </div>
    </div>
  );
}
