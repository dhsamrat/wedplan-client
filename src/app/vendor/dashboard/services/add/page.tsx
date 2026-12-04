
"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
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
} from "lucide-react";

export default function AddServicePage() {
  const router = useRouter();

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");

  const [imageFile, setImageFile] = useState<File | null>(null);
  const [preview, setPreview] = useState("");

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (!imageFile) {
      setPreview("");
      return;
    }

    const objectUrl = URL.createObjectURL(imageFile);
    setPreview(objectUrl);

    return () => URL.revokeObjectURL(objectUrl);
  }, [imageFile]);

  const handleImageChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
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
  };

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    setLoading(true);
    setMessage("");
    setError("");

    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL;

      if (!apiUrl) {
        throw new Error("Backend URL is missing from .env.local.");
      }

      if (!imageFile) {
        throw new Error("Please select a service image.");
      }

      const baseUrl = apiUrl.replace(/\/$/, "");

      // Step 1: Upload image to ImgBB through backend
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

      if (!uploadResponse.ok || !uploadResult.imageUrl) {
        throw new Error(
          uploadResult.message || "Image upload failed."
        );
      }

      // Step 2: Create service with uploaded image URL
      const serviceResponse = await fetch(
        `${baseUrl}/api/services`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include",
          body: JSON.stringify({
            title,
            category,
            description,
            price: Number(price),
            location,
            images: [uploadResult.imageUrl],
          }),
        }
      );

      const serviceResult = await serviceResponse.json();

      if (!serviceResponse.ok) {
        throw new Error(
          serviceResult.message || "Failed to create service."
        );
      }

      setMessage(
        "Service submitted successfully for admin review!"
      );

      setTimeout(() => {
        router.push("/vendor/dashboard/services");
        router.refresh();
      }, 1200);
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
                    <option value="Photography">Photography</option>
                    <option value="Videography">Videography</option>
                    <option value="Venue">Wedding Venue</option>
                    <option value="Catering">Catering</option>
                    <option value="Decoration">Decoration</option>
                    <option value="Makeup">Makeup Artist</option>
                    <option value="Wedding Planning">Wedding Planning</option>
                    <option value="Music">Music & Entertainment</option>
                    <option value="Other">Other</option>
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

          <section className="rounded-2xl border border-rose-100 bg-white p-6 shadow-sm">
            <h2 className="font-bold text-gray-900">
              Service Images *
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              Upload one JPG, PNG, or WEBP image. Maximum size 5 MB.
            </p>

            {preview ? (
              <div className="relative mt-5 max-w-sm overflow-hidden rounded-xl border border-rose-100">
                <Image
                  src={preview}
                  alt="Service image preview"
                  width={500}
                  height={350}
                  unoptimized
                  className="h-64 w-full object-cover"
                />

                <button
                  type="button"
                  onClick={() => setImageFile(null)}
                  disabled={loading}
                  className="absolute right-3 top-3 rounded-full bg-white p-2 text-gray-700 shadow hover:text-red-500 disabled:opacity-50"
                  aria-label="Remove image"
                >
                  <X size={18} />
                </button>
              </div>
            ) : (
              <label
                htmlFor="serviceImage"
                className="mt-4 flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-rose-200 bg-rose-50/40 p-8 text-center transition hover:bg-rose-50"
              >
                <ImagePlus size={35} className="mb-3 text-rose-400" />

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

          {message && (
            <p
              role="status"
              className="rounded-xl bg-green-50 p-4 text-sm text-green-700"
            >
              {message}
            </p>
          )}

          {error && (
            <p
              role="alert"
              className="rounded-xl bg-red-50 p-4 text-sm text-red-700"
            >
              {error}
            </p>
          )}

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
                <LoaderCircle size={18} className="animate-spin" />
              )}

              {loading ? "Uploading & Submitting..." : "Submit Service"}
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}
