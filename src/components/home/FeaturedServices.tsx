
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, MapPin, Loader2 } from "lucide-react";
import { motion } from "framer-motion";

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

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 40,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut" as const,
    },
  },
};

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
    <section className="bg-white px-4 py-14 sm:px-6 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="mb-8 flex flex-col justify-between gap-5 sm:mb-10 md:flex-row md:items-end lg:mb-12"
        >
          <div className="min-w-0">
            <p className="text-xs font-semibold uppercase tracking-widest text-rose-600 sm:text-sm">
              Discover Our Services
            </p>

            <h2 className="mt-3 text-2xl font-bold text-gray-900 sm:text-3xl lg:text-4xl">
              Featured Wedding Services
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-7 text-gray-600 sm:mt-4 sm:text-base">
              Explore trusted wedding professionals and find the
              perfect services for your special day.
            </p>
          </div>

          <Link
            href="/browse-services"
            className="inline-flex w-fit shrink-0 items-center gap-2 text-sm font-semibold text-rose-600 transition hover:text-rose-700 sm:text-base"
          >
            View All Services
            <ArrowRight size={18} />
          </Link>
        </motion.div>

        {loading ? (
          <div className="flex justify-center py-16 sm:py-20">
            <Loader2
              className="animate-spin text-rose-600"
              size={36}
            />
          </div>
        ) : error ? (
          <p className="py-12 text-center text-sm text-red-500">
            {error}
          </p>
        ) : services.length === 0 ? (
          <p className="py-12 text-center text-sm text-gray-500">
            No featured services available yet.
          </p>
        ) : (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 lg:gap-7"
          >
            {services.map((service) => (
              <motion.article
                key={service._id}
                variants={cardVariants}
                whileHover={{ y: -8 }}
                className="min-w-0 overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-shadow duration-300 hover:shadow-xl"
              >
                <div className="relative h-48 overflow-hidden bg-rose-50 sm:h-52 lg:h-56">
                  <motion.div
                    className="h-full w-full"
                    whileHover={{ scale: 1.08 }}
                    transition={{ duration: 0.5 }}
                  >
                    <Image
                      src={
                        service.images?.[0] ||
                        "https://placehold.co/600x400?text=Wedding+Service"
                      }
                      alt={service.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover"
                    />
                  </motion.div>
                </div>

                <div className="p-4 sm:p-5">
                  <span className="inline-block max-w-full truncate rounded-full bg-rose-50 px-3 py-1 text-xs font-semibold text-rose-600">
                    {service.category}
                  </span>

                  <h3 className="mt-3 break-words text-lg font-bold text-gray-900 sm:mt-4 sm:text-xl">
                    {service.title}
                  </h3>

                  <p className="mt-3 flex min-w-0 items-center gap-2 text-sm text-gray-500">
                    <MapPin
                      size={16}
                      className="shrink-0 text-rose-500"
                    />
                    <span className="truncate">
                      {service.location}
                    </span>
                  </p>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 pt-4 sm:mt-5">
                    <div className="min-w-0">
                      <p className="text-xs text-gray-500">
                        Starting from
                      </p>

                      <p className="text-base font-bold text-rose-600 sm:text-lg">
                        ৳{service.price.toLocaleString("en-BD")}
                      </p>
                    </div>

                    <Link
                      href={`/services/${service._id}`}
                      className="shrink-0 rounded-full bg-rose-600 px-3 py-2 text-xs font-semibold text-white transition hover:bg-rose-700 sm:px-4 sm:text-sm"
                    >
                      View Details
                    </Link>
                  </div>
                </div>
              </motion.article>
            ))}
          </motion.div>
        )}
      </div>
    </section>
  );
}
