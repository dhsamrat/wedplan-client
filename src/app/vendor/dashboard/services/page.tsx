
"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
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
}

interface EditForm {
  title: string;
  category: string;
  description: string;
  price: string;
  location: string;
}

export default function MyServicesPage() {
  const apiUrl = process.env.NEXT_PUBLIC_API_URL;

  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const [form, setForm] = useState<EditForm>({
    title: "",
    category: "",
    description: "",
    price: "",
    location: "",
  });

  const fetchServices = useCallback(async () => {
    try {
      if (!apiUrl) {
        throw new Error("Backend URL is missing.");
      }

      const response = await fetch(
        `${apiUrl.replace(/\/$/, "")}/api/services/my-services`,
        { credentials: "include" }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to load services.");
      }

      setServices(data.services || []);
      setError("");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  }, [apiUrl]);

  useEffect(() => {
    let cancelled = false;

    const loadServices = async () => {
      await fetchServices();
      if (cancelled) return;
    };

    void loadServices();

    return () => {
      cancelled = true;
    };
  }, [fetchServices]);

  const startEditing = (service: Service) => {
    setEditingId(service._id);
    setForm({
      title: service.title,
      category: service.category,
      description: service.description,
      price: String(service.price),
      location: service.location,
    });
    setMessage("");
  };

  const handleUpdate = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!apiUrl || !editingId) return;

    setSaving(true);
    setMessage("");

    try {
      const response = await fetch(
        `${apiUrl.replace(/\/$/, "")}/api/services/${editingId}`,
        {
          method: "PATCH",
          credentials: "include",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            title: form.title.trim(),
            category: form.category,
            description: form.description.trim(),
            price: Number(form.price),
            location: form.location.trim(),
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to update service.");
      }

      setMessage(
        "Service updated successfully. It may need admin approval again."
      );
      setEditingId(null);
      await fetchServices();
    } catch (err) {
      setMessage(
        err instanceof Error ? err.message : "Failed to update service."
      );
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!apiUrl) return;

    setDeletingId(id);
    setMessage("");

    try {
      const response = await fetch(
        `${apiUrl.replace(/\/$/, "")}/api/services/${id}`,
        {
          method: "DELETE",
          credentials: "include",
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to delete service.");
      }

      setServices((previous) =>
        previous.filter((service) => service._id !== id)
      );
      setDeletingId(null);
      setMessage("Service deleted successfully.");
    } catch (err) {
      setDeletingId(null);
      setMessage(
        err instanceof Error ? err.message : "Failed to delete service."
      );
    }
  };

  const handleAvailability = async (service: Service) => {
    if (!apiUrl) return;

    setMessage("");

    try {
      const response = await fetch(
        `${apiUrl.replace(/\/$/, "")}/api/services/${service._id}/availability`,
        {
          method: "PATCH",
          credentials: "include",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ isActive: !service.isActive }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to update availability.");
      }

      setServices((previous) =>
        previous.map((item) =>
          item._id === service._id
            ? { ...item, isActive: !service.isActive }
            : item
        )
      );

      setMessage(
        `Service ${service.isActive ? "deactivated" : "activated"} successfully.`
      );
    } catch (err) {
      setMessage(
        err instanceof Error
          ? err.message
          : "Failed to update availability."
      );
    }
  };

  const statusStyle = (status: Service["status"]) => {
    if (status === "approved") return "bg-green-100 text-green-700";
    if (status === "rejected") return "bg-red-100 text-red-700";
    return "bg-yellow-100 text-yellow-700";
  };

  return (
    <main className="min-h-screen bg-rose-50/40 p-6">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">My Services</h1>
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

        {message && (
          <div className="mb-5 rounded-lg border border-rose-200 bg-white p-4 text-sm text-gray-700">
            {message}
          </div>
        )}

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
                className="overflow-hidden rounded-xl border border-rose-100 bg-white shadow-sm"
              >
                {service.images?.[0] ? (
                  <Image
                    src={service.images[0]}
                    alt={service.title}
                    width={800}
                    height={450}
                    unoptimized
                    className="h-56 w-full object-cover"
                  />
                ) : (
                  <div className="flex h-56 items-center justify-center bg-rose-50 text-sm text-gray-400">
                    No service image available
                  </div>
                )}

                <div className="p-6">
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
                      <strong>Availability:</strong>{" "}
                      {service.isActive ? "Active" : "Inactive"}
                    </p>
                    <p>
                      <strong>Submitted:</strong>{" "}
                      {new Date(service.createdAt).toLocaleDateString()}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2">
                    <button
                      onClick={() => startEditing(service)}
                      className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => handleAvailability(service)}
                      disabled={
                        !service.isActive && service.status !== "approved"
                      }
                      className="rounded-lg bg-amber-500 px-4 py-2 text-sm font-medium text-white hover:bg-amber-600 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      {service.isActive ? "Deactivate" : "Activate"}
                    </button>

                    <button
                      onClick={() =>
                        setDeletingId(
                          deletingId === service._id ? null : service._id
                        )
                      }
                      className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700"
                    >
                      Delete
                    </button>
                  </div>

                  {deletingId === service._id && (
                    <div className="mt-4 rounded-lg border border-red-200 bg-red-50 p-4">
                      <p className="text-sm text-red-700">
                        Are you sure you want to delete this service?
                      </p>
                      <div className="mt-3 flex gap-2">
                        <button
                          onClick={() => handleDelete(service._id)}
                          disabled={deletingId === service._id && saving}
                          className="rounded-lg bg-red-600 px-4 py-2 text-sm text-white hover:bg-red-700"
                        >
                          Confirm Delete
                        </button>
                        <button
                          onClick={() => setDeletingId(null)}
                          className="rounded-lg border bg-white px-4 py-2 text-sm"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {editingId && (
          <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/50 p-4">
            <form
              onSubmit={handleUpdate}
              className="my-8 w-full max-w-xl space-y-4 rounded-2xl bg-white p-6 shadow-xl"
            >
              <h2 className="text-2xl font-bold text-gray-900">
                Edit Service
              </h2>

              <div>
                <label className="mb-1 block text-sm font-medium">
                  Service Name
                </label>
                <input
                  required
                  value={form.title}
                  onChange={(e) =>
                    setForm({ ...form, title: e.target.value })
                  }
                  className="w-full rounded-lg border p-3"
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium">
                  Category
                </label>
                <select
                  required
                  value={form.category}
                  onChange={(e) =>
                    setForm({ ...form, category: e.target.value })
                  }
                  className="w-full rounded-lg border p-3"
                >
                  <option value="">Select category</option>
                  <option value="Photography & Videography">
                    Photography & Videography
                  </option>
                  <option value="Wedding Venues">Wedding Venues</option>
                  <option value="Decoration & Florist">
                    Decoration & Florist
                  </option>
                  <option value="Catering Services">Catering Services</option>
                  <option value="Makeup & Styling">Makeup & Styling</option>
                  <option value="Wedding Fashion">Wedding Fashion</option>
                </select>
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium">
                  Description
                </label>
                <textarea
                  required
                  rows={4}
                  value={form.description}
                  onChange={(e) =>
                    setForm({ ...form, description: e.target.value })
                  }
                  className="w-full rounded-lg border p-3"
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium">
                  Price (৳)
                </label>
                <input
                  required
                  type="number"
                  min="1"
                  value={form.price}
                  onChange={(e) =>
                    setForm({ ...form, price: e.target.value })
                  }
                  className="w-full rounded-lg border p-3"
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium">
                  Location
                </label>
                <input
                  required
                  value={form.location}
                  onChange={(e) =>
                    setForm({ ...form, location: e.target.value })
                  }
                  className="w-full rounded-lg border p-3"
                />
              </div>

              <p className="text-xs text-gray-500">
                Updating a service sends it back to Pending for admin review.
                Existing images will be kept.
              </p>

              <div className="flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setEditingId(null)}
                  className="rounded-lg border px-5 py-2"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="rounded-lg bg-rose-600 px-5 py-2 font-medium text-white hover:bg-rose-700 disabled:opacity-50"
                >
                  {saving ? "Saving..." : "Save Changes"}
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </main>
  );
}
