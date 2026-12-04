
"use client";

import Link from "next/link";
import {
  Plus,
  BriefcaseBusiness,
  Search,
  Filter,
  Clock,
  CheckCircle2,
  AlertCircle,
  ArrowLeft,
} from "lucide-react";

export default function VendorServicesPage() {
  const serviceLimit = 3;
  const activeServices = 0;

  return (
    <main className="min-h-screen bg-rose-50/40">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <Link
            href="/vendor/dashboard"
            className="mb-5 inline-flex items-center gap-2 text-sm font-medium text-gray-500 transition hover:text-rose-600"
          >
            <ArrowLeft size={17} />
            Back to Dashboard
          </Link>

          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <p className="text-sm font-semibold text-rose-500">
                Vendor Dashboard
              </p>
              <h1 className="mt-1 text-3xl font-bold text-gray-900">
                My Services
              </h1>
              <p className="mt-2 text-sm text-gray-500">
                Create and manage your wedding services.
              </p>
            </div>

            <Link
              href="/vendor/dashboard/services/add"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-rose-500 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-rose-600"
            >
              <Plus size={19} />
              Add New Service
            </Link>
          </div>
        </div>

        {/* Service Limit */}
        <div className="mb-7 rounded-2xl border border-rose-100 bg-white p-5 shadow-sm">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-bold text-gray-900">Your Free Plan</h2>
              <p className="mt-1 text-sm text-gray-500">
                You can publish up to 3 active services with your current plan.
              </p>
            </div>

            <div className="text-left sm:text-right">
              <p className="text-2xl font-bold text-rose-600">
                {activeServices}/{serviceLimit}
              </p>
              <p className="text-xs text-gray-500">Active Services</p>
            </div>
          </div>

          <div className="mt-4 h-2 overflow-hidden rounded-full bg-rose-100">
            <div
              className="h-full rounded-full bg-rose-500"
              style={{
                width: `${(activeServices / serviceLimit) * 100}%`,
              }}
            />
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs text-gray-500">
              {serviceLimit - activeServices} service slots remaining
            </p>
            <Link
              href="/vendor/dashboard/premium"
              className="text-sm font-semibold text-rose-600 hover:underline"
            >
              Upgrade to Premium
            </Link>
          </div>
        </div>

        {/* Filters */}
        <div className="mb-6 flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Search
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              type="search"
              placeholder="Search your services..."
              className="w-full rounded-xl border border-rose-100 bg-white py-3 pl-11 pr-4 text-sm outline-none transition focus:border-rose-400"
            />
          </div>

          <button
            type="button"
            disabled
            className="inline-flex cursor-not-allowed items-center justify-center gap-2 rounded-xl border border-rose-100 bg-white px-5 py-3 text-sm font-medium text-gray-500 opacity-70"
          >
            <Filter size={17} />
            All Services
          </button>
        </div>

        {/* Services List */}
        <div className="rounded-2xl border border-rose-100 bg-white p-6 shadow-sm sm:p-8">
          <div className="flex items-center justify-between border-b border-gray-100 pb-5">
            <div>
              <h2 className="text-lg font-bold text-gray-900">
                All Services
              </h2>
              <p className="mt-1 text-sm text-gray-500">
                Manage all your published services.
              </p>
            </div>

            <span className="rounded-full bg-rose-50 px-3 py-1 text-xs font-semibold text-rose-600">
              0 Services
            </span>
          </div>

          <div className="py-14 text-center">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl bg-rose-50">
              <BriefcaseBusiness size={34} className="text-rose-400" />
            </div>

            <h3 className="mt-5 text-xl font-bold text-gray-900">
              No Services Added Yet
            </h3>

            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-gray-500">
              You haven't created any wedding services. Add your first service
              to introduce your business to customers.
            </p>

            <Link
              href="/vendor/dashboard/services/add"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-rose-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-rose-600"
            >
              <Plus size={18} />
              Create Your First Service
            </Link>
          </div>
        </div>

        {/* Service Status Information */}
        <div className="mt-7 grid gap-4 sm:grid-cols-3">
          <div className="flex items-center gap-3 rounded-xl border border-amber-100 bg-white p-4">
            <Clock className="shrink-0 text-amber-500" size={21} />
            <div>
              <p className="text-sm font-semibold text-gray-800">Pending</p>
              <p className="text-xs text-gray-500">Waiting for admin review</p>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-xl border border-green-100 bg-white p-4">
            <CheckCircle2 className="shrink-0 text-green-500" size={21} />
            <div>
              <p className="text-sm font-semibold text-gray-800">Approved</p>
              <p className="text-xs text-gray-500">Visible to customers</p>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-xl border border-red-100 bg-white p-4">
            <AlertCircle className="shrink-0 text-red-500" size={21} />
            <div>
              <p className="text-sm font-semibold text-gray-800">Rejected</p>
              <p className="text-xs text-gray-500">Needs your attention</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
