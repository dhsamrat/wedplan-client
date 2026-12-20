
"use client";

import { useCallback, useEffect, useState } from "react";
import {
  Mail,
  MailOpen,
  Trash2,
  Search,
  RefreshCw,
  MessageSquare,
  Loader2,
  CheckCircle,
  Clock,
  User,
  Calendar,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const apiUrl =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

interface ContactMessage {
  _id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  status: "read" | "unread";
  createdAt: string;
}

interface Pagination {
  currentPage: number;
  totalPages: number;
  totalMessages: number;
  limit: number;
}

export default function AdminContactMessagesPage() {
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState<Pagination>({
    currentPage: 1,
    totalPages: 1,
    totalMessages: 0,
    limit: 10,
  });
  const [error, setError] = useState("");
  const [actionLoading, setActionLoading] = useState<string | null>(null);
  const [success, setSuccess] = useState("");

  const fetchMessages = useCallback(async () => {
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

      if (status !== "all") {
        params.set("status", status);
      }

      const response = await fetch(
        `${apiUrl}/api/admin/contact-messages?${params.toString()}`,
        {
          credentials: "include",
          cache: "no-store",
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Failed to load messages.");
      }

      setMessages(data.messages || []);
      setPagination(
        data.pagination || {
          currentPage: 1,
          totalPages: 1,
          totalMessages: 0,
          limit: 10,
        }
      );
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  }, [page, search, status]);

  useEffect(() => {
    const timer = setTimeout(() => {
      void fetchMessages();
    }, 300);

    return () => clearTimeout(timer);
  }, [fetchMessages]);

  const updateStatus = async (
    id: string,
    newStatus: "read" | "unread"
  ) => {
    try {
      setActionLoading(id);
      setSuccess("");
      setError("");

      const response = await fetch(
        `${apiUrl}/api/admin/contact-messages/${id}/status`,
        {
          method: "PATCH",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ status: newStatus }),
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Failed to update message.");
      }

      setSuccess(data.message);
      await fetchMessages();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Failed to update message."
      );
    } finally {
      setActionLoading(null);
    }
  };

  const deleteMessage = async (id: string) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this message?"
    );

    if (!confirmed) return;

    try {
      setActionLoading(id);
      setSuccess("");
      setError("");

      const response = await fetch(
        `${apiUrl}/api/admin/contact-messages/${id}`,
        {
          method: "DELETE",
          credentials: "include",
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Failed to delete message.");
      }

      setSuccess(data.message);
      await fetchMessages();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Failed to delete message."
      );
    } finally {
      setActionLoading(null);
    }
  };

  const unreadCount = messages.filter(
    (message) => message.status === "unread"
  ).length;

  return (
    <div className="space-y-6 p-4 md:p-6 lg:p-8">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="mb-2 flex items-center gap-2 text-sm text-rose-600">
            <MessageSquare size={17} />
            Admin Management
          </div>

          <h1 className="text-2xl font-bold text-gray-900 md:text-3xl">
            Contact Messages
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Manage and respond to messages submitted through the contact form.
          </p>
        </div>

        <button
          onClick={() => void fetchMessages()}
          disabled={loading}
          className="flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 transition hover:bg-gray-50 disabled:opacity-50"
        >
          <RefreshCw
            size={16}
            className={loading ? "animate-spin" : ""}
          />
          Refresh
        </button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Total Messages</p>
              <h2 className="mt-2 text-3xl font-bold text-gray-900">
                {pagination.totalMessages}
              </h2>
            </div>
            <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
              <Mail size={24} />
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">
                Unread (Current Page)
              </p>
              <h2 className="mt-2 text-3xl font-bold text-gray-900">
                {unreadCount}
              </h2>
            </div>
            <div className="rounded-xl bg-amber-50 p-3 text-amber-600">
              <MailOpen size={24} />
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Current Page</p>
              <h2 className="mt-2 text-3xl font-bold text-gray-900">
                {pagination.currentPage} / {pagination.totalPages}
              </h2>
            </div>
            <div className="rounded-xl bg-emerald-50 p-3 text-emerald-600">
              <MessageSquare size={24} />
            </div>
          </div>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="flex flex-col gap-3 rounded-2xl border border-gray-100 bg-white p-4 shadow-sm sm:flex-row">
        <div className="relative flex-1">
          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          />
          <input
            type="text"
            value={search}
            onChange={(event) => {
              setSearch(event.target.value);
              setPage(1);
            }}
            placeholder="Search name, email or subject..."
            className="w-full rounded-xl border border-gray-200 py-3 pl-10 pr-4 text-sm outline-none transition focus:border-rose-400 focus:ring-2 focus:ring-rose-100"
          />
        </div>

        <select
          value={status}
          onChange={(event) => {
            setStatus(event.target.value);
            setPage(1);
          }}
          className="rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-rose-400"
        >
          <option value="all">All Messages</option>
          <option value="unread">Unread</option>
          <option value="read">Read</option>
        </select>
      </div>

      {/* Alerts */}
      {success && (
        <div className="flex items-center gap-2 rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-700">
          <CheckCircle size={18} />
          {success}
        </div>
      )}

      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          {error}
        </div>
      )}

      {/* Messages */}
      <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
        <div className="border-b border-gray-100 px-5 py-4">
          <h2 className="font-bold text-gray-900">
            All Messages
          </h2>
        </div>

        {loading ? (
          <div className="flex min-h-64 flex-col items-center justify-center gap-3">
            <Loader2 size={30} className="animate-spin text-rose-500" />
            <p className="text-sm text-gray-500">
              Loading messages...
            </p>
          </div>
        ) : messages.length === 0 ? (
          <div className="flex min-h-64 flex-col items-center justify-center px-4 text-center">
            <div className="mb-3 rounded-full bg-gray-100 p-4">
              <Mail size={30} className="text-gray-400" />
            </div>
            <h3 className="font-semibold text-gray-800">
              No messages found
            </h3>
            <p className="mt-1 text-sm text-gray-500">
              Contact messages will appear here when submitted.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-gray-100">
            {messages.map((message) => (
              <div
                key={message._id}
                className="p-5 transition hover:bg-gray-50/70"
              >
                <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                  <div className="min-w-0 flex-1">
                    <div className="mb-3 flex flex-wrap items-center gap-2">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${
                          message.status === "read"
                            ? "bg-green-50 text-green-700"
                            : "bg-amber-50 text-amber-700"
                        }`}
                      >
                        {message.status === "read" ? "Read" : "Unread"}
                      </span>

                      <span className="flex items-center gap-1 text-xs text-gray-400">
                        <Calendar size={13} />
                        {new Date(message.createdAt).toLocaleString()}
                      </span>
                    </div>

                    <h3 className="break-words text-lg font-bold text-gray-900">
                      {message.subject}
                    </h3>

                    <div className="mt-2 flex flex-wrap gap-x-5 gap-y-2 text-sm text-gray-500">
                      <span className="flex items-center gap-1.5">
                        <User size={15} />
                        {message.name}
                      </span>

                      <a
                        href={`mailto:${message.email}`}
                        className="break-all text-rose-600 hover:underline"
                      >
                        {message.email}
                      </a>
                    </div>

                    <p className="mt-4 whitespace-pre-wrap break-words text-sm leading-7 text-gray-600">
                      {message.message}
                    </p>
                  </div>

                  <div className="flex shrink-0 flex-wrap items-center gap-2">
                    <button
                      onClick={() =>
                        void updateStatus(
                          message._id,
                          message.status === "read" ? "unread" : "read"
                        )
                      }
                      disabled={actionLoading === message._id}
                      className="flex items-center gap-2 rounded-lg border border-blue-200 bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-700 transition hover:bg-blue-100 disabled:opacity-50"
                    >
                      {message.status === "read" ? (
                        <Mail size={15} />
                      ) : (
                        <MailOpen size={15} />
                      )}
                      Mark as {message.status === "read" ? "Unread" : "Read"}
                    </button>

                    <button
                      onClick={() => void deleteMessage(message._id)}
                      disabled={actionLoading === message._id}
                      className="flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-semibold text-red-600 transition hover:bg-red-100 disabled:opacity-50"
                    >
                      {actionLoading === message._id ? (
                        <Loader2 size={15} className="animate-spin" />
                      ) : (
                        <Trash2 size={15} />
                      )}
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Pagination */}
        {!loading && pagination.totalPages > 1 && (
          <div className="flex flex-col items-center justify-between gap-3 border-t border-gray-100 px-5 py-4 sm:flex-row">
            <p className="text-xs text-gray-500">
              Page {pagination.currentPage} of {pagination.totalPages}
            </p>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setPage((previous) => Math.max(1, previous - 1))}
                disabled={page <= 1}
                className="rounded-lg border border-gray-200 p-2 text-gray-600 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
                aria-label="Previous page"
              >
                <ChevronLeft size={18} />
              </button>

              <button
                onClick={() =>
                  setPage((previous) =>
                    Math.min(pagination.totalPages, previous + 1)
                  )
                }
                disabled={page >= pagination.totalPages}
                className="rounded-lg border border-gray-200 p-2 text-gray-600 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
                aria-label="Next page"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        )}
      </div>

      <p className="flex items-center gap-2 text-xs text-gray-400">
        <Clock size={14} />
        Messages are stored securely in the WedPlan database.
      </p>
    </div>
  );
}
