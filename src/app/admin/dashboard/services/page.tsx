
"use client";

import { useCallback, useEffect, useState } from "react";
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
  isActive: boolean;
  createdAt: string;
  vendorId: string;
}

type StatusFilter = "all" | "pending" | "approved" | "rejected";

export default function AdminServicesPage() {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [processingId, setProcessingId] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [search, setSearch] = useState("");

  const apiUrl = process.env.NEXT_PUBLIC_API_URL;

  const loadServices = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      if (!apiUrl) {
        throw new Error("Backend URL is missing. Check .env.local.");
      }

      const params = new URLSearchParams();

      if (statusFilter !== "all") {
        params.set("status", statusFilter);
      }

      if (search.trim()) {
        params.set("search", search.trim());
      }

      const response = await fetch(
        `${apiUrl.replace(/\/$/, "")}/api/services/admin/all?${params.toString()}`,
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
  }, [apiUrl, statusFilter, search]);

  useEffect(() => {
    void loadServices();
  }, [loadServices]);

  const handleAction = async (
    serviceId: string,
    action: "approve" | "reject" | "delete"
  ) => {
    const actionText =
      action === "delete"
        ? "delete"
        : action === "approve"
          ? "approve"
          : "reject";

    const confirmed = window.confirm(
      `Are you sure you want to ${actionText} this service?`
    );

    if (!confirmed) return;

    try {
      setProcessingId(serviceId);
      setError("");
      setMessage("");

      if (!apiUrl) {
        throw new Error("Backend URL is missing.");
      }

      const isDelete = action === "delete";

      const response = await fetch(
        `${apiUrl.replace(/\/$/, "")}/api/services/admin/${serviceId}${
          isDelete ? "" : `/${action}`
        }`,
        {
          method: isDelete ? "DELETE" : "PATCH",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || `Failed to ${actionText} service.`);
      }

      setMessage(
        action === "delete"
          ? "Service deleted successfully!"
          : action === "approve"
            ? "Service approved successfully!"
            : "Service rejected successfully!"
      );

      await loadServices();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong."
      );
    } finally {
      setProcessingId("");
    }
  };

  const counts = {
    all: services.length,
    pending: services.filter((service) => service.status === "pending").length,
    approved: services.filter((service) => service.status === "approved").length,
    rejected: services.filter((service) => service.status === "rejected").length,
  };

  const filterOptions: { label: string; value: StatusFilter }[] = [
    { label: "All Services", value: "all" },
    { label: "Pending", value: "pending" },
    { label: "Approved", value: "approved" },
    { label: "Rejected", value: "rejected" },
  ];

  const statusStyles = {
    pending: "bg-yellow-100 text-yellow-700",
    approved: "bg-green-100 text-green-700",
    rejected: "bg-red-100 text-red-700",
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
              Manage Services
            </h1>

            <p className="mt-2 text-gray-500">
              Review, approve, reject and manage vendor services.
            </p>
          </div>

          <button
            onClick={() => void loadServices()}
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

        <div className="mb-6 grid grid-cols-2 gap-4 md:grid-cols-4">
          {filterOptions.map((option) => (
            <button
              key={option.value}
              onClick={() => setStatusFilter(option.value)}
              className={`rounded-xl border p-4 text-left transition ${
                statusFilter === option.value
                  ? "border-rose-500 bg-rose-100"
                  : "border-rose-100 bg-white hover:border-rose-300"
              }`}
            >
              <p className="text-sm font-medium text-gray-600">
                {option.label}
              </p>
              <p className="mt-2 text-2xl font-bold text-gray-800">
                {counts[option.value]}
              </p>
            </button>
          ))}
        </div>

        <div className="mb-6 rounded-xl border border-rose-100 bg-white p-4">
          <label
            htmlFor="service-search"
            className="mb-2 block text-sm font-semibold text-gray-700"
          >
            Search Services
          </label>

          <input
            id="service-search"
            type="text"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search by service title..."
            className="w-full rounded-lg border border-gray-200 px-4 py-3 outline-none transition focus:border-rose-500 focus:ring-2 focus:ring-rose-100"
          />
        </div>

        {!loading && !error && services.length === 0 && (
          <div className="rounded-xl bg-white px-6 py-16 text-center shadow-sm">
            <h2 className="text-xl font-semibold text-gray-800">
              No Services Found
            </h2>
            <p className="mt-2 text-gray-500">
              No services match your current filter or search.
            </p>
          </div>
        )}

        {loading && (
          <div className="rounded-xl bg-white p-10 text-center shadow-sm">
            Loading services...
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
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full bg-rose-100 px-3 py-1 text-xs font-semibold text-rose-700">
                      {service.category}
                    </span>

                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${
                        statusStyles[service.status]
                      }`}
                    >
                      {service.status}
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

                  <div className="mt-5 grid grid-cols-2 gap-3">
                    {service.status === "pending" && (
                      <>
                        <button
                          onClick={() =>
                            void handleAction(service._id, "approve")
                          }
                          disabled={processingId === service._id}
                          className="rounded-lg bg-green-600 px-3 py-3 text-sm font-semibold text-white hover:bg-green-700 disabled:opacity-50"
                        >
                          Approve
                        </button>

                        <button
                          onClick={() =>
                            void handleAction(service._id, "reject")
                          }
                          disabled={processingId === service._id}
                          className="rounded-lg bg-orange-600 px-3 py-3 text-sm font-semibold text-white hover:bg-orange-700 disabled:opacity-50"
                        >
                          Reject
                        </button>
                      </>
                    )}

                    <button
                      onClick={() =>
                        void handleAction(service._id, "delete")
                      }
                      disabled={processingId === service._id}
                      className="col-span-2 rounded-lg border border-red-200 bg-red-50 px-3 py-3 text-sm font-semibold text-red-700 hover:bg-red-100 disabled:opacity-50"
                    >
                      {processingId === service._id
                        ? "Processing..."
                        : "Delete Service"}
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
