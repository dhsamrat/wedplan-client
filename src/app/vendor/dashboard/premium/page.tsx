
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSession } from "@/lib/auth-client";
import {
  Check,
  Crown,
  Heart,
  Sparkles,
  ArrowLeft,
  BriefcaseBusiness,
  TrendingUp,
  Headset,
  ShieldCheck,
  LoaderCircle,
  ShieldAlert,
} from "lucide-react";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

const features = [
  { name: "Active Services", free: "Up to 3", premium: "Unlimited" },
  {
    name: "Service Listings",
    free: "Basic listing",
    premium: "Unlimited listings",
  },
  {
    name: "Service Promotion",
    free: "Not included",
    premium: "Priority promotion",
  },
  {
    name: "Premium Badge",
    free: "Not included",
    premium: "Included",
  },
  {
    name: "Customer Support",
    free: "Standard",
    premium: "Priority support",
  },
];

const benefits = [
  {
    icon: BriefcaseBusiness,
    title: "Unlimited Services",
    description: "Publish more services without the free plan limit.",
  },
  {
    icon: TrendingUp,
    title: "More Visibility",
    description: "Get priority promotion for your services.",
  },
  {
    icon: ShieldCheck,
    title: "Premium Badge",
    description: "Show customers your premium membership.",
  },
  {
    icon: Headset,
    title: "Priority Support",
    description: "Get priority assistance when you need help.",
  },
];

interface AccessResult {
  userId: string;
  blocked: boolean;
  error: string;
}

interface CheckoutResponse {
  checkoutUrl?: string;
  message?: string;
}

interface SubscriptionResult {
  userId: string;
  plan: string;
  expiresAt: string | null;
  error: string;
}

interface SubscriptionApiResponse {
  plan?: string;
  subscriptionPlan?: string;
  expiresAt?: string | null;
  subscriptionExpiresAt?: string | null;
  subscription?: {
    plan?: string;
    subscriptionPlan?: string;
    expiresAt?: string | null;
    subscriptionExpiresAt?: string | null;
  };
  data?: {
    plan?: string;
    subscriptionPlan?: string;
    expiresAt?: string | null;
    subscriptionExpiresAt?: string | null;
  };
  message?: string;
}

