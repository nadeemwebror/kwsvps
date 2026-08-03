"use client";

import { useState, useTransition } from "react";
import { CheckCircle2, Eye, EyeOff, Loader2 } from "lucide-react";
import { changePassword } from "@/app/admin/account-actions";
import { MIN_PASSWORD_LENGTH } from "@/lib/password-policy";

const inputClass =
  "w-full rounded-xl border border-gray-200 px-4 py-2.5 pr-11 focus:outline-none focus:ring-2 focus:ring-maroon/40";
const labelClass = "block text-sm font-medium text-charcoal mb-1.5";

const EMPTY = { currentPassword: "", newPassword: "", confirmPassword: "" };

export default function ChangePasswordForm() {
  const [form, setForm] = useState(EMPTY);
  const [reveal, setReveal] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);
  const [pending, startTransition] = useTransition();

  function set(key: keyof typeof EMPTY, value: string) {
    setForm((f) => ({ ...f, [key]: value }));
    setError(null);
    setDone(false);
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setDone(false);

    startTransition(async () => {
      const res = await changePassword(form);
      if (res.ok) {
        setForm(EMPTY);
        setDone(true);
      } else {
        setError(res.error ?? "Something went wrong");
      }
    });
  }

  const field = (
    key: keyof typeof EMPTY,
    label: string,
    autoComplete: string,
  ) => (
    <div>
      <label className={labelClass}>{label}</label>
      <div className="relative">
        <input
          type={reveal ? "text" : "password"}
          className={inputClass}
          value={form[key]}
          onChange={(e) => set(key, e.target.value)}
          autoComplete={autoComplete}
          required
        />
        <button
          type="button"
          onClick={() => setReveal((r) => !r)}
          aria-label={reveal ? "Hide passwords" : "Show passwords"}
          className="absolute inset-y-0 right-0 px-3 flex items-center text-warm-gray hover:text-charcoal transition-colors"
        >
          {reveal ? <EyeOff size={17} /> : <Eye size={17} />}
        </button>
      </div>
    </div>
  );

  return (
    <form onSubmit={handleSubmit} className="space-y-5 max-w-md">
      {field("currentPassword", "Current password", "current-password")}
      {field("newPassword", "New password", "new-password")}
      {field("confirmPassword", "Confirm new password", "new-password")}

      <p className="text-xs text-warm-gray">
        At least {MIN_PASSWORD_LENGTH} characters. You stay signed in on this
        device; anywhere else you will need the new password next time.
      </p>

      {error && <p className="text-sm text-maroon">{error}</p>}
      {done && (
        <p className="flex items-center gap-1.5 text-sm text-green-700">
          <CheckCircle2 size={16} /> Password updated.
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="bg-maroon text-white font-semibold px-6 py-2.5 rounded-xl hover:bg-maroon-dark transition-colors flex items-center justify-center gap-2 disabled:opacity-60"
      >
        {pending && <Loader2 className="animate-spin" size={18} />}
        {pending ? "Updating…" : "Update password"}
      </button>
    </form>
  );
}
