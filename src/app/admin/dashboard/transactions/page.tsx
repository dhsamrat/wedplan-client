
"use client";

import { useEffect, useState } from "react";
import {
  CreditCard,
  Search,
  RefreshCw,
  Receipt,
  CalendarDays,
  User,
} from "lucide-react";

interface Transaction {
  _id: string;
  transactionId?: string;
  customerId?: string;
  customerName?: string;
  customerEmail?: string;
  amount?: number;
  currency?: string;
  status?: string;
  createdAt?: string;
  customer?: {
    name?: string;
    email?: string;
    image?: string;
  } | null;
}

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export default function AdminTransactionsPage() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchTransactions = async () => {
    try {
      setLoading(true);
      setError("");

      const params = new URLSearchParams({
        search,
        status,
        page: "1",
        limit: "50",
      });

      const response = await fetch(
        `${API_URL}/api/admin/transactions?${params.toString()}`,
        { credentials: "include" }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Failed to load transactions");
      }

      setTransactions(data.transactions || []);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      void fetchTransactions();
    }, 300);

    return () => clearTimeout(timer);
  }, [search, status]);

  const formatAmount = (amount?: number, currency?: string) => {
    if (typeof amount !== "number") return "N/A";

    return new Intl.NumberFormat("en-BD", {
      style: "currency",
      currency: (currency || "BDT").toUpperCase(),
      maximumFractionDigits: 2,
    }).format(amount);
  };

  const formatDate = (date?: string) => {
    if (!date) return "N/A";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) return "N/A";

    return parsedDate.toLocaleDateString("en-BD", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const getStatusStyle = (value?: string) => {
    switch (value?.toLowerCase()) {
      case "completed":
      case "success":
        return "bg-green-100 text-green-700";
      case "pending":
        return "bg-yellow-100 text-yellow-700";
      case "failed":
      case "cancelled":
        return "bg-red-100 text-red-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 md:text-3xl">
              Transactions
            </h1>
            <p className="mt-2 text-sm text-gray-500">
              View and monitor all platform payment transactions.
            </p>
          </div>

          <button
            onClick={fetchTransactions}
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-100 disabled:opacity-50"
          >
            <RefreshCw
              size={16}
              className={loading ? "animate-spin" : ""}
            />
            Refresh
          </button>
        </div>

        <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Total Transactions</p>
                <h2 className="mt-2 text-3xl font-bold text-gray-900">
                  {transactions.length}
                </h2>
              </div>
              <div className="rounded-xl bg-rose-50 p-3 text-rose-600">
                <CreditCard size={24} />
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Completed Payments</p>
                <h2 className="mt-2 text-3xl font-bold text-gray-900">
                  {
                    transactions.filter(
                      (item) =>
                        item.status?.toLowerCase() === "completed" ||
                        item.status?.toLowerCase() === "success"
                    ).length
                  }
                </h2>
              </div>
              <div className="rounded-xl bg-green-50 p-3 text-green-600">
                <Receipt size={24} />
              </div>
            </div>
          </div>
        </div>

        <div className="mb-6 flex flex-col gap-3 rounded-xl border border-gray-100 bg-white p-4 shadow-sm md:flex-row">
          <div className="relative flex-1">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              type="text"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search transaction or customer..."
              className="w-full rounded-lg border border-gray-200 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-rose-400"
            />
          </div>

          <select
            value={status}
            onChange={(event) => setStatus(event.target.value)}
            className="rounded-lg border border-gray-200 px-4 py-2.5 text-sm outline-none focus:border-rose-400"
          >
            <option value="">All Status</option>
            <option value="completed">Completed</option>
            <option value="pending">Pending</option>
            <option value="failed">Failed</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </div>

        <div className="overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[850px] text-left text-sm">
              <thead className="bg-gray-50 text-xs uppercase text-gray-500">
                <tr>
                  <th className="px-5 py-4">Transaction</th>
                  <th className="px-5 py-4">Customer</th>
                  <th className="px-5 py-4">Amount</th>
                  <th className="px-5 py-4">Status</th>
                  <th className="px-5 py-4">Date</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {loading ? (
                  <tr>
                    <td colSpan={5} className="px-5 py-12 text-center text-gray-500">
                      Loading transactions...
                    </td>
                  </tr>
                ) : error ? (
                  <tr>
                    <td colSpan={5} className="px-5 py-12 text-center text-red-600">
                      {error}
                    </td>
                  </tr>
                ) : transactions.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-5 py-16 text-center">
                      <CreditCard
                        size={36}
                        className="mx-auto mb-3 text-gray-300"
                      />
                      <p className="font-medium text-gray-700">
                        No transactions found
                      </p>
                      <p className="mt-1 text-xs text-gray-400">
                        Transactions will appear here when payment processing is integrated.
                      </p>
                    </td>
                  </tr>
                ) : (
                  transactions.map((transaction) => (
                    <tr key={transaction._id} className="hover:bg-gray-50">
                      <td className="px-5 py-4">
                        <p className="font-semibold text-gray-800">
                          {transaction.transactionId ||
                            transaction._id}
                        </p>
                      </td>

                      <td className="px-5 py-4">
                        <div className="flex items-center gap-2">
                          <User size={16} className="text-gray-400" />
                          <div>
                            <p className="font-medium text-gray-800">
                              {transaction.customer?.name ||
                                transaction.customerName ||
                                "Unknown"}
                            </p>
                            <p className="text-xs text-gray-500">
                              {transaction.customer?.email ||
                                transaction.customerEmail ||
                                "No email"}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="px-5 py-4 font-semibold text-gray-800">
                        {formatAmount(
                          transaction.amount,
                          transaction.currency
                        )}
                      </td>

                      <td className="px-5 py-4">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${getStatusStyle(
                            transaction.status
                          )}`}
                        >
                          {transaction.status || "Unknown"}
                        </span>
                      </td>

                      <td className="px-5 py-4 text-gray-600">
                        <span className="inline-flex items-center gap-2">
                          <CalendarDays size={15} />
                          {formatDate(transaction.createdAt)}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
