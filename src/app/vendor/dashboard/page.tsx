
"use client";

import Link from "next/link";
import {
  LayoutDashboard,
  BriefcaseBusiness,
  CalendarCheck,
  Crown,
  Settings,
  Plus,
  ArrowUpRight,
  Clock,
  CheckCircle2,
  XCircle,
  Heart,
} from "lucide-react";

const stats = [
  {
    title: "Total Services",
    value: "0",
    description: "Services published",
    icon: BriefcaseBusiness,
  },
  {
    title: "Total Bookings",
    value: "0",
    description: "Customer requests",
    icon: CalendarCheck,
  },
  {
    title: "Pending Bookings",
    value: "0",
    description: "Waiting for response",
    icon: Clock,
  },
  {
    title: "Completed Bookings",
    value: "0",
    description: "Successfully completed",
    icon: CheckCircle2,
  },
];

const menuItems = [
  {
    label: "Overview",
    href: "/vendor/dashboard",
    icon: LayoutDashboard,
  },
  {
    label: "My Services",
    href: "/vendor/dashboard/services",
    icon: BriefcaseBusiness,
  },
  {
    label: "Bookings",
    href: "/vendor/dashboard/bookings",
    icon: CalendarCheck,
  },
  {
    label: "Premium Plan",
    href: "/vendor/dashboard/premium",
    icon: Crown,
  },
  {
    label: "Profile Settings",
    href: "/vendor/dashboard/profile",
    icon: Settings,
  },
];

export default function VendorDashboardPage() {
  return (
    <main className="min-h-screen bg-rose-50/40">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[250px_1fr]">
          {/* Sidebar */}
          <aside className="h-fit rounded-2xl border border-rose-100 bg-white p-5 shadow-sm">
            <div className="mb-7 flex items-center gap-2">
              <div className="rounded-xl bg-rose-100 p-2 text-rose-600">
                <Heart size={22} />
              </div>
              <div>
                <h2 className="font-bold text-gray-900">Vendor Panel</h2>
                <p className="text-xs text-gray-500">Manage your business</p>
              </div>
            </div>

            <nav className="space-y-2">
              {menuItems.map((item, index) => {
                const Icon = item.icon;
                const active = index === 0;

                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
                      active
                        ? "bg-rose-500 text-white"
                        : "text-gray-600 hover:bg-rose-50 hover:text-rose-600"
                    }`}
                  >
                    <Icon size={18} />
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </aside>

          {/* Main Content */}
          <section className="space-y-7">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <p className="text-sm font-medium text-rose-500">
                  Vendor Dashboard
                </p>
                <h1 className="mt-1 text-3xl font-bold text-gray-900">
                  Welcome Back!
                </h1>
                <p className="mt-2 text-sm text-gray-500">
                  Manage your wedding services and customer bookings.
                </p>
              </div>

              <Link
                href="/vendor/dashboard/services"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-rose-500 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-rose-600"
              >
                <Plus size={18} />
                Add New Service
              </Link>
            </div>

            {/* Statistics */}
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {stats.map((stat) => {
                const Icon = stat.icon;

                return (
                  <div
                    key={stat.title}
                    className="rounded-2xl border border-rose-100 bg-white p-5 shadow-sm"
                  >
                    <div className="flex items-center justify-between">
                      <div className="rounded-xl bg-rose-50 p-3 text-rose-500">
                        <Icon size={21} />
                      </div>
                      <ArrowUpRight size={18} className="text-gray-400" />
                    </div>

                    <p className="mt-5 text-sm text-gray-500">{stat.title}</p>
                    <h3 className="mt-1 text-3xl font-bold text-gray-900">
                      {stat.value}
                    </h3>
                    <p className="mt-1 text-xs text-gray-400">
                      {stat.description}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Getting Started */}
            <div className="rounded-2xl border border-rose-100 bg-white p-6 shadow-sm sm:p-8">
              <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
                <div>
                  <span className="inline-flex rounded-full bg-rose-100 px-3 py-1 text-xs font-semibold text-rose-600">
                    Getting Started
                  </span>

                  <h2 className="mt-4 text-xl font-bold text-gray-900">
                    Grow Your Wedding Business
                  </h2>

                  <p className="mt-2 max-w-xl text-sm leading-6 text-gray-500">
                    Create your vendor profile and publish your first wedding
                    service to start receiving customer bookings.
                  </p>
                </div>

                <div className="rounded-2xl bg-rose-50 p-5 text-center">
                  <Crown size={30} className="mx-auto text-rose-500" />
                  <p className="mt-2 font-semibold text-gray-900">
                    Free Plan
                  </p>
                  <p className="mt-1 text-xs text-gray-500">
                    Up to 3 active services
                  </p>
                  <Link
                    href="/vendor/dashboard/premium"
                    className="mt-3 inline-block text-sm font-semibold text-rose-600 hover:underline"
                  >
                    Explore Premium
                  </Link>
                </div>
              </div>

              <div className="mt-7 grid gap-4 border-t border-gray-100 pt-6 sm:grid-cols-2">
                <Link
                  href="/vendor/dashboard/services"
                  className="flex items-center justify-between rounded-xl border border-rose-100 p-4 transition hover:border-rose-300 hover:bg-rose-50"
                >
                  <div className="flex items-center gap-3">
                    <BriefcaseBusiness className="text-rose-500" />
                    <div>
                      <p className="text-sm font-semibold text-gray-900">
                        Create a Service
                      </p>
                      <p className="text-xs text-gray-500">
                        Publish your first service
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight size={18} className="text-gray-400" />
                </Link>

                <Link
                  href="/vendor/dashboard/bookings"
                  className="flex items-center justify-between rounded-xl border border-rose-100 p-4 transition hover:border-rose-300 hover:bg-rose-50"
                >
                  <div className="flex items-center gap-3">
                    <CalendarCheck className="text-rose-500" />
                    <div>
                      <p className="text-sm font-semibold text-gray-900">
                        Manage Bookings
                      </p>
                      <p className="text-xs text-gray-500">
                        Review customer requests
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight size={18} className="text-gray-400" />
                </Link>
              </div>
            </div>

            {/* Recent Bookings */}
            <div className="rounded-2xl border border-rose-100 bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <h2 className="text-lg font-bold text-gray-900">
                    Recent Bookings
                  </h2>
                  <p className="mt-1 text-sm text-gray-500">
                    Your latest customer requests
                  </p>
                </div>
                <Link
                  href="/vendor/dashboard/bookings"
                  className="text-sm font-semibold text-rose-600 hover:underline"
                >
                  View All
                </Link>
              </div>

              <div className="py-12 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-rose-50">
                  <CalendarCheck size={25} className="text-rose-400" />
                </div>
                <h3 className="mt-4 font-semibold text-gray-800">
                  No bookings yet
                </h3>
                <p className="mt-2 text-sm text-gray-500">
                  Your customer booking requests will appear here.
                </p>
              </div>
            </div>

            {/* Account Status */}
            <div className="flex items-center gap-3 rounded-xl border border-amber-100 bg-amber-50 p-4">
              <XCircle size={20} className="shrink-0 text-amber-600" />
              <p className="text-sm text-amber-800">
                Your dashboard is ready. Complete your vendor profile to get
                started.
              </p>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
