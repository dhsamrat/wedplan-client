
"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import {
  User,
  Mail,
  ShieldCheck,
  ArrowLeft,
  Save,
  Loader2,
  AlertCircle,
  CheckCircle2,
} from "lucide-react";

import { useSession, authClient } from "@/lib/auth-client";

export default function CustomerProfilePage() {
  const { data: session, isPending } = useSession();

  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setSuccess("");
    setError("");

    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") || "").trim();

    if (name.length < 2) {
      setError("Name must contain at least 2 characters.");
      return;
    }

    if (name.length > 100) {
      setError("Name cannot exceed 100 characters.");
      return;
    }

    if (name === session?.user.name) {
      setError("No changes were made to your profile.");
      return;
    }

    try {
      setSaving(true);

      const { error: updateError } = await authClient.updateUser({
        name,
      });

      if (updateError) {
        throw new Error(
          updateError.message || "Failed to update profile."
        );
      }

      setSuccess("Your profile has been updated successfully!");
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
      <main className="flex min-h-screen items-center justify-center bg-[#fffaf9]">
        <Loader2 className="h-9 w-9 animate-spin text-[#a83d61]" />
      </main>
    );
  }

  if (!session) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#fffaf9] px-5">
        <div className="rounded-2xl bg-white p-8 text-center shadow-lg">
          <h2 className="text-2xl font-bold text-gray-800">
            Sign In Required
          </h2>

          <p className="mt-3 text-sm text-gray-500">
            Please sign in to access your profile settings.
          </p>

          <Link
            href="/sign-in"
            className="mt-6 inline-block rounded-xl bg-[#a83d61] px-6 py-3 font-semibold text-white"
          >
            Sign In
          </Link>
        </div>
      </main>
    );
  }

  if (session.user.role !== "customer") {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#fffaf9] px-5">
        <div className="rounded-2xl bg-white p-8 text-center shadow-lg">
          <AlertCircle className="mx-auto h-12 w-12 text-amber-500" />

          <h2 className="mt-4 text-xl font-bold text-gray-800">
            Access Denied
          </h2>

          <p className="mt-3 text-sm text-gray-500">
            Only customer accounts can access this page.
          </p>

          <Link
            href="/"
            className="mt-5 inline-block rounded-xl bg-[#a83d61] px-6 py-3 font-semibold text-white"
          >
            Back to Home
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#fffaf9] px-5 py-10">
      <div className="mx-auto max-w-4xl">
        {/* Back Button */}
        <Link
          href="/customer/dashboard"
          className="mb-7 inline-flex items-center gap-2 text-sm font-semibold text-[#a83d61] hover:underline"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Dashboard
        </Link>

        {/* Page Heading */}
        <div className="mb-8">
          <p className="text-sm font-semibold uppercase tracking-widest text-[#a83d61]">
            Customer Account
          </p>

          <h1 className="mt-2 text-3xl font-bold text-gray-900">
            Profile Settings
          </h1>

          <p className="mt-2 text-gray-500">
            Manage your personal account information.
          </p>
        </div>

        {/* Profile Card */}
        <div className="overflow-hidden rounded-2xl border border-pink-100 bg-white shadow-sm">
          {/* Profile Header */}
          <div className="bg-gradient-to-r from-[#7f1d3f] to-[#bd5978] px-6 py-8 text-white sm:px-8">
            <div className="flex items-center gap-5">
              <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-full border-4 border-white/30 bg-white/20">
                {session.user.image ? (
                  <div
                    role="img"
                    aria-label="Profile picture"
                    className="h-full w-full bg-cover bg-center"
                    style={{
                      backgroundImage: `url("${session.user.image.replace(/"/g, "%22")}")`,
                    }}
                  />
                ) : (
                  <User className="h-10 w-10" />
                )}
              </div>

              <div>
                <h2 className="text-2xl font-bold">
                  {session.user.name}
                </h2>

                <p className="mt-1 text-sm text-pink-100">
                  Customer Account
                </p>
              </div>
            </div>
          </div>

          {/* Profile Form */}
          <div className="p-6 sm:p-8">
            <h3 className="text-xl font-bold text-gray-900">
              Personal Information
            </h3>

            <p className="mt-1 text-sm text-gray-500">
              Update your account name below.
            </p>

            {/* Success Message */}
            {success && (
              <div className="mt-6 flex items-center gap-3 rounded-xl bg-green-50 p-4 text-sm text-green-700">
                <CheckCircle2 className="h-5 w-5 shrink-0" />
                {success}
              </div>
            )}

            {/* Error Message */}
            {error && (
              <div className="mt-6 flex items-center gap-3 rounded-xl bg-red-50 p-4 text-sm text-red-700">
                <AlertCircle className="h-5 w-5 shrink-0" />
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-7 space-y-6">
              {/* Name */}
              <div>
                <label
                  htmlFor="name"
                  className="mb-2 block text-sm font-semibold text-gray-700"
                >
                  Full Name
                </label>

                <div className="relative">
                  <User className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />

                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    minLength={2}
                    maxLength={100}
                    defaultValue={session.user.name}
                    placeholder="Enter your full name"
                    className="w-full rounded-xl border border-gray-200 py-3 pl-12 pr-4 text-gray-800 outline-none transition focus:border-[#a83d61] focus:ring-2 focus:ring-pink-100"
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-semibold text-gray-700"
                >
                  Email Address
                </label>

                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />

                  <input
                    id="email"
                    type="email"
                    value={session.user.email}
                    readOnly
                    className="w-full cursor-not-allowed rounded-xl border border-gray-200 bg-gray-50 py-3 pl-12 pr-4 text-gray-500 outline-none"
                  />
                </div>

                <p className="mt-2 text-xs text-gray-400">
                  Your registered email address cannot be changed here.
                </p>
              </div>

              {/* Role */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Account Role
                </label>

                <div className="flex items-center gap-3 rounded-xl border border-gray-200 bg-gray-50 px-4 py-3">
                  <ShieldCheck className="h-5 w-5 text-green-600" />

                  <span className="font-medium capitalize text-gray-700">
                    {session.user.role}
                  </span>

                  <span className="ml-auto text-xs text-gray-400">
                    Protected
                  </span>
                </div>
              </div>

              {/* Save Button */}
              <div className="border-t border-gray-100 pt-6">
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#a83d61] px-6 py-3.5 font-semibold text-white transition hover:bg-[#8d3151] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                >
                  {saving ? (
                    <>
                      <Loader2 className="h-5 w-5 animate-spin" />
                      Saving...
                    </>
                  ) : (
                    <>
                      <Save className="h-5 w-5" />
                      Save Changes
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </main>
  );
}
