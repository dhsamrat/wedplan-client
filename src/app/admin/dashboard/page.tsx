
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Users,
  Store,
  UserRound,
  BriefcaseBusiness,
  Clock,
  CheckCircle,
  XCircle,
  ArrowRight,
  RefreshCw,
  CreditCard,
} from "lucide-react";
import { useSession } from "@/lib/auth-client";

interface Statistics {
  totalUsers: number;
  totalVendors: number;
  totalCustomers: number;
  totalServices: number;
  pendingServices: number;
  approvedServices: number;
  rejectedServices: number;
}

const initialStatistics: Statistics = {
  totalUsers: 0,
  totalVendors: 0,
  totalCustomers: 0,
  totalServices: 0,
  pendingServices: 0,
  approvedServices: 0,
  rejectedServices: 0,
};

export default function AdminDashboardPage() {
  const router = useRouter();
  const { data: session, isPending } = useSession();

  const [statistics, setStatistics] =
    useState<Statistics>(initialStatistics);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const apiUrl = process.env.NEXT_PUBLIC_API_URL;
  const isAdmin = session?.user?.role === "admin";

  useEffect(() => {
    if (isPending) return;

    if (!session) {
      router.replace("/sign-in");
      return;
    }

    if (session.user.role !== "admin") {
      router.replace("/");
    }
  }, [session, isPending, router]);

  const fetchStatistics = async () => {
    try {
      setLoading(true);
      setError("");

      if (!apiUrl) {
        throw new Error("Backend URL is missing.");
      }

      const response = await fetch(
        `${apiUrl.replace(/\/$/, "")}/api/admin/statistics`,
        { credentials: "include" }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Failed to load dashboard statistics."
        );
      }

      setStatistics(data.statistics);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!isPending && isAdmin) {
      void fetchStatistics();
    }
  }, [isPending, isAdmin]);

  const cards = [
    { title: "Total Users", value: statistics.totalUsers, icon: Users, color: "bg-blue-100 text-blue-600" },
    { title: "Total Vendors", value: statistics.totalVendors, icon: Store, color: "bg-purple-100 text-purple-600" },
    { title: "Total Customers", value: statistics.totalCustomers, icon: UserRound, color: "bg-indigo-100 text-indigo-600" },
    { title: "Total Services", value: statistics.totalServices, icon: BriefcaseBusiness, color: "bg-pink-100 text-pink-600" },
    { title: "Pending Services", value: statistics.pendingServices, icon: Clock, color: "bg-yellow-100 text-yellow-700" },
    { title: "Approved Services", value: statistics.approvedServices, icon: CheckCircle, color: "bg-green-100 text-green-600" },
    { title: "Rejected Services", value: statistics.rejectedServices, icon: XCircle, color: "bg-red-100 text-red-600" },
  ];

  const quickActions = [
    { title: "Manage Services", description: "Review, approve, reject or delete services.", href: "/admin/dashboard/services", icon: BriefcaseBusiness },
    { title: "Manage Users", description: "View, search, block and unblock users.", href: "/admin/dashboard/users", icon: Users },
    { title: "Transactions", description: "View and monitor platform payment transactions.", href: "/admin/dashboard/transactions", icon: CreditCard },
  ];

  if (isPending || !session || !isAdmin) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center bg-rose-50/40">
        <div className="text-center">
          <RefreshCw className="mx-auto animate-spin text-rose-600" size={30} />
          <p className="mt-3 text-gray-600">Checking admin access...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-rose-50/40 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-rose-500">
              WedPlan Administration
            </p>
            <h1 className="text-3xl font-bold text-gray-800">Admin Dashboard</h1>
            <p className="mt-2 text-gray-500">
              Monitor users and manage wedding services.
            </p>
          </div>

          <button
            onClick={fetchStatistics}
            disabled={loading}
            className="flex items-center justify-center gap-2 rounded-lg bg-rose-600 px-5 py-3 font-semibold text-white transition hover:bg-rose-700 disabled:opacity-50"
          >
            <RefreshCw size={18} className={loading ? "animate-spin" : ""} />
            {loading ? "Loading..." : "Refresh"}
          </button>
        </div>

        {error && (
          <div className="mb-6 rounded-lg border border-red-200 bg-red-50 p-4 text-red-700">
            {error}
          </div>
        )}

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {cards.map((card) => {
            const Icon = card.icon;
            return (
              <div key={card.title} className="rounded-xl border border-rose-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-500">{card.title}</p>
                    <h2 className="mt-3 text-3xl font-bold text-gray-800">
                      {loading ? "..." : card.value.toLocaleString()}
                    </h2>
                  </div>
                  <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${card.color}`}>
                    <Icon size={24} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-10 rounded-xl border border-rose-100 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-bold text-gray-800">Quick Actions</h2>
          <p className="mt-2 text-sm text-gray-500">
            Manage different sections of your admin dashboard.
          </p>

          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
            {quickActions.map((action) => {
              const Icon = action.icon;
              return (
                <Link key={action.href} href={action.href} className="group rounded-xl border border-rose-100 p-5 transition hover:-translate-y-1 hover:border-rose-300 hover:shadow-md">
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg bg-rose-100 text-rose-600">
                    <Icon size={22} />
                  </div>
                  <h3 className="font-bold text-gray-800">{action.title}</h3>
                  <p className="mt-2 text-sm text-gray-500">{action.description}</p>
                  <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-rose-600">
                    Open <ArrowRight size={16} className="transition group-hover:translate-x-1" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
