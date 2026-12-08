
"use client";

import Link from "next/link";
import {
  Check,
  Crown,
  Heart,
  Sparkles,
  ArrowLeft,
  BriefcaseBusiness,
  Image as ImageIcon,
  TrendingUp,
  Headset,
  ShieldCheck,
} from "lucide-react";

const features = [
  {
    name: "Active Services",
    free: "Up to 3",
    premium: "Unlimited",
  },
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

export default function VendorPremiumPage() {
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

        {/* Header */}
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

        {/* Plan Cards */}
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
              Start your wedding service business with essential
              tools and features.
            </p>

            <div className="mb-7 space-y-4">
              <div className="flex items-center gap-3 text-sm text-gray-700">
                <Check size={18} className="text-green-500" />
                Up to 3 active services
              </div>

              <div className="flex items-center gap-3 text-sm text-gray-700">
                <Check size={18} className="text-green-500" />
                Basic service listings
              </div>

              <div className="flex items-center gap-3 text-sm text-gray-700">
                <Check size={18} className="text-green-500" />
                Manage booking requests
              </div>

              <div className="flex items-center gap-3 text-sm text-gray-700">
                <Check size={18} className="text-green-500" />
                Vendor dashboard
              </div>
            </div>

            <div className="rounded-xl border border-gray-200 bg-gray-50 py-3 text-center text-sm font-semibold text-gray-600">
              Free Plan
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
                / month
              </span>
            </div>

            <p className="mb-6 text-sm leading-6 text-gray-500">
              Unlock advanced opportunities and grow your business
              with premium visibility.
            </p>

            <div className="mb-7 space-y-4">
              <div className="flex items-center gap-3 text-sm text-gray-700">
                <Check size={18} className="text-green-500" />
                Unlimited active services
              </div>

              <div className="flex items-center gap-3 text-sm text-gray-700">
                <Check size={18} className="text-green-500" />
                Priority service promotion
              </div>

              <div className="flex items-center gap-3 text-sm text-gray-700">
                <Check size={18} className="text-green-500" />
                Exclusive Premium badge
              </div>

              <div className="flex items-center gap-3 text-sm text-gray-700">
                <Check size={18} className="text-green-500" />
                Priority customer support
              </div>

              <div className="flex items-center gap-3 text-sm text-gray-700">
                <Check size={18} className="text-green-500" />
                All Free Plan features
              </div>
            </div>

            <button
              type="button"
              disabled
              className="flex w-full cursor-not-allowed items-center justify-center gap-2 rounded-xl bg-rose-500 px-5 py-3 font-semibold text-white opacity-70"
            >
              <Sparkles size={18} />
              Payment Coming Soon
            </button>

            <p className="mt-3 text-center text-xs text-gray-400">
              Stripe Checkout will be connected in the next step.
            </p>
          </div>
        </div>

        {/* Comparison */}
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
          {[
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
          ].map((item) => {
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
          WedPlan membership plans and payment integration.
        </p>
      </div>
    </div>
  );
}
