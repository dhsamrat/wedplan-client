
"use client";

import { useState } from "react";
import { useSession, authClient } from "@/lib/auth-client";
import {
  UserRound,
  Mail,
  ShieldCheck,
  Save,
  Loader2,
  Heart,
  ArrowLeft,
} from "lucide-react";
import Link from "next/link";

export default function VendorProfilePage() {
  const { data: session, isPending } = useSession();

  const [name, setName] = useState("");
  const [initialized, setInitialized] = useState(false);
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  if (session?.user && !initialized) {
    setName(session.user.name || "");
    setInitialized(true);
  }

  const handleUpdate = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setSuccess("");
    setError("");

    if (!name.trim()) {
      setError("Please enter your full name.");
      return;
    }

    try {
      setSaving(true);

      const result = await authClient.updateUser({
        name: name.trim(),
      });

      if (result.error) {
        throw new Error(
          result.error.message || "Profile update failed."
        );
      }

      setSuccess("Your profile has been updated successfully.");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong."
      );
    } finally {
      setSaving(false);
    }
  };

  if (isPending) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-rose-500" />
      </div>
    );
  }

  if (!session || session.user.role !== "vendor") {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-3">
        <h2 className="text-xl font-bold text-gray-800">
          Access Denied
        </h2>
        <p className="text-gray-500">
          Please sign in with a vendor account.
        </p>
        <Link
          href="/sign-in"
          className="rounded-lg bg-rose-500 px-5 py-2 text-white"
        >
          Sign In
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-10">
      <div className="mx-auto max-w-3xl">
        <Link
          href="/vendor/dashboard"
          className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-gray-500 transition hover:text-rose-500"
        >
          <ArrowLeft size={17} />
          Back to Dashboard
        </Link>

        <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
          <div className="bg-gradient-to-r from-rose-500 to-pink-500 px-6 py-8 text-white sm:px-8">
            <div className="mb-3 flex items-center gap-2">
              <Heart size={19} />
              <span className="text-sm font-medium">
                WedPlan Vendor Account
              </span>
            </div>

            <h1 className="text-2xl font-bold sm:text-3xl">
              Profile Settings
            </h1>

            <p className="mt-2 text-sm text-rose-50">
              Manage your personal account information.
            </p>
          </div>

          <form
            onSubmit={handleUpdate}
            className="space-y-6 p-6 sm:p-8"
          >
            <div className="flex items-center gap-4 rounded-xl bg-rose-50 p-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-rose-100 text-rose-600">
                <UserRound size={28} />
              </div>

              <div>
                <h2 className="font-bold text-gray-900">
                  {session.user.name}
                </h2>
                <p className="text-sm text-gray-500">
                  Vendor Account
                </p>
              </div>
            </div>

            {success && (
              <div className="rounded-lg border border-green-200 bg-green-50 p-3 text-sm text-green-700">
                {success}
              </div>
            )}

            {error && (
              <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-600">
                {error}
              </div>
            )}

            <div>
              <label
                htmlFor="name"
                className="mb-2 block text-sm font-semibold text-gray-700"
              >
                Full Name
              </label>

              <div className="relative">
                <UserRound
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                  size={19}
                />

                <input
                  id="name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your full name"
                  className="w-full rounded-xl border border-gray-200 py-3 pl-11 pr-4 text-gray-800 outline-none transition focus:border-rose-400 focus:ring-2 focus:ring-rose-100"
                  required
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-semibold text-gray-700"
              >
                Email Address
              </label>

              <div className="relative">
                <Mail
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                  size={19}
                />

                <input
                  id="email"
                  type="email"
                  value={session.user.email}
                  readOnly
                  className="w-full cursor-not-allowed rounded-xl border border-gray-200 bg-gray-50 py-3 pl-11 pr-4 text-gray-500 outline-none"
                />
              </div>

              <p className="mt-1 text-xs text-gray-400">
                Email address cannot be changed here.
              </p>
            </div>

            <div>
              <label
                htmlFor="role"
                className="mb-2 block text-sm font-semibold text-gray-700"
              >
                Account Role
              </label>

              <div className="relative">
                <ShieldCheck
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                  size={19}
                />

                <input
                  id="role"
                  type="text"
                  value="Vendor"
                  readOnly
                  className="w-full cursor-not-allowed rounded-xl border border-gray-200 bg-gray-50 py-3 pl-11 pr-4 text-gray-500 outline-none"
                />
              </div>

              <p className="mt-1 text-xs text-gray-400">
                Account role cannot be changed.
              </p>
            </div>

            <div className="border-t border-gray-100 pt-5">
              <button
                type="submit"
                disabled={saving}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-rose-500 px-6 py-3 font-semibold text-white transition hover:bg-rose-600 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
              >
                {saving ? (
                  <>
                    <Loader2 size={18} className="animate-spin" />
                    Saving...
                  </>
                ) : (
                  <>
                    <Save size={18} />
                    Save Changes
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
