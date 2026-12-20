
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

interface SubscriptionData {
  plan?: string;
  expiresAt?: string | null;
}

export default function SubscriptionSuccessPage() {
  const [loading, setLoading] = useState(true);
  const [subscription, setSubscription] =
    useState<SubscriptionData | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    const verifySubscription = async () => {
      try {
        if (!API_URL) {
          throw new Error("Backend URL is missing.");
        }

        const response = await fetch(
          `${API_URL.replace(/\/$/, "")}/api/subscriptions/me`,
          { credentials: "include", cache: "no-store" }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(
            data.message || "Could not verify subscription."
          );
        }

        if (!cancelled) {
          setSubscription(data);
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

    void verifySubscription();

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <main className="flex min-h-screen items-center justify-center bg-rose-50/50 p-5">
      <div className="w-full max-w-lg rounded-2xl bg-white p-8 text-center shadow-lg">
        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-3xl text-green-600">
          ✓
        </div>

        <h1 className="text-2xl font-bold text-gray-900">
          Payment Submitted!
        </h1>

        <p className="mt-3 text-gray-600">
          Thank you for choosing WedPlan Premium.
        </p>

        {loading ? (
          <p className="mt-6 text-sm text-gray-500">
            Verifying your subscription...
          </p>
        ) : error ? (
          <p className="mt-6 rounded-lg bg-red-50 p-3 text-sm text-red-600">
            {error}
          </p>
        ) : subscription?.plan === "premium" ? (
          <div className="mt-6 rounded-lg bg-green-50 p-4">
            <p className="font-semibold text-green-700">
              Your Premium subscription is active!
            </p>
            {subscription.expiresAt && (
              <p className="mt-2 text-sm text-gray-600">
                Expires:{" "}
                {new Date(subscription.expiresAt).toLocaleDateString()}
              </p>
            )}
          </div>
        ) : (
          <p className="mt-6 rounded-lg bg-yellow-50 p-4 text-sm text-yellow-800">
            Your payment is being verified. Premium access will
            become available after Stripe webhook confirmation.
            Please check your subscription again shortly.
          </p>
        )}

        <div className="mt-7 flex flex-col gap-3">
          <Link
            href="/vendor/dashboard/premium"
            className="rounded-lg bg-rose-600 px-5 py-3 font-medium text-white hover:bg-rose-700"
          >
            View Premium Plan
          </Link>

          <Link
            href="/vendor/dashboard"
            className="rounded-lg border px-5 py-3 font-medium text-gray-700 hover:bg-gray-50"
          >
            Back to Dashboard
          </Link>
        </div>
      </div>
    </main>
  );
}