export default function VendorPremiumPage() {
  const { data: session, isPending: sessionLoading } = useSession();

  const [accessResult, setAccessResult] =
    useState<AccessResult | null>(null);

  const [subscriptionResult, setSubscriptionResult] =
    useState<SubscriptionResult | null>(null);

  const [checkoutLoading, setCheckoutLoading] = useState(false);
  const [checkoutError, setCheckoutError] = useState("");

  const userId = session?.user?.id;
  const isVendor = session?.user?.role === "vendor";

  // Loading states
  const accessLoading =
    sessionLoading ||
    (Boolean(userId) &&
      isVendor &&
      accessResult?.userId !== userId);

  const subscriptionLoading =
    Boolean(userId) &&
    isVendor &&
    subscriptionResult?.userId !== userId;

  const pageLoading = accessLoading || subscriptionLoading;

  // Account access status
  const isBlocked =
    accessResult !== null &&
    accessResult.userId === userId &&
    accessResult.blocked;

  const accessError =
    accessResult !== null &&
    accessResult.userId === userId
      ? accessResult.error
      : "";

  // Subscription status
  const currentSubscription =
    subscriptionResult?.userId === userId
      ? subscriptionResult
      : null;

  const isPremium =
    currentSubscription?.plan === "premium";

  const subscriptionExpiresAt =
    currentSubscription?.expiresAt ?? null;

  const subscriptionError =
    currentSubscription?.error ?? "";

  // Stripe Checkout
  const handleUpgrade = async () => {
    try {
      setCheckoutLoading(true);
      setCheckoutError("");

      const response = await fetch(
        `${API_URL.replace(/\/$/, "")}/api/subscriptions/checkout`,
        {
          method: "POST",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
        }
      );

      const responseText = await response.text();

      let data: CheckoutResponse = {};

      try {
        data = JSON.parse(responseText) as CheckoutResponse;
      } catch {
        throw new Error(
          `Server returned invalid JSON (HTTP ${response.status}). Check backend route and server logs.`
        );
      }

      if (!response.ok) {
        throw new Error(
          data.message ||
            `Checkout request failed (HTTP ${response.status}).`
        );
      }

      if (!data.checkoutUrl) {
        throw new Error(
          data.message ||
            "Stripe Checkout URL was not returned by the server."
        );
      }

      window.location.assign(data.checkoutUrl);
    } catch (error) {
      console.error("Stripe Checkout Error:", error);

      setCheckoutError(
        error instanceof Error
          ? error.message
          : "Payment could not be started. Please try again."
      );

      setCheckoutLoading(false);
    }
  };

  // Verify vendor access
  useEffect(() => {
    if (sessionLoading || !userId || !isVendor) {
      return;
    }

    let cancelled = false;

    const verifyAccess = async () => {
      try {
        const response = await fetch(
          `${API_URL.replace(/\/$/, "")}/api/services/my-services`,
          {
            credentials: "include",
            headers: {
              Accept: "application/json",
            },
          }
        );

        let data: { message?: string } = {};

        try {
          data = (await response.json()) as { message?: string };
        } catch {
          data = {};
        }

        if (cancelled) return;

        if (
          response.status === 403 &&
          /blocked/i.test(data.message || "")
        ) {
          setAccessResult({
            userId,
            blocked: true,
            error: "",
          });
          return;
        }

        if (response.status === 401) {
          setAccessResult({
            userId,
            blocked: false,
            error: "Please sign in again to continue.",
          });
          return;
        }

        if (!response.ok) {
          setAccessResult({
            userId,
            blocked: false,
            error:
              data.message ||
              "Unable to verify your account access.",
          });
          return;
        }

        setAccessResult({
          userId,
          blocked: false,
          error: "",
        });
      } catch {
        if (!cancelled) {
          setAccessResult({
            userId,
            blocked: false,
            error:
              "Unable to connect to the server. Please try again.",
          });
        }
      }
    };

    void verifyAccess();

    return () => {
      cancelled = true;
    };
  }, [sessionLoading, userId, isVendor]);

  // Fetch vendor subscription status
  useEffect(() => {
    if (sessionLoading || !userId || !isVendor) {
      return;
    }

    let cancelled = false;

    const fetchSubscription = async () => {
      try {
        const response = await fetch(
          `${API_URL.replace(/\/$/, "")}/api/subscriptions/me`,
          {
            method: "GET",
            credentials: "include",
            headers: {
              Accept: "application/json",
            },
            cache: "no-store",
          }
        );

        const responseText = await response.text();

        let result: SubscriptionApiResponse = {};

        try {
          result = JSON.parse(
            responseText
          ) as SubscriptionApiResponse;
        } catch {
          throw new Error(
            `Invalid subscription response (HTTP ${response.status}).`
          );
        }

        if (!response.ok) {
          throw new Error(
            result.message ||
              `Unable to load subscription (HTTP ${response.status}).`
          );
        }

        const subscription =
          result.subscription ?? result.data ?? result;

        const plan =
          subscription.plan ??
          subscription.subscriptionPlan ??
          "free";

        const expiresAt =
          subscription.expiresAt ??
          subscription.subscriptionExpiresAt ??
          null;

        if (!cancelled) {
          setSubscriptionResult({
            userId,
            plan: plan.toLowerCase(),
            expiresAt,
            error: "",
          });
        }
      } catch (error) {
        console.error("Subscription Fetch Error:", error);

        if (!cancelled) {
          setSubscriptionResult({
            userId,
            plan: "free",
            expiresAt: null,
            error:
              error instanceof Error
                ? error.message
                : "Unable to load subscription.",
          });
        }
      }
    };

    void fetchSubscription();

    return () => {
      cancelled = true;
    };
  }, [sessionLoading, userId, isVendor]);

  // Loading screen
  if (pageLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50">
        <div className="text-center">
          <LoaderCircle
            className="mx-auto animate-spin text-rose-500"
            size={38}
          />
          <p className="mt-3 text-sm text-gray-500">
            Verifying account and subscription...
          </p>
        </div>
      </div>
    );
  }

  // Vendor access check
  if (!session || !isVendor) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4">
        <div className="max-w-md rounded-2xl border bg-white p-8 text-center shadow-sm">
          <ShieldAlert
            className="mx-auto text-rose-500"
            size={42}
          />

          <h1 className="mt-4 text-2xl font-bold text-gray-900">
            Access Denied
          </h1>

          <p className="mt-2 text-gray-500">
            Please sign in with a vendor account to access this page.
          </p>

          <Link
            href="/"
            className="mt-6 inline-block rounded-xl bg-rose-500 px-6 py-3 font-semibold text-white hover:bg-rose-600"
          >
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  // Blocked account
  if (isBlocked) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4">
        <div className="max-w-md rounded-2xl border border-red-100 bg-white p-8 text-center shadow-sm">
          <ShieldAlert
            className="mx-auto text-red-500"
            size={48}
          />

          <h1 className="mt-4 text-2xl font-bold text-gray-900">
            Account Blocked
          </h1>

          <p className="mt-3 text-gray-600">
            Your account has been blocked. Please contact support
            for assistance.
          </p>

          <Link
            href="/"
            className="mt-6 inline-block rounded-xl bg-rose-500 px-6 py-3 font-semibold text-white hover:bg-rose-600"
          >
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  // Access verification error
  if (accessError) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4">
        <div className="max-w-md rounded-2xl border bg-white p-8 text-center shadow-sm">
          <ShieldAlert
            className="mx-auto text-amber-500"
            size={42}
          />

          <h1 className="mt-4 text-xl font-bold text-gray-900">
            Access Verification Failed
          </h1>

          <p className="mt-2 text-gray-500">
            {accessError}
          </p>

          <button
            onClick={() => window.location.reload()}
            className="mt-6 rounded-xl bg-rose-500 px-6 py-3 font-semibold text-white hover:bg-rose-600"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-10">
      <div className="mx-auto max-w-6xl">
        <Link
          href="/vendor/dashboard"
          className="mb-7 inline-flex items-center gap-2 text-sm font-medium text-gray-500 transition hover:text-rose-500"
        >
          <ArrowLeft size={17} />
          Back to Dashboard
        </Link>

        {/* Page Header */}
        <div className="mb-10 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-amber-100 text-amber-600">
            <Crown size={32} />
          </div>

          <p className="mb-2 flex items-center justify-center gap-2 text-sm font-semibold text-rose-500">
            <Heart size={15} />
            WedPlan Membership
          </p>

          <h1 className="text-3xl font-bold text-gray-900 sm:text-4xl">
            Grow Your Wedding Business
          </h1>

          <p className="mx-auto mt-3 max-w-2xl text-gray-500">
            Choose the right plan for your business and reach more
            customers with WedPlan.
          </p>
        </div>

        {/* Subscription error */}
        {subscriptionError && (
          <div className="mx-auto mb-6 max-w-4xl rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
            Unable to verify your subscription status:{" "}
            {subscriptionError}
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="ml-2 font-semibold underline"
            >
              Retry
            </button>
          </div>
        )}

        {/* Pricing Cards */}
        <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-2">
          {/* Free Plan */}
          <div className="rounded-2xl border border-gray-200 bg-white p-7 shadow-sm">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-xl font-bold text-gray-900">
                Free Plan
              </h2>

              <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold text-gray-600">
                Basic
              </span>
            </div>

            <div className="mb-6">
              <span className="text-4xl font-bold text-gray-900">
                ৳0
              </span>
              <span className="ml-2 text-sm text-gray-500">
                / forever
              </span>
            </div>

            <p className="mb-6 text-sm leading-6 text-gray-500">
              Start your wedding service business with essential tools
              and features.
            </p>

            <div className="mb-7 space-y-4">
              {[
                "Up to 3 active services",
                "Basic service listings",
                "Manage booking requests",
                "Vendor dashboard",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 text-sm text-gray-700"
                >
                  <Check size={18} className="text-green-500" />
                  {item}
                </div>
              ))}
            </div>

            <div
              className={`rounded-xl border py-3 text-center text-sm font-semibold ${
                isPremium
                  ? "border-gray-200 bg-gray-50 text-gray-500"
                  : "border-rose-200 bg-rose-50 text-rose-600"
              }`}
            >
              {isPremium ? "Previous Free Plan" : "Current Plan: Free"}
            </div>
          </div>

          {/* Premium Plan */}
          <div className="relative rounded-2xl border-2 border-rose-400 bg-white p-7 shadow-lg shadow-rose-100">
            <div className="absolute -top-3 right-6 rounded-full bg-rose-500 px-4 py-1 text-xs font-bold text-white">
              RECOMMENDED
            </div>

            <div className="mb-5 flex items-center justify-between">
              <h2 className="flex items-center gap-2 text-xl font-bold text-gray-900">
                <Crown className="text-amber-500" size={22} />
                Premium Plan
              </h2>

              <span className="rounded-full bg-rose-100 px-3 py-1 text-xs font-semibold text-rose-600">
                Pro
              </span>
            </div>

            <div className="mb-6">
              <span className="text-4xl font-bold text-gray-900">
                ৳999
              </span>

              <span className="ml-2 text-sm text-gray-500">
                / year
              </span>
            </div>

            <p className="mb-6 text-sm leading-6 text-gray-500">
              Unlock advanced opportunities and grow your business
              with premium visibility.
            </p>

            <div className="mb-7 space-y-4">
              {[
                "Unlimited active services",
                "Priority service promotion",
                "Exclusive Premium badge",
                "Priority customer support",
                "All Free Plan features",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 text-sm text-gray-700"
                >
                  <Check size={18} className="text-green-500" />
                  {item}
                </div>
              ))}
            </div>

            {/* Premium Active / Upgrade Button */}
            {isPremium ? (
              <div className="space-y-3">
                <div className="rounded-xl border border-green-200 bg-green-50 p-4 text-center">
                  <Crown
                    size={28}
                    className="mx-auto mb-2 text-green-600"
                  />

                  <h3 className="font-bold text-green-700">
                    Current Plan: Premium
                  </h3>

                  <p className="mt-1 text-sm text-green-600">
                    Your Premium membership is active.
                  </p>

                  {subscriptionExpiresAt && (
                    <p className="mt-2 text-xs text-green-700">
                      Expires on:{" "}
                      {new Date(
                        subscriptionExpiresAt
                      ).toLocaleDateString()}
                    </p>
                  )}
                </div>

                <div className="rounded-xl bg-green-100 py-3 text-center text-sm font-semibold text-green-700">
                  <Check size={17} className="mr-2 inline" />
                  Premium Activated
                </div>
              </div>
            ) : (
              <>
                <button
                  type="button"
                  onClick={handleUpgrade}
                  disabled={checkoutLoading || Boolean(subscriptionError)}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-rose-500 px-5 py-3 font-semibold text-white transition hover:bg-rose-600 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {checkoutLoading ? (
                    <>
                      <LoaderCircle
                        size={18}
                        className="animate-spin"
                      />
                      Redirecting to Stripe...
                    </>
                  ) : (
                    <>
                      <Sparkles size={18} />
                      Upgrade to Premium
                    </>
                  )}
                </button>

                <p className="mt-3 text-center text-xs text-gray-400">
                  Secure payment powered by Stripe.
                </p>
              </>
            )}
          </div>
        </div>

        {/* Compare Plans */}
        <div className="mt-12 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
          <div className="border-b border-gray-100 p-6">
            <h2 className="text-xl font-bold text-gray-900">
              Compare Plans
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              See what is included in each membership.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[550px] text-left">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-4 text-sm font-semibold text-gray-700">
                    Features
                  </th>

                  <th className="px-6 py-4 text-sm font-semibold text-gray-700">
                    Free
                  </th>

                  <th className="px-6 py-4 text-sm font-semibold text-rose-600">
                    Premium
                  </th>
                </tr>
              </thead>

              <tbody>
                {features.map((feature) => (
                  <tr
                    key={feature.name}
                    className="border-t border-gray-100"
                  >
                    <td className="px-6 py-4 text-sm font-medium text-gray-800">
                      {feature.name}
                    </td>

                    <td className="px-6 py-4 text-sm text-gray-500">
                      {feature.free}
                    </td>

                    <td className="px-6 py-4 text-sm font-semibold text-gray-800">
                      {feature.premium}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Benefits */}
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm"
              >
                <Icon className="mb-3 text-rose-500" size={25} />

                <h3 className="font-bold text-gray-900">
                  {item.title}
                </h3>

                <p className="mt-2 text-sm leading-6 text-gray-500">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>

        <p className="mt-8 text-center text-xs text-gray-400">
          WedPlan membership plans and secure Stripe payment integration.
        </p>
      </div>
    </div>
  );
}
