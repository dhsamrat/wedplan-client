
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, MapPin, Loader2 } from "lucide-react";

interface Service {
  _id: string;
  title: string;
  category: string;
  price: number;
  location: string;
  images: string[];
}

interface ApiResponse {
  success: boolean;
  services: Service[];
}

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export default function FeaturedServices() {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchFeaturedServices = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `${API_URL}/api/services?limit=6`,
          { cache: "no-store" }
        );

        if (!response.ok) {
          throw new Error("Failed to load featured services.");
        }

        const data: ApiResponse = await response.json();

        if (!data.success || !Array.isArray(data.services)) {
          throw new Error("Invalid service response from server.");
        }

        setServices(data.services.slice(0, 6));
      } catch (err) {
        console.error("Featured services error:", err);
        setError("Unable to load services right now.");
      } finally {
        setLoading(false);
      }
    };

    fetchFeaturedServices();
  }, []);

  return (
    <section className="bg-white px-6 py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="font-semibold uppercase tracking-widest text-rose-600">
              Discover Our Services
            </p>
            <h2 className="mt-3 text-3xl font-bold text-gray-900 sm:text-4xl">
              Featured Wedding Services
            </h2>
            <p className="mt-4 max-w-xl text-gray-600">
              Explore trusted wedding professionals and find the
              perfect services for your special day.
            </p>
          </div>

          <Link
            href="/browse-services"
            className="inline-flex items-center gap-2 font-semibold text-rose-600 transition hover:text-rose-700"
          >
            View All Services <ArrowRight size={18} />
          </Link>
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <Loader2 className="animate-spin text-rose-600" size={36} />
          </div>
        ) : error ? (
          <p className="py-12 text-center text-red-500">{error}</p>
        ) : services.length === 0 ? (
          <p className="py-12 text-center text-gray-500">
            No featured services available yet.
          </p>
        ) : (
          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <article
                key={service._id}
                className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="h-56 overflow-hidden bg-rose-50">
                  <img
                    src={
                      service.images?.[0] ||
                      "https://placehold.co/600x400?text=Wedding+Service"
                    }
                    alt={service.title}
                    className="h-full w-full object-cover transition duration-500 hover:scale-105"
                  />
                </div>

                <div className="p-5">
                  <span className="rounded-full bg-rose-50 px-3 py-1 text-xs font-semibold text-rose-600">
                    {service.category}
                  </span>

                  <h3 className="mt-4 text-xl font-bold text-gray-900">
                    {service.title}
                  </h3>

                  <p className="mt-3 flex items-center gap-2 text-sm text-gray-500">
                    <MapPin size={16} className="text-rose-500" />
                    {service.location}
                  </p>

                  <div className="mt-5 flex items-center justify-between border-t border-gray-100 pt-4">
                    <div>
                      <p className="text-xs text-gray-500">Starting from</p>
                      <p className="text-lg font-bold text-rose-600">
                        ৳{service.price.toLocaleString("en-BD")}
                      </p>
                    </div>

                    <Link
                      href={`/services/${service._id}`}
                      className="rounded-full bg-rose-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-rose-700"
                    >
                      View Details
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
