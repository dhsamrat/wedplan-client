
"use client";

import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  BriefcaseBusiness,
  MapPin,
  DollarSign,
  FileText,
  Tag,
  LoaderCircle,
  ImagePlus,
  X,
  ShieldAlert,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useSession } from "@/lib/auth-client";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

const categories = [
  "Photography & Videography",
  "Wedding Venues",
  "Decoration & Florist",
  "Catering Services",
  "Makeup & Styling",
  "Wedding Fashion",
];

export default function AddServicePage() {
  const router = useRouter();
  const { data: session, isPending: sessionLoading } = useSession();

  const [accessLoading, setAccessLoading] = useState(true);
  const [isBlocked, setIsBlocked] = useState(false);
  const [accessError, setAccessError] = useState("");

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [location, setLocation] = useState("");

  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Check vendor access
  useEffect(() => {
    if (
      sessionLoading ||
      !session ||
      session.user.role !== "vendor"
    ) {
      return;
    }

    let cancelled = false;

    const checkVendorAccess = async () => {
      try {
        const response = await fetch(
          `${API_URL}/api/services/my-services`,
          {
            credentials: "include",
          }
        );

        const data = await response.json();

        if (cancelled) return;

        if (
          response.status === 403 &&
          /blocked/i.test(data.message || "")
        ) {
          setIsBlocked(true);
        } else if (!response.ok) {
          setAccessError(
            data.message || "Unable to verify your account."
          );
        }
      } catch {
        if (!cancelled) {
          setAccessError("Unable to connect to the server.");
        }
      } finally {
        if (!cancelled) {
          setAccessLoading(false);
        }
      }
    };

    checkVendorAccess();

    return () => {
      cancelled = true;
    };
  }, [session, sessionLoading]);

  // Clean up image preview URL
  useEffect(() => {
    return () => {
      if (imagePreview) {
        URL.revokeObjectURL(imagePreview);
      }
    };
  }, [imagePreview]);

  // Image selection
  const handleImageChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (!file) return;

    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
    ];

    if (!allowedTypes.includes(file.type)) {
      setError("Only JPG, PNG, and WEBP images are allowed.");
      e.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("Image size must be 5 MB or less.");
      e.target.value = "";
      return;
    }

    setError("");

    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
  };

  // Remove selected image
  const handleRemoveImage = () => {
    setImageFile(null);
    setImagePreview("");
    setError("");

    const input = document.getElementById(
      "serviceImage"
    ) as HTMLInputElement | null;

    if (input) {
      input.value = "";
    }
  };

  // Submit service
  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!session || session.user.role !== "vendor" || isBlocked) {
      setError("You are not authorized to create a service.");
      return;
    }

    if (!imageFile) {
      setError("Please select a service image.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const baseUrl = API_URL.replace(/\/$/, "");

      // Step 1: Upload image
      const formData = new FormData();
      formData.append("image", imageFile);

      const uploadResponse = await fetch(
        `${baseUrl}/api/uploads/image`,
        {
          method: "POST",
          credentials: "include",
          body: formData,
        }
      );

      const uploadResult = await uploadResponse.json();

      if (
        uploadResponse.status === 403 &&
        /blocked/i.test(uploadResult.message || "")
      ) {
        setIsBlocked(true);
        return;
      }

      if (!uploadResponse.ok || !uploadResult.imageUrl) {
        throw new Error(
          uploadResult.message || "Image upload failed."
        );
      }

      // Step 2: Create service
      const serviceResponse = await fetch(
        `${baseUrl}/api/services`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include",
          body: JSON.stringify({
            title: title.trim(),
            category,
            description: description.trim(),
            price: Number(price),
            location: location.trim(),
            images: [uploadResult.imageUrl],
          }),
        }
      );

      const serviceResult = await serviceResponse.json();

      if (
        serviceResponse.status === 403 &&
        /blocked/i.test(serviceResult.message || "")
      ) {
        setIsBlocked(true);
        return;
      }

      if (!serviceResponse.ok) {
        throw new Error(
          serviceResult.message || "Failed to create service."
        );
      }

      router.push("/vendor/dashboard/services");
      router.refresh();
    } catch (err) {
      console.error("Create service error:", err);

      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  // Session loading
  if (sessionLoading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <LoaderCircle className="h-8 w-8 animate-spin text-rose-500" />
      </div>
    );
  }

  // Role protection
  if (!session || session.user.role !== "vendor") {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-4 text-center">
        <ShieldAlert className="h-12 w-12 text-red-500" />

        <h1 className="text-2xl font-bold text-gray-900">
          Access Denied
        </h1>

        <p className="text-gray-500">
          Please sign in with a vendor account.
        </p>

        <Link
          href="/sign-in"
          className="rounded-xl bg-rose-500 px-6 py-3 font-semibold text-white"
        >
          Sign In
        </Link>
      </div>
    );
  }

  // Vendor access verification loading
  if (accessLoading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <LoaderCircle className="h-8 w-8 animate-spin text-rose-500" />
      </div>
    );
  }

  // Blocked account
  if (isBlocked) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center bg-gray-50 px-4 py-12">
        <div className="w-full max-w-lg rounded-3xl border border-red-100 bg-white p-8 text-center shadow-sm sm:p-10">
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-red-50">
            <ShieldAlert className="h-9 w-9 text-red-500" />
          </div>

          <h1 className="text-2xl font-bold text-gray-900">
            Account Blocked
          </h1>

          <p className="mt-4 leading-7 text-gray-600">
            Your account has been blocked by the administrator.
            You cannot create or manage wedding services.
            Please contact the administrator for assistance.
          </p>

          <Link
            href="/"
            className="mt-7 inline-flex items-center justify-center rounded-xl bg-rose-500 px-6 py-3 font-semibold text-white transition hover:bg-rose-600"
          >
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  // Access verification error
  if (accessError) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-4 text-center">
        <p className="text-red-600">{accessError}</p>

        <Link
          href="/"
          className="font-semibold text-rose-600 underline"
        >
          Back to Home
        </Link>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-rose-50/40">
      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
        <Link
          href="/vendor/dashboard/services"
          className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-rose-600"
        >
          <ArrowLeft size={17} />
          Back to My Services
        </Link>

        <div className="mb-8">
          <p className="text-sm font-semibold text-rose-500">
            Vendor Dashboard
          </p>

          <h1 className="mt-1 text-3xl font-bold text-gray-900">
            Add New Service
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Share your wedding service with customers on WedPlan.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-7">
          {/* Basic Information */}
          <section className="rounded-2xl border border-rose-100 bg-white p-6 shadow-sm sm:p-8">
            <div className="mb-6 flex items-center gap-3 border-b border-gray-100 pb-5">
              <div className="rounded-xl bg-rose-50 p-3 text-rose-500">
                <BriefcaseBusiness size={21} />
              </div>

              <div>
                <h2 className="font-bold text-gray-900">
                  Basic Information
                </h2>
                <p className="text-xs text-gray-500">
                  Enter the main details of your service.
                </p>
              </div>
            </div>

            <div className="space-y-5">
              <div>
                <label
                  htmlFor="title"
                  className="mb-2 block text-sm font-semibold text-gray-700"
                >
                  Service Title *
                </label>

                <input
                  id="title"
                  type="text"
                  required
                  minLength={3}
                  maxLength={100}
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Professional Wedding Photography"
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-rose-400"
                />
              </div>

              <div>
                <label
                  htmlFor="category"
                  className="mb-2 block text-sm font-semibold text-gray-700"
                >
                  Service Category *
                </label>

                <div className="relative">
                  <Tag
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                  />

                  <select
                    id="category"
                    required
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full appearance-none rounded-xl border border-gray-200 bg-white px-4 py-3 pl-11 text-sm outline-none focus:border-rose-400"
                  >
                    <option value="">Select a category</option>

                    {categories.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="description"
                  className="mb-2 block text-sm font-semibold text-gray-700"
                >
                  Service Description *
                </label>

                <div className="relative">
                  <FileText
                    size={18}
                    className="absolute left-4 top-4 text-gray-400"
                  />

                  <textarea
                    id="description"
                    required
                    minLength={20}
                    maxLength={2000}
                    rows={5}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Describe your service, experience and facilities..."
                    className="w-full resize-y rounded-xl border border-gray-200 px-4 py-3 pl-11 text-sm outline-none focus:border-rose-400"
                  />
                </div>

                <p className="mt-1 text-right text-xs text-gray-400">
                  {description.length}/2000 characters
                </p>
              </div>
            </div>
          </section>

          {/* Pricing and Location */}
          <section className="rounded-2xl border border-rose-100 bg-white p-6 shadow-sm sm:p-8">
            <h2 className="mb-2 font-bold text-gray-900">
              Pricing & Location
            </h2>

            <p className="mb-6 text-xs text-gray-500">
              Enter your starting price and service location.
            </p>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="price"
                  className="mb-2 block text-sm font-semibold text-gray-700"
                >
                  Starting Price (BDT) *
                </label>

                <div className="relative">
                  <DollarSign
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                  />

                  <input
                    id="price"
                    type="number"
                    required
                    min="1"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    placeholder="e.g. 15000"
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 pl-11 text-sm outline-none focus:border-rose-400"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="location"
                  className="mb-2 block text-sm font-semibold text-gray-700"
                >
                  Service Location *
                </label>

                <div className="relative">
                  <MapPin
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                  />

                  <input
                    id="location"
                    type="text"
                    required
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="e.g. Chattogram, Bangladesh"
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 pl-11 text-sm outline-none focus:border-rose-400"
                  />
                </div>
              </div>
            </div>
          </section>

          {/* Service Image */}
          <section className="rounded-2xl border border-rose-100 bg-white p-6 shadow-sm sm:p-8">
            <h2 className="font-bold text-gray-900">
              Service Image *
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              Upload one JPG, PNG, or WEBP image. Maximum size 5 MB.
            </p>

            {imagePreview ? (
              <div className="relative mt-5 max-w-sm overflow-hidden rounded-xl border border-rose-100">
                {/* Local image preview */}
                <img
                  src={imagePreview}
                  alt="Service image preview"
                  className="h-64 w-full object-cover"
                />

                <button
                  type="button"
                  onClick={handleRemoveImage}
                  disabled={loading}
                  aria-label="Remove image"
                  className="absolute right-3 top-3 rounded-full bg-white p-2 text-gray-700 shadow hover:text-red-500 disabled:opacity-50"
                >
                  <X size={18} />
                </button>
              </div>
            ) : (
              <label
                htmlFor="serviceImage"
                className="mt-4 flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-rose-200 bg-rose-50/40 p-8 text-center transition hover:bg-rose-50"
              >
                <ImagePlus
                  size={35}
                  className="mb-3 text-rose-400"
                />

                <span className="text-sm font-semibold text-gray-700">
                  Click to upload service image
                </span>

                <span className="mt-1 text-xs text-gray-400">
                  JPG, PNG or WEBP (Max 5 MB)
                </span>
              </label>
            )}

            <input
              id="serviceImage"
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={handleImageChange}
              disabled={loading}
              className="hidden"
            />
          </section>

          {error && (
            <p
              role="alert"
              className="rounded-xl bg-red-50 p-4 text-sm text-red-700"
            >
              {error}
            </p>
          )}

          {/* Form Actions */}
          <div className="flex flex-col-reverse justify-end gap-3 rounded-2xl border border-rose-100 bg-white p-6 sm:flex-row">
            <Link
              href="/vendor/dashboard/services"
              className="rounded-xl border border-gray-200 px-6 py-3 text-center text-sm font-semibold text-gray-600 hover:bg-gray-50"
            >
              Cancel
            </Link>

            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-rose-500 px-7 py-3 text-sm font-semibold text-white transition hover:bg-rose-600 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading && (
                <LoaderCircle
                  size={18}
                  className="animate-spin"
                />
              )}

              {loading
                ? "Uploading & Submitting..."
                : "Submit Service"}
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}
