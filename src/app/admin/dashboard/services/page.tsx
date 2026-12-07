
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

interface Service {
  _id: string;
  title: string;
  category: string;
  description: string;
  price: number;
  location: string;
  images?: string[];
  status: "pending" | "approved" | "rejected";
  createdAt: string;
  vendorId: string;
}

export default function AdminServicesPage() {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [processingId, setProcessingId] = useState("");

  const apiUrl = process.env.NEXT_PUBLIC_API_URL;

  // Load pending services
  useEffect(() => {
    let cancelled = false;

    const loadServices = async () => {
      try {
        if (!apiUrl) {
          throw new Error("Backend URL is missing. Check .env.local.");
        }

        const response = await fetch(
          `${apiUrl.replace(/\/$/, "")}/api/services/admin/pending`,
          {
            method: "GET",
            credentials: "include",
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Failed to load services.");
        }

        if (!cancelled) {
          setServices(data.services || []);
          setError("");
        }
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error
              ? err.message
              : "Something went wrong."
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    void loadServices();

    return () => {
      cancelled = true;
    };
  }, [apiUrl]);

  // Refresh services
  const handleRefresh = async () => {
    try {
      setLoading(true);
      setError("");
      setMessage("");

      if (!apiUrl) {
        throw new Error("Backend URL is missing.");
      }

      const response = await fetch(
        `${apiUrl.replace(/\/$/, "")}/api/services/admin/pending`,
        {
          method: "GET",
          credentials: "include",
        }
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

  // Approve or reject service
  const handleAction = async (
    serviceId: string,
    action: "approve" | "reject"
  ) => {
    const confirmed = window.confirm(
      `Are you sure you want to ${action} this service?`
    );

    if (!confirmed) return;

    try {
      setProcessingId(serviceId);
      setError("");
      setMessage("");

      if (!apiUrl) {
        throw new Error("Backend URL is missing.");
      }

      const response = await fetch(
        `${apiUrl.replace(/\/$/, "")}/api/services/admin/${serviceId}/${action}`,
        {
          method: "PATCH",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || `Failed to ${action} service.`);
      }

      setServices((previous) =>
        previous.filter((service) => service._id !== serviceId)
      );

      setMessage(
        action === "approve"
          ? "Service approved successfully!"
          : "Service rejected successfully!"
      );
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong."
      );
    } finally {
      setProcessingId("");
    }
  };

  return (
    <div className="min-h-screen bg-rose-50/40 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">

        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-rose-500">
              Admin Dashboard
            </p>

            <h1 className="text-3xl font-bold text-gray-800">
              Pending Services
            </h1>

            <p className="mt-2 text-gray-500">
              Review vendor services and approve or reject submissions.
            </p>
          </div>

          <button
            onClick={handleRefresh}
            disabled={loading}
            className="rounded-lg bg-rose-600 px-5 py-3 font-semibold text-white transition hover:bg-rose-700 disabled:opacity-50"
          >
            {loading ? "Refreshing..." : "Refresh Services"}
          </button>
        </div>

        {message && (
          <div className="mb-6 rounded-lg border border-green-200 bg-green-50 p-4 text-green-700">
            {message}
          </div>
        )}

        {error && (
          <div className="mb-6 rounded-lg border border-red-200 bg-red-50 p-4 text-red-700">
            {error}
          </div>
        )}

        {loading && (
          <div className="rounded-xl bg-white p-10 text-center shadow-sm">
            Loading pending services...
          </div>
        )}

        {!loading && !error && services.length === 0 && (
          <div className="rounded-xl bg-white px-6 py-16 text-center shadow-sm">
            <h2 className="text-xl font-semibold text-gray-800">
              No Pending Services
            </h2>
            <p className="mt-2 text-gray-500">
              There are currently no services waiting for approval.
            </p>
          </div>
        )}

        {!loading && services.length > 0 && (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
            {services.map((service) => (
              <div
                key={service._id}
                className="overflow-hidden rounded-xl border border-rose-100 bg-white shadow-sm"
              >
                <div className="relative h-52 w-full bg-gray-100">
                  {service.images?.length ? (
                    <Image
                      src={service.images[0]}
                      alt={service.title}
                      fill
                      unoptimized
                      className="object-cover"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-gray-400">
                      No Image Available
                    </div>
                  )}
                </div>

                <div className="p-5">
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <span className="rounded-full bg-rose-100 px-3 py-1 text-xs font-semibold text-rose-700">
                      {service.category}
                    </span>

                    <span className="rounded-full bg-yellow-100 px-3 py-1 text-xs font-semibold text-yellow-700">
                      Pending
                    </span>
                  </div>

                  <h2 className="mb-2 text-xl font-bold text-gray-800">
                    {service.title}
                  </h2>

                  <p className="mb-4 line-clamp-3 text-sm leading-6 text-gray-600">
                    {service.description}
                  </p>

                  <div className="space-y-2 border-t border-gray-100 pt-4 text-sm">
                    <p>
                      <strong>Price:</strong>{" "}
                      ৳{service.price.toLocaleString("en-BD")}
                    </p>

                    <p>
                      <strong>Location:</strong> {service.location}
                    </p>

                    <p className="break-all">
                      <strong>Vendor ID:</strong> {service.vendorId}
                    </p>

                    <p className="text-gray-500">
                      Submitted:{" "}
                      {new Date(service.createdAt).toLocaleDateString()}
                    </p>
                  </div>

                  <div className="mt-5 flex gap-3">
                    <button
                      onClick={() => handleAction(service._id, "approve")}
                      disabled={processingId === service._id}
                      className="flex-1 rounded-lg bg-green-600 px-3 py-3 text-sm font-semibold text-white hover:bg-green-700 disabled:opacity-50"
                    >
                      {processingId === service._id ? "Processing..." : "Approve"}
                    </button>

                    <button
                      onClick={() => handleAction(service._id, "reject")}
                      disabled={processingId === service._id}
                      className="flex-1 rounded-lg bg-red-600 px-3 py-3 text-sm font-semibold text-white hover:bg-red-700 disabled:opacity-50"
                    >
                      {processingId === service._id ? "Processing..." : "Reject"}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
