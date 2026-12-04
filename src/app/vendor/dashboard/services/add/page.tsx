
"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowLeft,
  BriefcaseBusiness,
  ImagePlus,
  MapPin,
  DollarSign,
  FileText,
  Tag,
} from "lucide-react";

export default function AddServicePage() {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setMessage(
      "Your form is ready. Backend and image upload integration will be connected in the next step."
    );
  };

  return (
    <main className="min-h-screen bg-rose-50/40">
      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
        <Link
          href="/vendor/dashboard/services"
          className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-gray-500 transition hover:text-rose-600"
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
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-rose-400 focus:ring-2 focus:ring-rose-100"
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
                    className="w-full appearance-none rounded-xl border border-gray-200 bg-white px-4 py-3 pl-11 text-sm outline-none transition focus:border-rose-400"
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
                    placeholder="Describe your service, experience, facilities and what customers can expect..."
                    className="w-full resize-y rounded-xl border border-gray-200 px-4 py-3 pl-11 text-sm outline-none transition focus:border-rose-400"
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
            <div className="mb-6 border-b border-gray-100 pb-5">
              <h2 className="font-bold text-gray-900">
                Pricing & Location
              </h2>
              <p className="mt-1 text-xs text-gray-500">
                Help customers understand your service and where you operate.
              </p>
            </div>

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
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 pl-11 text-sm outline-none transition focus:border-rose-400"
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
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 pl-11 text-sm outline-none transition focus:border-rose-400"
                  />
                </div>
              </div>
            </div>
          </section>

          {/* Image Upload Placeholder */}
          <section className="rounded-2xl border border-rose-100 bg-white p-6 shadow-sm sm:p-8">
            <div className="mb-5">
              <h2 className="font-bold text-gray-900">Service Images</h2>
              <p className="mt-1 text-xs text-gray-500">
                Add attractive photos to showcase your service.
              </p>
            </div>

            <div className="rounded-2xl border-2 border-dashed border-rose-200 bg-rose-50/40 px-5 py-10 text-center">
              <ImagePlus
                size={35}
                className="mx-auto text-rose-400"
              />
              <p className="mt-3 text-sm font-semibold text-gray-700">
                Image upload will be available soon
              </p>
              <p className="mt-1 text-xs text-gray-500">
                We will connect ImgBB image hosting in the next step.
              </p>
            </div>
          </section>

          {/* Submit */}
          <div className="rounded-2xl border border-rose-100 bg-white p-6 shadow-sm">
            {message && (
              <p
                role="status"
                className="mb-4 rounded-xl bg-amber-50 p-4 text-sm text-amber-800"
              >
                {message}
              </p>
            )}

            <div className="flex flex-col-reverse justify-end gap-3 sm:flex-row">
              <Link
                href="/vendor/dashboard/services"
                className="rounded-xl border border-gray-200 px-6 py-3 text-center text-sm font-semibold text-gray-600 transition hover:bg-gray-50"
              >
                Cancel
              </Link>

              <button
                type="submit"
                className="rounded-xl bg-rose-500 px-7 py-3 text-sm font-semibold text-white transition hover:bg-rose-600"
              >
                Continue
              </button>
            </div>
          </div>
        </form>
      </div>
    </main>
  );
}
