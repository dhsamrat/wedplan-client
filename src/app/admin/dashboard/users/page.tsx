
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
  Search,
  Users,
  ShieldCheck,
  ShieldBan,
  RefreshCw,
  ChevronLeft,
  ChevronRight,
  UserRound,
} from "lucide-react";

interface AdminUser {
  _id: string;
  name: string;
  email: string;
  image?: string;
  role: "admin" | "vendor" | "customer";
  isBlocked?: boolean;
  createdAt?: string;
}

interface Pagination {
  currentPage: number;
  limit: number;
  totalUsers: number;
  totalPages: number;
}

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export default function AdminUsersPage() {
  const [users, setUsers] = useState<AdminUser[]>([]);
  const [search, setSearch] = useState("");
  const [role, setRole] = useState("all");
  const [page, setPage] = useState(1);

  const [pagination, setPagination] = useState<Pagination>({
    currentPage: 1,
    limit: 10,
    totalUsers: 0,
    totalPages: 0,
  });

  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  // Load users from backend
  useEffect(() => {
    let cancelled = false;

    const loadUsers = async () => {
      try {
        setLoading(true);
        setError("");

        const params = new URLSearchParams({
          page: String(page),
          limit: "10",
        });

        if (search.trim()) {
          params.set("search", search.trim());
        }

        if (role !== "all") {
          params.set("role", role);
        }

        const response = await fetch(
          `${API_URL}/api/admin/users?${params.toString()}`,
          {
            method: "GET",
            credentials: "include",
          }
        );

        const data = await response.json();

        if (!response.ok || !data.success) {
          throw new Error(data.message || "Failed to load users.");
        }

        if (!cancelled) {
          setUsers(data.users || []);
          setPagination(
            data.pagination || {
              currentPage: 1,
              limit: 10,
              totalUsers: 0,
              totalPages: 0,
            }
          );
        }
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error
              ? err.message
              : "Something went wrong while loading users."
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    loadUsers();

    return () => {
      cancelled = true;
    };
  }, [page, search, role]);

  // Block or unblock a user
  const handleUserStatus = async (user: AdminUser) => {
    const action = user.isBlocked ? "unblock" : "block";

    try {
      setActionLoading(user._id);
      setMessage("");
      setError("");

      const response = await fetch(
        `${API_URL}/api/admin/users/${user._id}/${action}`,
        {
          method: "PATCH",
          credentials: "include",
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Failed to update user status.");
      }

      setMessage(data.message || "User status updated successfully.");

      // Reload the current user list
      const params = new URLSearchParams({
        page: String(page),
        limit: "10",
      });

      if (search.trim()) {
        params.set("search", search.trim());
      }

      if (role !== "all") {
        params.set("role", role);
      }

      const refreshResponse = await fetch(
        `${API_URL}/api/admin/users?${params.toString()}`,
        {
          credentials: "include",
        }
      );

      const refreshData = await refreshResponse.json();

      if (refreshResponse.ok && refreshData.success) {
        setUsers(refreshData.users || []);
        setPagination(refreshData.pagination);
      }
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Failed to update user status."
      );
    } finally {
      setActionLoading(null);
    }
  };

  const getRoleStyle = (userRole: string) => {
    switch (userRole) {
      case "admin":
        return "bg-purple-100 text-purple-700";
      case "vendor":
        return "bg-blue-100 text-blue-700";
      default:
        return "bg-pink-100 text-pink-700";
    }
  };

  return (
    <div className="min-h-screen bg-rose-50/40 p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl space-y-6">

        {/* Page Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-rose-500">
              Admin Dashboard
            </p>

            <h1 className="mt-1 text-3xl font-bold text-gray-900">
              Manage Users
            </h1>

            <p className="mt-2 text-sm text-gray-500">
              View, search, and manage all registered WedPlan users.
            </p>
          </div>

          <button
            onClick={() => {
              setPage(1);
              setSearch("");
              setRole("all");
            }}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-rose-200 bg-white px-4 py-3 text-sm font-semibold text-rose-600 transition hover:bg-rose-100"
          >
            <RefreshCw size={16} />
            Reset Filters
          </button>
        </div>

        {/* Total Users Card */}
        <div className="rounded-2xl border border-rose-100 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-rose-100 text-rose-600">
              <Users size={24} />
            </div>

            <div>
              <p className="text-sm font-medium text-gray-500">
                Total Registered Users
              </p>

              <h2 className="text-2xl font-bold text-gray-900">
                {pagination.totalUsers}
              </h2>
            </div>
          </div>
        </div>

        {/* Search and Filter */}
        <div className="rounded-2xl border border-rose-100 bg-white p-5 shadow-sm">
          <div className="grid gap-4 md:grid-cols-2">

            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Search Users
              </label>

              <div className="relative">
                <Search
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  type="text"
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    setPage(1);
                  }}
                  placeholder="Search by name or email..."
                  className="w-full rounded-xl border border-gray-200 py-3 pl-11 pr-4 text-sm outline-none transition focus:border-rose-400 focus:ring-2 focus:ring-rose-100"
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Filter by Role
              </label>

              <select
                value={role}
                onChange={(e) => {
                  setRole(e.target.value);
                  setPage(1);
                }}
                className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-rose-400 focus:ring-2 focus:ring-rose-100"
              >
                <option value="all">All Roles</option>
                <option value="admin">Admin</option>
                <option value="vendor">Vendor</option>
                <option value="customer">Customer</option>
              </select>
            </div>
          </div>
        </div>

        {/* Success Message */}
        {message && (
          <div className="rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm font-medium text-green-700">
            {message}
          </div>
        )}

        {/* Error Message */}
        {error && (
          <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-600">
            {error}
          </div>
        )}

        {/* Users Table */}
        <div className="overflow-hidden rounded-2xl border border-rose-100 bg-white shadow-sm">

          <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4">
            <div>
              <h2 className="text-lg font-bold text-gray-900">
                Registered Users
              </h2>

              <p className="mt-1 text-xs text-gray-500">
                Manage user account access and roles.
              </p>
            </div>

            <Users size={22} className="text-rose-500" />
          </div>

          {loading ? (
            <div className="flex min-h-64 items-center justify-center gap-3 text-sm text-gray-500">
              <RefreshCw size={20} className="animate-spin text-rose-500" />
              Loading users...
            </div>
          ) : users.length === 0 ? (
            <div className="flex min-h-64 flex-col items-center justify-center px-4 text-center">
              <UserRound size={40} className="text-gray-300" />

              <h3 className="mt-4 font-semibold text-gray-700">
                No users found
              </h3>

              <p className="mt-1 text-sm text-gray-500">
                Try changing your search or role filter.
              </p>
            </div>
          ) : (
            <>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[850px] text-left">
                  <thead className="bg-rose-50 text-xs uppercase tracking-wider text-gray-600">
                    <tr>
                      <th className="px-5 py-4">User</th>
                      <th className="px-5 py-4">Role</th>
                      <th className="px-5 py-4">Status</th>
                      <th className="px-5 py-4">Joined</th>
                      <th className="px-5 py-4 text-center">Action</th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-gray-100">
                    {users.map((user) => (
                      <tr
                        key={user._id}
                        className="transition hover:bg-rose-50/40"
                      >
                        {/* User Information */}
                        <td className="px-5 py-4">
                          <div className="flex items-center gap-3">
                            {user.image ? (
                              <Image
  src={user.image}
  alt={user.name || "User"}
  width={44}
  height={44}
  unoptimized
  className="h-11 w-11 rounded-full border border-gray-200 object-cover"
/>
                            ) : (
                              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-rose-100 text-rose-600">
                                <UserRound size={20} />
                              </div>
                            )}

                            <div>
                              <p className="font-semibold text-gray-800">
                                {user.name || "Unnamed User"}
                              </p>

                              <p className="mt-1 text-xs text-gray-500">
                                {user.email}
                              </p>
                            </div>
                          </div>
                        </td>

                        {/* Role */}
                        <td className="px-5 py-4">
                          <span
                            className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${getRoleStyle(user.role)}`}
                          >
                            {user.role}
                          </span>
                        </td>

                        {/* Account Status */}
                        <td className="px-5 py-4">
                          {user.isBlocked ? (
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-red-100 px-3 py-1 text-xs font-semibold text-red-700">
                              <ShieldBan size={13} />
                              Blocked
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
                              <ShieldCheck size={13} />
                              Active
                            </span>
                          )}
                        </td>

                        {/* Joined Date */}
                        <td className="px-5 py-4 text-sm text-gray-600">
                          {user.createdAt &&
                          !Number.isNaN(Date.parse(user.createdAt))
                            ? new Date(user.createdAt).toLocaleDateString()
                            : "N/A"}
                        </td>

                        {/* Actions */}
                        <td className="px-5 py-4 text-center">
                          {user.role === "admin" ? (
                            <span className="text-xs font-medium text-gray-400">
                              Protected
                            </span>
                          ) : (
                            <button
                              onClick={() => handleUserStatus(user)}
                              disabled={actionLoading === user._id}
                              className={`inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition disabled:cursor-not-allowed disabled:opacity-50 ${
                                user.isBlocked
                                  ? "bg-green-100 text-green-700 hover:bg-green-200"
                                  : "bg-red-100 text-red-700 hover:bg-red-200"
                              }`}
                            >
                              {actionLoading === user._id ? (
                                <RefreshCw
                                  size={14}
                                  className="animate-spin"
                                />
                              ) : user.isBlocked ? (
                                <ShieldCheck size={14} />
                              ) : (
                                <ShieldBan size={14} />
                              )}

                              {actionLoading === user._id
                                ? "Please wait..."
                                : user.isBlocked
                                  ? "Unblock"
                                  : "Block"}
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Pagination */}
              <div className="flex flex-col gap-3 border-t border-gray-100 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-sm text-gray-500">
                  Page {pagination.currentPage} of{" "}
                  {Math.max(pagination.totalPages, 1)} · Total{" "}
                  {pagination.totalUsers} users
                </p>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setPage((current) => current - 1)}
                    disabled={page <= 1 || loading}
                    className="inline-flex items-center gap-1 rounded-lg border border-gray-200 px-3 py-2 text-sm font-medium text-gray-600 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <ChevronLeft size={16} />
                    Previous
                  </button>

                  <button
                    onClick={() => setPage((current) => current + 1)}
                    disabled={
                      page >= pagination.totalPages || loading
                    }
                    className="inline-flex items-center gap-1 rounded-lg border border-gray-200 px-3 py-2 text-sm font-medium text-gray-600 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Next
                    <ChevronRight size={16} />
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
