
"use client";

import { Suspense, useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  CalendarDays,
  MapPin,
  Heart,
  Loader2,
  Send,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import { useSession } from "@/lib/auth-client";

interface Service {
  _id: string;
  vendorId: string;
  title: string;
  category: string;
  description: string;
  price: number;
  location: string;
  images: string[];
  status: string;
  isActive: boolean;
}

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

// Main Service Details Component
function ServiceDetailsContent() {
  const params = useParams();
  const serviceId = params.id as string;

  const { data: session, isPending: sessionLoading } = useSession();

  const [service, setService] = useState<Service | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [eventDate, setEventDate] = useState("");
  const [eventLocation, setEventLocation] = useState("");
  const [message, setMessage] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [bookingError, setBookingError] = useState("");

  // Fetch Service Details
  useEffect(() => {
    const controller = new AbortController();

    const fetchService = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `${API_URL}/api/services/${serviceId}`,
          { signal: controller.signal }
        );

        const data = await response.json();

        if (!response.ok || !data.success) {
          throw new Error(data.message || "Service not found.");
        }

        setService(data.service);
      } catch (err) {
        if (err instanceof Error && err.name === "AbortError") {
          return;
        }

        setError(
          err instanceof Error
            ? err.message
            : "Failed to load service details."
        );
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    if (serviceId) {
      fetchService();
    }

    return () => controller.abort();
  }, [serviceId]);

  // Submit Booking
  const handleBooking = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    setBookingError("");
    setSuccessMessage("");

    if (!session) {
      setBookingError("Please sign in before booking.");
      return;
    }

    if (session.user.role !== "customer") {
      setBookingError(
        "Only customers can submit booking requests."
      );
      return;
    }

    if (!eventDate || !eventLocation.trim()) {
      setBookingError(
        "Please provide event date and location."
      );
      return;
    }

    if (new Date(eventDate) <= new Date()) {
      setBookingError("Please select a future event date.");
      return;
    }

    try {
      setSubmitting(true);

      const response = await fetch(`${API_URL}/api/bookings`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({
          serviceId,
          eventDate,
          eventLocation: eventLocation.trim(),
          message: message.trim(),
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.message || "Booking request failed."
        );
      }

      setSuccessMessage(
        data.message ||
          "Your booking request was submitted successfully."
      );

      setEventDate("");
      setEventLocation("");
      setMessage("");
    } catch (err) {
      setBookingError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const today = new Date().toLocaleDateString("en-CA");

  // Loading State
  if (loading || sessionLoading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#fffaf9]">
        <div className="text-center">
          <Loader2 className="mx-auto h-10 w-10 animate-spin text-[#a83d61]" />
          <p className="mt-4 text-sm text-gray-500">
            Loading service details...
          </p>
        </div>
      </main>
    );
  }

  // Error State
  if (error || !service) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#fffaf9] px-5">
        <div className="max-w-md rounded-2xl bg-white p-8 text-center shadow-lg">
          <AlertCircle className="mx-auto h-12 w-12 text-red-500" />

          <h2 className="mt-4 text-2xl font-bold text-gray-800">
            Service Not Found
          </h2>

          <p className="mt-3 text-sm text-gray-500">
            {error || "This service is currently unavailable."}
          </p>

          <Link
            href="/browse-services"
            className="mt-6 inline-flex rounded-xl bg-[#a83d61] px-6 py-3 font-semibold text-white"
          >
            Browse Services
          </Link>
        </div>
      </main>
    );
  }

  const userRole = session?.user?.role;
  const isCustomer = userRole === "customer";
  const isOwnService = session?.user?.id === service.vendorId;
  const canBook = isCustomer && !isOwnService;

  return (
    <main className="min-h-screen bg-[#fffaf9]">
      {/* Header */}
      <section className="bg-gradient-to-r from-[#7f1d3f] to-[#bd5978] px-5 py-12 text-white">
        <div className="mx-auto max-w-7xl">
          <Link
            href="/browse-services"
            className="inline-flex items-center gap-2 text-sm text-pink-100 transition hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Services
          </Link>

          <p className="mt-8 text-sm font-semibold uppercase tracking-widest text-pink-200">
            Service Details
          </p>

          <h1 className="mt-3 text-3xl font-bold md:text-5xl">
            {service.title}
          </h1>

          <p className="mt-3 text-pink-100">
            {service.category}
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="mx-auto grid max-w-7xl gap-10 px-5 py-12 lg:grid-cols-3">
        {/* Service Information */}
        <div className="space-y-8 lg:col-span-2">
          {/* Images */}
          <div className="grid gap-4 sm:grid-cols-2">
            {service.images?.length > 0 ? (
              service.images.map((image, index) => (
                <div
                  key={`${image}-${index}`}
                  role="img"
                  aria-label={`${service.title} image ${index + 1}`}
                  className="h-64 rounded-2xl bg-cover bg-center shadow-sm"
                  style={{
                    backgroundImage: `url("${image.replace(/"/g, "%22")}")`,
                  }}
                />
              ))
            ) : (
              <div className="flex h-64 items-center justify-center rounded-2xl bg-pink-100 sm:col-span-2">
                <Heart className="h-20 w-20 text-pink-300" />
              </div>
            )}
          </div>

          {/* Description */}
          <div className="rounded-2xl border border-pink-100 bg-white p-7 shadow-sm">
            <h2 className="text-2xl font-bold text-gray-900">
              About This Service
            </h2>

            <p className="mt-5 whitespace-pre-line text-base leading-8 text-gray-600">
              {service.description}
            </p>

            <div className="mt-7 grid gap-5 border-t border-gray-100 pt-6 sm:grid-cols-2">
              <div>
                <div className="flex items-center gap-2 text-sm text-gray-400">
                  <MapPin className="h-4 w-4 text-[#a83d61]" />
                  Location
                </div>

                <p className="mt-2 font-semibold text-gray-800">
                  {service.location}
                </p>
              </div>

              <div>
                <div className="flex items-center gap-2 text-sm text-gray-400">
                  <Heart className="h-4 w-4 text-[#a83d61]" />
                  Category
                </div>

                <p className="mt-2 font-semibold text-gray-800">
                  {service.category}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Booking Panel */}
        <aside>
          <div className="sticky top-24 rounded-2xl border border-pink-100 bg-white p-6 shadow-lg shadow-pink-100/40">
            <p className="text-sm text-gray-400">
              Service Price
            </p>

            <h2 className="mt-2 text-3xl font-bold text-[#a83d61]">
              ৳{Number(service.price).toLocaleString("en-BD")}
            </h2>

            <div className="my-6 border-t border-gray-100" />

            <h3 className="text-xl font-bold text-gray-900">
              Request a Booking
            </h3>

            {!session ? (
              <div className="mt-5 rounded-xl bg-pink-50 p-5 text-center">
                <p className="text-sm leading-6 text-gray-600">
                  Please sign in to request this wedding service.
                </p>

                <Link
                  href="/sign-in"
                  className="mt-4 block rounded-xl bg-[#a83d61] px-5 py-3 text-center font-semibold text-white transition hover:bg-[#842d4d]"
                >
                  Sign In to Book
                </Link>
              </div>
            ) : isOwnService ? (
              <div className="mt-5 rounded-xl bg-amber-50 p-5 text-sm leading-6 text-amber-800">
                You cannot book your own service.
              </div>
            ) : !isCustomer ? (
              <div className="mt-5 rounded-xl bg-amber-50 p-5 text-sm leading-6 text-amber-800">
                Only customer accounts can submit booking requests.
              </div>
            ) : (
              <form
                onSubmit={handleBooking}
                className="mt-5 space-y-5"
              >
                {/* Event Date */}
                <div>
                  <label
                    htmlFor="eventDate"
                    className="mb-2 block text-sm font-semibold text-gray-700"
                  >
                    Event Date
                  </label>

                  <div className="relative">
                    <CalendarDays className="absolute left-3 top-3.5 h-5 w-5 text-gray-400" />

                    <input
                      id="eventDate"
                      type="date"
                      min={today}
                      value={eventDate}
                      onChange={(e) => setEventDate(e.target.value)}
                      required
                      className="w-full rounded-xl border border-gray-200 py-3 pl-11 pr-3 text-sm text-gray-700 outline-none focus:border-pink-400"
                    />
                  </div>
                </div>

                {/* Event Location */}
                <div>
                  <label
                    htmlFor="eventLocation"
                    className="mb-2 block text-sm font-semibold text-gray-700"
                  >
                    Event Location
                  </label>

                  <input
                    id="eventLocation"
                    type="text"
                    value={eventLocation}
                    onChange={(e) => setEventLocation(e.target.value)}
                    placeholder="Enter event location"
                    required
                    maxLength={200}
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-pink-400"
                  />
                </div>

                {/* Additional Message */}
                <div>
                  <label
                    htmlFor="message"
                    className="mb-2 block text-sm font-semibold text-gray-700"
                  >
                    Additional Message
                  </label>

                  <textarea
                    id="message"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell the vendor about your requirements..."
                    rows={4}
                    maxLength={1000}
                    className="w-full resize-none rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-pink-400"
                  />
                </div>

                {/* Booking Error */}
                {bookingError && (
                  <div className="flex gap-2 rounded-xl bg-red-50 p-3 text-sm text-red-600">
                    <AlertCircle className="h-5 w-5 shrink-0" />
                    {bookingError}
                  </div>
                )}

                {/* Booking Success */}
                {successMessage && (
                  <div className="flex gap-2 rounded-xl bg-green-50 p-3 text-sm text-green-700">
                    <CheckCircle2 className="h-5 w-5 shrink-0" />
                    {successMessage}
                  </div>
                )}

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={submitting}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#a83d61] px-5 py-3.5 font-semibold text-white transition hover:bg-[#842d4d] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-5 w-5 animate-spin" />
                      Submitting...
                    </>
                  ) : (
                    <>
                      <Send className="h-5 w-5" />
                      Submit Booking Request
                    </>
                  )}
                </button>

                <p className="text-center text-xs leading-5 text-gray-400">
                  Your booking request will be sent to the vendor for review.
                </p>
              </form>
            )}
          </div>
        </aside>
      </section>
    </main>
  );
}

// Suspense Wrapper
export default function ServiceDetailsPage() {
  return (
    <Suspense
      fallback={
        <main className="flex min-h-screen items-center justify-center bg-[#fffaf9]">
          <div className="text-center">
            <Loader2 className="mx-auto h-10 w-10 animate-spin text-[#a83d61]" />
            <p className="mt-4 text-sm text-gray-500">
              Loading service details...
            </p>
          </div>
        </main>
      }
    >
      <ServiceDetailsContent />
    </Suspense>
  );
}
