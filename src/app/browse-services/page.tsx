
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Search,
  MapPin,
  SlidersHorizontal,
  Heart,
  ArrowRight,
  Loader2,
  RefreshCw,
  PackageSearch,
} from "lucide-react";

interface Service {
  _id: string;
  vendorId: string;
  title: string;
  category: string;
  description: string;
  price: number;
  location: string;
  images: string[];
  status: "pending" | "approved" | "rejected";
  isActive: boolean;
  createdAt: string;
}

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

export default function BrowseServicesPage() {
  const [services, setServices] = useState<Service[]>([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [location, setLocation] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    const fetchServices = async () => {
      try {
        setError("");

        const params = new URLSearchParams();

        if (search.trim()) params.set("search", search.trim());
        if (category) params.set("category", category);
        if (location.trim()) params.set("location", location.trim());

        const response = await fetch(
          `${API_URL}/api/services?${params.toString()}`,
          {
            method: "GET",
            signal: controller.signal,
          }
        );

        const data = await response.json();

        if (!response.ok || !data.success) {
          throw new Error(data.message || "Failed to load services.");
        }

        setServices(data.services || []);
      } catch (err) {
        if (err instanceof Error && err.name === "AbortError") {
          return;
        }

        setError(
          err instanceof Error
            ? err.message
            : "Something went wrong."
        );
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    const timeout = setTimeout(fetchServices, 300);

    return () => {
      clearTimeout(timeout);
      controller.abort();
    };
  }, [search, category, location]);

  const resetFilters = () => {
    setSearch("");
    setCategory("");
    setLocation("");
  };

  return (
    <main className="min-h-screen bg-[#fffaf9]">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#7f1d3f] via-[#9f3157] to-[#c15b78] px-5 py-20 text-white">
        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
        <div className="absolute -bottom-28 -left-16 h-72 w-72 rounded-full bg-pink-300/20 blur-3xl" />

        <div className="relative mx-auto max-w-7xl text-center">
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-pink-200"
          >
            Make Your Dream Wedding Come True
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl font-bold leading-tight md:text-6xl"
          >
            Explore Wedding Services
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mx-auto mt-6 max-w-2xl text-base leading-7 text-pink-100 md:text-lg"
          >
            Discover trusted wedding professionals and find
            everything you need to create your perfect day.
          </motion.p>
        </div>
      </section>

      {/* Search and Filter */}
      <section className="relative z-10 mx-auto -mt-8 max-w-7xl px-5">
        <div className="rounded-2xl border border-pink-100 bg-white p-5 shadow-xl shadow-pink-100/40 md:p-7">
          <div className="mb-5 flex items-center gap-2">
            <SlidersHorizontal className="h-5 w-5 text-[#a83d61]" />
            <h2 className="text-lg font-bold text-gray-800">
              Find Your Perfect Service
            </h2>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {/* Search */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Search Service
              </label>

              <div className="flex items-center rounded-xl border border-gray-200 px-3 transition focus-within:border-pink-400">
                <Search className="h-5 w-5 shrink-0 text-gray-400" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search by service name..."
                  className="w-full bg-transparent px-3 py-3 text-sm text-gray-800 outline-none"
                />
              </div>
            </div>

            {/* Category */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Select Category
              </label>

              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full rounded-xl border border-gray-200 bg-white px-3 py-3 text-sm text-gray-700 outline-none transition focus:border-pink-400"
              >
                <option value="">All Categories</option>

                {categories.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            {/* Location */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Location
              </label>

              <div className="flex items-center rounded-xl border border-gray-200 px-3 transition focus-within:border-pink-400">
                <MapPin className="h-5 w-5 shrink-0 text-gray-400" />
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Enter city or location..."
                  className="w-full bg-transparent px-3 py-3 text-sm text-gray-800 outline-none"
                />
              </div>
            </div>
          </div>

          <div className="mt-5 flex justify-end">
            <button
              type="button"
              onClick={resetFilters}
              className="rounded-lg px-4 py-2 text-sm font-semibold text-[#a83d61] transition hover:bg-pink-50"
            >
              Clear Filters
            </button>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="mx-auto max-w-7xl px-5 py-16">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-[#b64c70]">
              Discover & Celebrate
            </p>

            <h2 className="text-2xl font-bold text-gray-900 md:text-3xl">
              Available Wedding Services
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              Find the perfect professionals for your special day.
            </p>
          </div>

          {!loading && !error && (
            <p className="rounded-full bg-pink-50 px-4 py-2 text-sm font-semibold text-[#a83d61]">
              {services.length} Services Found
            </p>
          )}
        </div>

        {/* Loading */}
        {loading && (
          <div className="flex min-h-64 flex-col items-center justify-center gap-4">
            <Loader2 className="h-10 w-10 animate-spin text-[#b64c70]" />
            <p className="text-sm font-medium text-gray-500">
              Finding beautiful wedding services...
            </p>
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="rounded-2xl border border-red-100 bg-red-50 p-10 text-center">
            <p className="font-semibold text-red-600">{error}</p>

            <button
              onClick={() => {
                setError("");
                setLoading(true);
                setSearch((current) => current);
              }}
              className="mt-4 inline-flex items-center gap-2 rounded-lg bg-red-600 px-5 py-2.5 text-sm font-semibold text-white"
            >
              <RefreshCw className="h-4 w-4" />
              Try Again
            </button>
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && services.length === 0 && (
          <div className="rounded-2xl border border-dashed border-pink-200 bg-white px-5 py-16 text-center">
            <PackageSearch className="mx-auto h-14 w-14 text-pink-300" />

            <h3 className="mt-5 text-xl font-bold text-gray-800">
              No Services Found
            </h3>

            <p className="mt-2 text-sm text-gray-500">
              Try changing your search or filters to find services.
            </p>

            <button
              onClick={resetFilters}
              className="mt-6 rounded-xl bg-[#a83d61] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#842d4d]"
            >
              Clear Filters
            </button>
          </div>
        )}

        {/* Service Cards */}
        {!loading && !error && services.length > 0 && (
          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => (
              <motion.article
                key={service._id}
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="group overflow-hidden rounded-2xl border border-pink-100 bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-pink-100/60"
              >
                {/* Image */}
                <div className="relative h-56 overflow-hidden bg-gradient-to-br from-pink-100 to-rose-200">
                  {service.images?.[0] ? (
                    <div
                      role="img"
                      aria-label={service.title}
                      className="h-full w-full bg-cover bg-center transition duration-500 group-hover:scale-110"
                      style={{
                        backgroundImage: `url("${service.images[0].replace(/"/g, "%22")}")`,
                      }}
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center">
                      <Heart className="h-16 w-16 text-pink-300" />
                    </div>
                  )}

                  <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1.5 text-xs font-bold text-[#a83d61] shadow-sm">
                    {service.category}
                  </span>
                </div>

                {/* Card Content */}
                <div className="p-5">
                  <h3 className="line-clamp-1 text-xl font-bold text-gray-900 transition group-hover:text-[#a83d61]">
                    {service.title}
                  </h3>

                  <p className="mt-2 line-clamp-2 min-h-10 text-sm leading-6 text-gray-500">
                    {service.description}
                  </p>

                  <div className="mt-4 flex items-center gap-2 text-sm text-gray-500">
                    <MapPin className="h-4 w-4 shrink-0 text-[#b64c70]" />
                    <span className="line-clamp-1">
                      {service.location}
                    </span>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-gray-100 pt-4">
                    <div>
                      <p className="text-xs text-gray-400">
                        Starting Price
                      </p>

                      <p className="mt-1 text-xl font-bold text-[#a83d61]">
                        ৳{Number(service.price).toLocaleString("en-BD")}
                      </p>
                    </div>

                    <Link
                      href={`/services/${service._id}`}
                      className="inline-flex items-center gap-2 rounded-xl bg-[#a83d61] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#842d4d]"
                    >
                      Details
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
