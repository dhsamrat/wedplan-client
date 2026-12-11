
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  CalendarDays,
  MapPin,
  Clock,
  Loader2,
  AlertCircle,
  CheckCircle2,
  XCircle,
  ClipboardList,
} from "lucide-react";
import { useSession } from "@/lib/auth-client";

interface BookingService {
  title?: string;
  category?: string;
  price?: number;
  images?: string[];
  location?: string;
}

interface Booking {
  _id: string;
  serviceId: string;
  eventDate: string;
  eventLocation: string;
  message?: string;
  status: "pending" | "accepted" | "rejected" | "cancelled";
  createdAt: string;
  service?: BookingService | null;
}

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export default function CustomerBookingsPage() {
  const { data: session, isPending: sessionLoading } = useSession();

  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [isBlocked, setIsBlocked] = useState(false);
  const [cancellingId, setCancellingId] = useState("");
  const [actionMessage, setActionMessage] = useState("");

  // Fetch Customer Bookings
  useEffect(() => {
    const controller = new AbortController();

    const fetchBookings = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `${API_URL.replace(/\/$/, "")}/api/bookings/my-bookings`,
          {
            method: "GET",
            credentials: "include",
            signal: controller.signal,
          }
        );

        const data = await response.json();

        // Blocked Account Protection
        if (
          response.status === 403 &&
          /blocked/i.test(data.message || "")
        ) {
          setIsBlocked(true);
          setBookings([]);
          setActionMessage("");
          return;
        }

        if (!response.ok || !data.success) {
          throw new Error(
            data.message || "Failed to load your bookings."
          );
        }

        setBookings(data.bookings || []);
        setError("");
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

    if (!sessionLoading && session?.user?.role === "customer") {
      void fetchBookings();
    } else if (!sessionLoading) {
      setLoading(false);
    }

    return () => controller.abort();
  }, [session, sessionLoading]);

  // Cancel Pending Booking
  const handleCancel = async (bookingId: string) => {
    if (isBlocked) return;

    const confirmed = window.confirm(
      "Are you sure you want to cancel this booking?"
    );

    if (!confirmed) return;

    try {
      setCancellingId(bookingId);
      setActionMessage("");
      setError("");

      const response = await fetch(
        `${API_URL.replace(/\/$/, "")}/api/bookings/${bookingId}/cancel`,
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

      if (!response.ok || !data.success) {
        throw new Error(
          data.message || "Failed to cancel booking."
        );
      }

      setBookings((currentBookings) =>
        currentBookings.map((booking) =>
          booking._id === bookingId
            ? { ...booking, status: "cancelled" }
            : booking
        )
      );

      setActionMessage(
        data.message || "Booking cancelled successfully."
      );
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Failed to cancel booking."
      );
    } finally {
      setCancellingId("");
    }
  };

  // Status Badge
  const getStatusStyle = (status: Booking["status"]) => {
    switch (status) {
      case "accepted":
        return "bg-green-100 text-green-700";
      case "rejected":
        return "bg-red-100 text-red-700";
      case "cancelled":
        return "bg-gray-100 text-gray-600";
      default:
        return "bg-amber-100 text-amber-700";
    }
  };

  const getStatusIcon = (status: Booking["status"]) => {
    switch (status) {
      case "accepted":
        return <CheckCircle2 className="h-4 w-4" />;
      case "rejected":
      case "cancelled":
        return <XCircle className="h-4 w-4" />;
      default:
        return <Clock className="h-4 w-4" />;
    }
  };

  const formatDate = (date: string) => {
    if (!date) return "Not available";

    return new Date(date).toLocaleDateString("en-BD", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  // Session Loading
  if (sessionLoading || loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#fffaf9]">
        <div className="text-center">
          <Loader2 className="mx-auto h-10 w-10 animate-spin text-[#a83d61]" />
          <p className="mt-4 text-sm text-gray-500">
            Loading your bookings...
          </p>
        </div>
      </main>
    );
  }

  // Sign In Required
  if (!session) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#fffaf9] px-5">
        <div className="max-w-md rounded-2xl bg-white p-8 text-center shadow-lg">
          <AlertCircle className="mx-auto h-12 w-12 text-[#a83d61]" />

          <h2 className="mt-4 text-2xl font-bold text-gray-800">
            Sign In Required
          </h2>

          <p className="mt-3 text-gray-500">
            Please sign in to view your bookings.
          </p>

          <Link
            href="/sign-in"
            className="mt-6 inline-block rounded-xl bg-[#a83d61] px-6 py-3 font-semibold text-white"
          >
            Sign In
          </Link>
        </div>
      </main>
    );
  }

  // Customer Only
  if (session.user.role !== "customer") {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#fffaf9] px-5">
        <div className="rounded-2xl bg-white p-8 text-center shadow-lg">
          <AlertCircle className="mx-auto h-12 w-12 text-amber-500" />

          <h2 className="mt-4 text-xl font-bold text-gray-800">
            Access Denied
          </h2>

          <p className="mt-3 text-sm text-gray-500">
            Only customer accounts can access My Bookings.
          </p>

          <Link
            href="/"
            className="mt-5 inline-block rounded-xl bg-[#a83d61] px-6 py-3 font-semibold text-white"
          >
            Back to Home
          </Link>
        </div>
      </main>
    );
  }

  // Blocked Account Protection
  if (isBlocked) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#fffaf9] px-5 py-10">
        <div className="w-full max-w-md rounded-2xl border border-red-100 bg-white p-8 text-center shadow-lg">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-red-50">
            <AlertCircle className="h-12 w-12 text-red-500" />
          </div>

          <h1 className="mt-5 text-2xl font-bold text-gray-800">
            Account Blocked
          </h1>

          <p className="mt-3 text-sm leading-7 text-gray-500">
            Your account has been blocked by the administrator.
            You cannot access your booking requests or use booking
            services. Please contact the administrator for assistance.
          </p>

          <Link
            href="/"
            className="mt-6 inline-block rounded-xl bg-[#a83d61] px-6 py-3 font-semibold text-white transition hover:bg-[#7f1d3f]"
          >
            Back to Home
          </Link>
        </div>
      </main>
    );
  }

  const pendingCount = bookings.filter(
    (booking) => booking.status === "pending"
  ).length;

  const acceptedCount = bookings.filter(
    (booking) => booking.status === "accepted"
  ).length;

  const rejectedCount = bookings.filter(
    (booking) => booking.status === "rejected"
  ).length;

  const cancelledCount = bookings.filter(
    (booking) => booking.status === "cancelled"
  ).length;

  return (
    <main className="min-h-screen bg-[#fffaf9]">
      {/* Header */}
      <section className="bg-gradient-to-r from-[#7f1d3f] to-[#bd5978] px-5 py-12 text-white">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-semibold uppercase tracking-widest text-pink-200">
            Customer Dashboard
          </p>

          <h1 className="mt-3 text-3xl font-bold md:text-4xl">
            My Bookings
          </h1>

          <p className="mt-3 text-pink-100">
            Track and manage your wedding service booking requests.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-10">
        {/* Statistics */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              label: "Total Bookings",
              value: bookings.length,
              color: "text-[#a83d61]",
            },
            {
              label: "Pending",
              value: pendingCount,
              color: "text-amber-600",
            },
            {
              label: "Accepted",
              value: acceptedCount,
              color: "text-green-600",
            },
            {
              label: "Rejected / Cancelled",
              value: rejectedCount + cancelledCount,
              color: "text-gray-600",
            },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-2xl border border-pink-100 bg-white p-6 shadow-sm"
            >
              <p className="text-sm text-gray-500">{item.label}</p>

              <h2 className={`mt-3 text-3xl font-bold ${item.color}`}>
                {item.value}
              </h2>
            </div>
          ))}
        </div>

        {/* Error */}
        {error && (
          <div className="mt-8 flex items-center gap-3 rounded-xl bg-red-50 p-4 text-sm text-red-700">
            <AlertCircle className="h-5 w-5 shrink-0" />
            {error}
          </div>
        )}

        {/* Success */}
        {actionMessage && (
          <div className="mt-8 flex items-center gap-3 rounded-xl bg-green-50 p-4 text-sm text-green-700">
            <CheckCircle2 className="h-5 w-5 shrink-0" />
            {actionMessage}
          </div>
        )}

        {/* Bookings Heading */}
        <div className="mb-6 mt-10 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">
              Your Booking Requests
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              View the latest updates from your vendors.
            </p>
          </div>

          <Link
            href="/browse-services"
            className="rounded-xl bg-[#a83d61] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#842d4d]"
          >
            Browse Services
          </Link>
        </div>

        {/* Empty State */}
        {bookings.length === 0 && !error ? (
          <div className="rounded-2xl border border-dashed border-pink-200 bg-white px-5 py-16 text-center">
            <ClipboardList className="mx-auto h-14 w-14 text-pink-300" />

            <h3 className="mt-5 text-xl font-bold text-gray-800">
              No Bookings Yet
            </h3>

            <p className="mt-2 text-sm text-gray-500">
              You have not submitted any booking requests yet.
            </p>

            <Link
              href="/browse-services"
              className="mt-6 inline-flex rounded-xl bg-[#a83d61] px-6 py-3 font-semibold text-white"
            >
              Explore Services
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            {bookings.map((booking) => (
              <div
                key={booking._id}
                className="overflow-hidden rounded-2xl border border-pink-100 bg-white shadow-sm transition hover:shadow-md"
              >
                <div className="grid md:grid-cols-[240px_1fr]">
                  {/* Service Image */}
                  <div className="h-56 bg-pink-50 md:h-full">
                    {booking.service?.images?.[0] ? (
                      <div
                        role="img"
                        aria-label={booking.service.title || "Booked service"}
                        className="h-full min-h-56 w-full bg-cover bg-center"
                        style={{
                          backgroundImage: `url("${booking.service.images[0].replace(/"/g, "%22")}")`,
                        }}
                      />
                    ) : (
                      <div className="flex h-full min-h-56 items-center justify-center">
                        <ClipboardList className="h-16 w-16 text-pink-200" />
                      </div>
                    )}
                  </div>

                  {/* Booking Information */}
                  <div className="p-6">
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-[#a83d61]">
                          {booking.service?.category || "Wedding Service"}
                        </p>

                        <h3 className="mt-2 text-xl font-bold text-gray-900">
                          {booking.service?.title || "Service Unavailable"}
                        </h3>

                        {typeof booking.service?.price === "number" && (
                          <p className="mt-2 font-semibold text-[#a83d61]">
                            ৳{booking.service.price.toLocaleString("en-BD")}
                          </p>
                        )}
                      </div>

                      <span
                        className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold capitalize ${getStatusStyle(booking.status)}`}
                      >
                        {getStatusIcon(booking.status)}
                        {booking.status}
                      </span>
                    </div>

                    <div className="mt-6 grid gap-4 sm:grid-cols-2">
                      <div className="flex items-start gap-3">
                        <CalendarDays className="mt-1 h-5 w-5 shrink-0 text-[#a83d61]" />
                        <div>
                          <p className="text-xs text-gray-400">Event Date</p>
                          <p className="mt-1 text-sm font-semibold text-gray-700">
                            {formatDate(booking.eventDate)}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-start gap-3">
                        <MapPin className="mt-1 h-5 w-5 shrink-0 text-[#a83d61]" />
                        <div>
                          <p className="text-xs text-gray-400">Event Location</p>
                          <p className="mt-1 text-sm font-semibold text-gray-700">
                            {booking.eventLocation}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-start gap-3">
                        <Clock className="mt-1 h-5 w-5 shrink-0 text-[#a83d61]" />
                        <div>
                          <p className="text-xs text-gray-400">Request Date</p>
                          <p className="mt-1 text-sm font-semibold text-gray-700">
                            {formatDate(booking.createdAt)}
                          </p>
                        </div>
                      </div>
                    </div>

                    {booking.message && (
                      <div className="mt-5 rounded-xl bg-pink-50 p-4">
                        <p className="text-xs font-semibold text-gray-500">
                          Your Message
                        </p>

                        <p className="mt-2 whitespace-pre-line text-sm leading-6 text-gray-700">
                          {booking.message}
                        </p>
                      </div>
                    )}

                    {/* Cancel Booking */}
                    {booking.status === "pending" && (
                      <div className="mt-6 border-t border-gray-100 pt-5">
                        <button
                          type="button"
                          onClick={() => handleCancel(booking._id)}
                          disabled={cancellingId === booking._id}
                          className="inline-flex items-center gap-2 rounded-xl border border-red-200 px-5 py-2.5 text-sm font-semibold text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          {cancellingId === booking._id ? (
                            <>
                              <Loader2 className="h-4 w-4 animate-spin" />
                              Cancelling...
                            </>
                          ) : (
                            <>
                              <XCircle className="h-4 w-4" />
                              Cancel Booking
                            </>
                          )}
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
