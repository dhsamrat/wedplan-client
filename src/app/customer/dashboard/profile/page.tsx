
"use client";

import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  User,
  Mail,
  ShieldCheck,
  ArrowLeft,
  Save,
  Loader2,
  AlertCircle,
  CheckCircle2,
  Camera,
  X,
} from "lucide-react";

import { useSession, authClient } from "@/lib/auth-client";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

function CustomerProfileForm({
  initialName,
  initialImage,
  email,
}: {
  initialName: string;
  initialImage: string;
  email: string;
}) {
  const [name, setName] = useState(initialName);
  const [image, setImage] = useState(initialImage);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [preview, setPreview] = useState(initialImage);
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (!selectedFile) {
      setPreview(image);
      return;
    }

    const objectUrl = URL.createObjectURL(selectedFile);
    setPreview(objectUrl);

    return () => URL.revokeObjectURL(objectUrl);
  }, [selectedFile, image]);

  const handleImageChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

    setSuccess("");
    setError("");

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("Please select a valid image file.");
      event.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("Image size cannot exceed 5MB.");
      event.target.value = "";
      return;
    }

    setSelectedFile(file);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setSuccess("");
    setError("");

    const trimmedName = name.trim();

    if (trimmedName.length < 2) {
      setError("Name must contain at least 2 characters.");
      return;
    }

    if (trimmedName.length > 100) {
      setError("Name cannot exceed 100 characters.");
      return;
    }

    if (trimmedName === initialName && !selectedFile) {
      setError("No changes were made to your profile.");
      return;
    }

    try {
      setSaving(true);

      let updatedImage = image;

      if (selectedFile) {
        const formData = new FormData();
        formData.append("image", selectedFile);

        const uploadResponse = await fetch(`${API_URL}/api/uploads/image`, {
          method: "POST",
          body: formData,
          credentials: "include",
        });

        const uploadResult = await uploadResponse.json();

        if (!uploadResponse.ok || !uploadResult.success || !uploadResult.imageUrl) {
          throw new Error(
            uploadResult.message || "Failed to upload profile image."
          );
        }

        updatedImage = uploadResult.imageUrl;
      }

      const { error: updateError } = await authClient.updateUser({
        name: trimmedName,
        image: updatedImage,
      });

      if (updateError) {
        throw new Error(
          updateError.message || "Failed to update profile."
        );
      }

      setName(trimmedName);
      setImage(updatedImage);
      setSelectedFile(null);
      setSuccess("Your profile has been updated successfully!");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong."
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="p-6 sm:p-8">
      <h3 className="text-xl font-bold text-gray-900">
        Personal Information
      </h3>

      <p className="mt-1 text-sm text-gray-500">
        Update your profile picture and account name.
      </p>

      {success && (
        <div className="mt-6 flex items-center gap-3 rounded-xl bg-green-50 p-4 text-sm text-green-700">
          <CheckCircle2 className="h-5 w-5 shrink-0" />
          {success}
        </div>
      )}

      {error && (
        <div className="mt-6 flex items-center gap-3 rounded-xl bg-red-50 p-4 text-sm text-red-700">
          <AlertCircle className="h-5 w-5 shrink-0" />
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="mt-7 space-y-6">
        {/* Profile Image */}
        <div>
          <label className="mb-3 block text-sm font-semibold text-gray-700">
            Profile Picture
          </label>

          <div className="flex flex-wrap items-center gap-5">
            <div className="relative flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-full border-4 border-pink-100 bg-pink-50">
              {preview ? (
                <Image
                  src={preview}
                  alt="Profile preview"
                  fill
                  unoptimized
                  className="object-cover"
                  sizes="96px"
                />
              ) : (
                <User className="h-11 w-11 text-[#a83d61]" />
              )}
            </div>

            <div>
              <label
                htmlFor="profileImage"
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-pink-200 px-4 py-2.5 text-sm font-semibold text-[#a83d61] transition hover:bg-pink-50"
              >
                <Camera className="h-4 w-4" />
                Choose Image
              </label>

              <input
                id="profileImage"
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={handleImageChange}
                className="hidden"
              />

              <p className="mt-2 text-xs text-gray-400">
                JPG, PNG or WEBP. Maximum 5MB.
              </p>

              {selectedFile && (
                <button
                  type="button"
                  onClick={() => {
                    setSelectedFile(null);
                    const input = document.getElementById(
                      "profileImage"
                    ) as HTMLInputElement | null;
                    if (input) input.value = "";
                  }}
                  className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-red-600 hover:underline"
                >
                  <X className="h-3.5 w-3.5" />
                  Remove selected image
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Full Name */}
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
              value={name}
              onChange={(event) => setName(event.target.value)}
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
              value={email}
              readOnly
              className="w-full cursor-not-allowed rounded-xl border border-gray-200 bg-gray-50 py-3 pl-12 pr-4 text-gray-500 outline-none"
            />
          </div>

          <p className="mt-2 text-xs text-gray-400">
            Your registered email address cannot be changed here.
          </p>
        </div>

        {/* Account Role */}
        <div>
          <label className="mb-2 block text-sm font-semibold text-gray-700">
            Account Role
          </label>

          <div className="flex items-center gap-3 rounded-xl border border-gray-200 bg-gray-50 px-4 py-3">
            <ShieldCheck className="h-5 w-5 text-green-600" />

            <span className="font-medium capitalize text-gray-700">
              Customer
            </span>

            <span className="ml-auto text-xs text-gray-400">
              Protected
            </span>
          </div>
        </div>

        {/* Save */}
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
  );
}

export default function CustomerProfilePage() {
  const { data: session, isPending } = useSession();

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
        <Link
          href="/customer/dashboard"
          className="mb-7 inline-flex items-center gap-2 text-sm font-semibold text-[#a83d61] hover:underline"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Dashboard
        </Link>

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

        <div className="overflow-hidden rounded-2xl border border-pink-100 bg-white shadow-sm">
          <div className="bg-gradient-to-r from-[#7f1d3f] to-[#bd5978] px-6 py-8 text-white sm:px-8">
            <div className="flex items-center gap-5">
              <div className="relative flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-full border-4 border-white/30 bg-white/20">
                {session.user.image ? (
                  <Image
                    src={session.user.image}
                    alt="Profile picture"
                    fill
                    unoptimized
                    className="object-cover"
                    sizes="80px"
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

          <CustomerProfileForm
            initialName={session.user.name}
            initialImage={session.user.image || ""}
            email={session.user.email}
          />
        </div>
      </div>
    </main>
  );
}
