
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSession } from "@/lib/auth-client";
import {
  LoaderCircle,
  ShieldAlert,
  RefreshCw,
} from "lucide-react";

interface Booking {
  _id: string;
  eventDate: string;
  eventLocation: string;
  message: string;
  status: "pending" | "accepted" | "rejected" | "cancelled";
  createdAt: string;
  service?: {
    title?: string;
    category?: string;
    price?: number;
    images?: string[];
  };
  customer?: {
    name?: string;
    email?: string;
  };
}

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export default function VendorBookingRequestsPage() {
  const { data: session, isPending: sessionLoading } = useSession();

  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [isBlocked, setIsBlocked] = useState(false);
  const [accessError, setAccessError] = useState("");
  const [processingId, setProcessingId] = useState("");

  // Load booking requests and verify vendor access
  useEffect(() => {
    if (
      sessionLoading ||
      !session ||
      session.user.role !== "vendor"
    ) {
      return;
    }

    let cancelled = false;

    const loadBookings = async () => {
      try {
        const response = await fetch(
          `${API_URL}/api/bookings/vendor-requests`,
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
          setBookings([]);
          return;
        }

        if (!response.ok) {
          setError(
            data.message || "Failed to load booking requests."
          );
          return;
        }

        setBookings(data.bookings || []);
        setError("");
      } catch {
        if (!cancelled) {
          setAccessError("Unable to connect to the server.");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    loadBookings();

    return () => {
      cancelled = true;
    };
  }, [session, sessionLoading]);

  // Refresh booking requests
  const refreshBookings = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        `${API_URL}/api/bookings/vendor-requests`,
        {
          credentials: "include",
        }
      );

      const data = await response.json();

      if (
        response.status === 403 &&
        /blocked/i.test(data.message || "")
      ) {
        setIsBlocked(true);
        setBookings([]);
        return;
      }

      if (!response.ok) {
        throw new Error(
          data.message || "Failed to load booking requests."
        );
      }

      setBookings(data.bookings || []);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  };

  // Accept or reject booking
  const updateBookingStatus = async (
    bookingId: string,
    status: "accept" | "reject"
  ) => {
    try {
      setProcessingId(bookingId);
      setError("");

      const response = await fetch(
        `${API_URL}/api/bookings/${bookingId}/${status}`,
        {
          method: "PATCH",
          credentials: "include",
        }
      );

      const data = await response.json();

      if (
        response.status === 403 &&
        /blocked/i.test(data.message || "")
      ) {
        setIsBlocked(true);
        setBookings([]);
        return;
      }

      if (!response.ok) {
        throw new Error(
          data.message || "Failed to update booking."
        );
      }

      await refreshBookings();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong."
      );
    } finally {
      setProcessingId("");
    }
  };

  const statusStyle = (status: Booking["status"]) => {
    switch (status) {
      case "accepted":
        return "bg-green-100 text-green-700";
      case "rejected":
        return "bg-red-100 text-red-700";
      case "cancelled":
        return "bg-gray-100 text-gray-700";
      default:
        return "bg-yellow-100 text-yellow-700";
    }
  };

  const formatDate = (date: string) => {
    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return "Date unavailable";
    }

    return parsedDate.toLocaleDateString("en-BD", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  const pendingCount = bookings.filter(
    (booking) => booking.status === "pending"
  ).length;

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

  // Blocked account protection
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
            You cannot access booking requests or manage customer
            bookings. Please contact the administrator for assistance.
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

  // API connection error
  if (accessError) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-4 text-center">
        <p className="text-red-600">{accessError}</p>

        <button
          onClick={refreshBookings}
          className="rounded-xl bg-rose-500 px-5 py-3 text-white"
        >
          Try Again
        </button>
      </div>
    );
  }

  // Loading
  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center gap-3 text-gray-600">
        <LoaderCircle className="h-6 w-6 animate-spin text-rose-500" />
        Loading booking requests...
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-rose-50/40 p-4 sm:p-6">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              Booking Requests
            </h1>

            <p className="mt-2 text-gray-600">
              Review and manage your customer booking requests.
            </p>
          </div>

          <button
            onClick={refreshBookings}
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-rose-200 bg-white px-5 py-3 font-medium text-rose-600 hover:bg-rose-50 disabled:opacity-50"
          >
            <RefreshCw size={17} />
            Refresh Requests
          </button>
        </div>

        <div className="mb-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border bg-white p-5">
            <p className="text-sm text-gray-500">Total Requests</p>

            <p className="mt-1 text-3xl font-bold text-gray-900">
              {bookings.length}
            </p>
          </div>

          <div className="rounded-xl border bg-white p-5">
            <p className="text-sm text-gray-500">Pending Requests</p>

            <p className="mt-1 text-3xl font-bold text-yellow-600">
              {pendingCount}
            </p>
          </div>
        </div>

        {error && (
          <div className="mb-6 rounded-xl border border-red-200 bg-white p-4 text-red-600">
            {error}
          </div>
        )}

        {bookings.length === 0 ? (
          <div className="rounded-xl bg-white p-10 text-center">
            <h2 className="text-xl font-semibold text-gray-800">
              No booking requests yet
            </h2>

            <p className="mt-2 text-gray-500">
              Customer booking requests will appear here.
            </p>
          </div>
        ) : (
          <div className="grid gap-5 md:grid-cols-2">
            {bookings.map((booking) => (
              <div
                key={booking._id}
                className="overflow-hidden rounded-xl border border-rose-100 bg-white shadow-sm"
              >
                {booking.service?.images?.[0] ? (
                  <Image
                    src={booking.service.images[0]}
                    alt={booking.service.title || "Wedding service"}
                    width={800}
                    height={450}
                    unoptimized
                    className="h-52 w-full object-cover"
                  />
                ) : (
                  <div className="flex h-52 items-center justify-center bg-rose-50 text-gray-400">
                    No service image available
                  </div>
                )}

                <div className="p-6">
                  <div className="mb-4 flex items-start justify-between gap-3">
                    <div>
                      <h2 className="text-xl font-semibold text-gray-900">
                        {booking.service?.title || "Service unavailable"}
                      </h2>

                      <p className="mt-1 text-sm text-gray-500">
                        {booking.service?.category || "Category unavailable"}
                      </p>
                    </div>

                    <span
                      className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold capitalize ${statusStyle(
                        booking.status
                      )}`}
                    >
                      {booking.status}
                    </span>
                  </div>

                  <div className="space-y-2 border-t pt-4 text-sm text-gray-600">
                    <p>
                      <strong>Customer:</strong>{" "}
                      {booking.customer?.name || "Name unavailable"}
                    </p>

                    <p>
                      <strong>Email:</strong>{" "}
                      {booking.customer?.email || "Email unavailable"}
                    </p>

                    <p>
                      <strong>Event Date:</strong>{" "}
                      {formatDate(booking.eventDate)}
                    </p>

                    <p>
                      <strong>Event Location:</strong>{" "}
                      {booking.eventLocation}
                    </p>

                    {typeof booking.service?.price === "number" && (
                      <p>
                        <strong>Service Price:</strong>{" "}
                        ৳{booking.service.price.toLocaleString("en-BD")}
                      </p>
                    )}

                    <p>
                      <strong>Request Date:</strong>{" "}
                      {formatDate(booking.createdAt)}
                    </p>
                  </div>

                  <div className="mt-4 rounded-lg bg-rose-50 p-4">
                    <p className="mb-1 text-sm font-semibold text-gray-800">
                      Customer Message
                    </p>

                    <p className="text-sm text-gray-600">
                      {booking.message || "No additional message."}
                    </p>
                  </div>

                  {booking.status === "pending" && (
                    <div className="mt-5 flex gap-3">
                      <button
                        onClick={() =>
                          updateBookingStatus(booking._id, "accept")
                        }
                        disabled={processingId === booking._id}
                        className="flex-1 rounded-lg bg-green-600 px-4 py-3 font-medium text-white hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        {processingId === booking._id
                          ? "Processing..."
                          : "Accept"}
                      </button>

                      <button
                        onClick={() =>
                          updateBookingStatus(booking._id, "reject")
                        }
                        disabled={processingId === booking._id}
                        className="flex-1 rounded-lg bg-red-600 px-4 py-3 font-medium text-white hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        {processingId === booking._id
                          ? "Processing..."
                          : "Reject"}
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
