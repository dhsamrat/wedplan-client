
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

interface Service {
  _id: string;
  title: string;
  category: string;
  description: string;
  price: number;
  location: string;
  status: "pending" | "approved" | "rejected";
  createdAt: string;
}

export default function MyServicesPage() {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/api/services/my-services`,
          { credentials: "include" }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Failed to load services.");
        }

        setServices(data.services || []);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Something went wrong."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchServices();
  }, []);

  const statusStyle = (status: Service["status"]) => {
    if (status === "approved") {
      return "bg-green-100 text-green-700";
    }
    if (status === "rejected") {
      return "bg-red-100 text-red-700";
    }
    return "bg-yellow-100 text-yellow-700";
  };

  return (
    <main className="min-h-screen bg-rose-50/40 p-6">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              My Services
            </h1>
            <p className="mt-2 text-gray-600">
              Manage and monitor your wedding services.
            </p>
          </div>

          <Link
            href="/vendor/dashboard/services/add"
            className="rounded-lg bg-rose-600 px-5 py-3 text-center font-medium text-white hover:bg-rose-700"
          >
            + Add New Service
          </Link>
        </div>

        <div className="mb-6 rounded-xl border bg-white p-5">
          <p className="text-sm text-gray-500">Total Services</p>
          <p className="mt-1 text-3xl font-bold text-gray-900">
            {services.length}
          </p>
        </div>

        {loading ? (
          <div className="rounded-xl bg-white p-10 text-center text-gray-600">
            Loading your services...
          </div>
        ) : error ? (
          <div className="rounded-xl border border-red-200 bg-white p-6 text-red-600">
            {error}
          </div>
        ) : services.length === 0 ? (
          <div className="rounded-xl bg-white p-10 text-center">
            <h2 className="text-xl font-semibold text-gray-800">
              No services found
            </h2>
            <p className="mt-2 text-gray-500">
              You have not submitted any services yet.
            </p>
          </div>
        ) : (
          <div className="grid gap-5 md:grid-cols-2">
            {services.map((service) => (
              <div
                key={service._id}
                className="rounded-xl border border-rose-100 bg-white p-6 shadow-sm"
              >
                <div className="mb-4 flex items-start justify-between gap-3">
                  <div>
                    <h2 className="text-xl font-semibold text-gray-900">
                      {service.title}
                    </h2>
                    <p className="mt-1 text-sm text-gray-500">
                      {service.category}
                    </p>
                  </div>

                  <span
                    className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold capitalize ${statusStyle(
                      service.status
                    )}`}
                  >
                    {service.status}
                  </span>
                </div>

                <p className="mb-4 line-clamp-3 text-sm text-gray-600">
                  {service.description}
                </p>

                <div className="space-y-2 border-t pt-4 text-sm text-gray-600">
                  <p>
                    <strong>Price:</strong>{" "}
                    ৳{service.price.toLocaleString("en-BD")}
                  </p>
                  <p>
                    <strong>Location:</strong> {service.location}
                  </p>
                  <p>
                    <strong>Submitted:</strong>{" "}
                    {new Date(service.createdAt).toLocaleDateString()}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
