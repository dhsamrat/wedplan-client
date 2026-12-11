
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  CalendarDays,
  ClipboardList,
  CheckCircle2,
  Clock,
  XCircle,
  ArrowRight,
  Loader2,
  AlertCircle,
  Search,
  MapPin,
} from "lucide-react";
import { useSession } from "@/lib/auth-client";

interface BookingService {
  title?: string;
  category?: string;
  price?: number;
  images?: string[];
}

interface Booking {
  _id: string;
  eventDate: string;
  eventLocation: string;
  status: "pending" | "accepted" | "rejected" | "cancelled";
  createdAt: string;
  service?: BookingService | null;
}

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export default function CustomerDashboardPage() {
  const { data: session, isPending: sessionLoading } = useSession();

  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [isBlocked, setIsBlocked] = useState(false);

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
          return;
        }

        if (!response.ok || !data.success) {
          throw new Error(
            data.message || "Failed to load dashboard data."
          );
        }

        setBookings(data.bookings || []);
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

  const formatDate = (date: string) => {
    if (!date) return "Not available";

    return new Date(date).toLocaleDateString("en-BD", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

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

  // Loading
  if (sessionLoading || loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#fffaf9]">
        <div className="text-center">
          <Loader2 className="mx-auto h-10 w-10 animate-spin text-[#a83d61]" />
          <p className="mt-4 text-sm text-gray-500">
            Loading your dashboard...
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

          <p className="mt-3 text-sm text-gray-500">
            Please sign in to access your customer dashboard.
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

  // Role Protection
  if (session.user.role !== "customer") {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#fffaf9] px-5">
        <div className="rounded-2xl bg-white p-8 text-center shadow-lg">
          <AlertCircle className="mx-auto h-12 w-12 text-amber-500" />

          <h2 className="mt-4 text-xl font-bold text-gray-800">
            Access Denied
          </h2>

          <p className="mt-3 text-sm text-gray-500">
            Only customer accounts can access this dashboard.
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
            You cannot access your customer dashboard or booking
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

  const recentBookings = [...bookings]
    .sort(
      (a, b) =>
        new Date(b.createdAt).getTime() -
        new Date(a.createdAt).getTime()
    )
    .slice(0, 5);

  const statistics = [
    {
      label: "Total Bookings",
      value: bookings.length,
      icon: <ClipboardList className="h-6 w-6" />,
      color: "text-[#a83d61]",
      bg: "bg-pink-50",
    },
    {
      label: "Pending Bookings",
      value: pendingCount,
      icon: <Clock className="h-6 w-6" />,
      color: "text-amber-600",
      bg: "bg-amber-50",
    },
    {
      label: "Accepted Bookings",
      value: acceptedCount,
      icon: <CheckCircle2 className="h-6 w-6" />,
      color: "text-green-600",
      bg: "bg-green-50",
    },
    {
      label: "Rejected Bookings",
      value: rejectedCount,
      icon: <XCircle className="h-6 w-6" />,
      color: "text-red-600",
      bg: "bg-red-50",
    },
  ];

  return (
    <main className="min-h-screen bg-[#fffaf9]">
      {/* Welcome Header */}
      <section className="bg-gradient-to-r from-[#7f1d3f] to-[#bd5978] px-5 py-12 text-white">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-semibold uppercase tracking-widest text-pink-200">
            Customer Dashboard
          </p>

          <h1 className="mt-3 text-3xl font-bold md:text-4xl">
            Welcome, {session.user.name || "Customer"}!
          </h1>

          <p className="mt-3 max-w-2xl text-pink-100">
            Manage your wedding service bookings and keep track
            of your special day planning.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-10">
        {/* Statistics */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {statistics.map((item) => (
            <div
              key={item.label}
              className="rounded-2xl border border-pink-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">
                    {item.label}
                  </p>

                  <h2 className="mt-3 text-3xl font-bold text-gray-900">
                    {item.value}
                  </h2>
                </div>

                <div className={`rounded-xl p-4 ${item.bg} ${item.color}`}>
                  {item.icon}
                </div>
              </div>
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

        {/* Quick Actions */}
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          <Link
            href="/browse-services"
            className="group flex items-center justify-between rounded-2xl border border-pink-100 bg-white p-6 shadow-sm transition hover:shadow-md"
          >
            <div className="flex items-center gap-4">
              <div className="rounded-xl bg-pink-50 p-4 text-[#a83d61]">
                <Search className="h-7 w-7" />
              </div>

              <div>
                <h3 className="font-bold text-gray-900">
                  Explore Wedding Services
                </h3>
                <p className="mt-1 text-sm text-gray-500">
                  Find services for your special day.
                </p>
              </div>
            </div>

            <ArrowRight className="h-5 w-5 text-[#a83d61] transition group-hover:translate-x-1" />
          </Link>

          <Link
            href="/customer/dashboard/bookings"
            className="group flex items-center justify-between rounded-2xl border border-pink-100 bg-white p-6 shadow-sm transition hover:shadow-md"
          >
            <div className="flex items-center gap-4">
              <div className="rounded-xl bg-pink-50 p-4 text-[#a83d61]">
                <CalendarDays className="h-7 w-7" />
              </div>

              <div>
                <h3 className="font-bold text-gray-900">
                  Manage My Bookings
                </h3>
                <p className="mt-1 text-sm text-gray-500">
                  View and manage your booking requests.
                </p>
              </div>
            </div>

            <ArrowRight className="h-5 w-5 text-[#a83d61] transition group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Recent Bookings */}
        <div className="mt-12">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">
                Recent Bookings
              </h2>

              <p className="mt-1 text-sm text-gray-500">
                Your latest wedding service requests.
              </p>
            </div>

            <Link
              href="/customer/dashboard/bookings"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#a83d61] hover:underline"
            >
              View All
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {recentBookings.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-pink-200 bg-white px-5 py-14 text-center">
              <ClipboardList className="mx-auto h-14 w-14 text-pink-300" />

              <h3 className="mt-4 text-xl font-bold text-gray-800">
                No Bookings Yet
              </h3>

              <p className="mt-2 text-sm text-gray-500">
                Start exploring wedding services and submit your
                first booking request.
              </p>

              <Link
                href="/browse-services"
                className="mt-6 inline-flex rounded-xl bg-[#a83d61] px-6 py-3 font-semibold text-white"
              >
                Browse Services
              </Link>
            </div>
          ) : (
            <div className="overflow-hidden rounded-2xl border border-pink-100 bg-white shadow-sm">
              <div className="divide-y divide-gray-100">
                {recentBookings.map((booking) => (
                  <div
                    key={booking._id}
                    className="flex flex-col gap-4 p-5 transition hover:bg-pink-50/40 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="flex items-center gap-4">
                      <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-pink-50">
                        {booking.service?.images?.[0] ? (
                          <div
                            role="img"
                            aria-label={
                              booking.service.title || "Service image"
                            }
                            className="h-full w-full bg-cover bg-center"
                            style={{
                              backgroundImage: `url("${booking.service.images[0].replace(/"/g, "%22")}")`,
                            }}
                          />
                        ) : (
                          <ClipboardList className="h-7 w-7 text-pink-300" />
                        )}
                      </div>

                      <div>
                        <h3 className="font-bold text-gray-900">
                          {booking.service?.title || "Wedding Service"}
                        </h3>

                        <p className="mt-1 text-xs text-gray-500">
                          {booking.service?.category || "Service"}
                        </p>

                        <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-gray-500">
                          <span className="flex items-center gap-1">
                            <CalendarDays className="h-3.5 w-3.5" />
                            {formatDate(booking.eventDate)}
                          </span>

                          <span className="flex items-center gap-1">
                            <MapPin className="h-3.5 w-3.5" />
                            {booking.eventLocation}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end">
                      <span
                        className={`rounded-full px-4 py-2 text-xs font-bold capitalize ${getStatusStyle(booking.status)}`}
                      >
                        {booking.status}
                      </span>

                      <span className="text-xs text-gray-400">
                        Requested: {formatDate(booking.createdAt)}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Booking Summary */}
        <div className="mt-8 rounded-2xl border border-pink-100 bg-white p-6 shadow-sm">
          <h3 className="font-bold text-gray-900">
            Booking Summary
          </h3>

          <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-4">
            <div>
              <p className="text-xs text-gray-500">Pending</p>
              <p className="mt-1 text-xl font-bold text-amber-600">
                {pendingCount}
              </p>
            </div>

            <div>
              <p className="text-xs text-gray-500">Accepted</p>
              <p className="mt-1 text-xl font-bold text-green-600">
                {acceptedCount}
              </p>
            </div>

            <div>
              <p className="text-xs text-gray-500">Rejected</p>
              <p className="mt-1 text-xl font-bold text-red-600">
                {rejectedCount}
              </p>
            </div>

            <div>
              <p className="text-xs text-gray-500">Cancelled</p>
              <p className="mt-1 text-xl font-bold text-gray-600">
                {cancelledCount}
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
