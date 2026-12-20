
import Link from "next/link";

export default function SubscriptionCancelPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-rose-50/50 p-5">
      <div className="w-full max-w-lg rounded-2xl bg-white p-8 text-center shadow-lg">
        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-yellow-100 text-3xl text-yellow-600">
          !
        </div>

        <h1 className="text-2xl font-bold text-gray-900">
          Payment Cancelled
        </h1>

        <p className="mt-3 text-gray-600">
          Your checkout was cancelled. No Premium subscription
          has been activated.
        </p>

        <div className="mt-7 flex flex-col gap-3">
          <Link
            href="/vendor/dashboard/premium"
            className="rounded-lg bg-rose-600 px-5 py-3 font-medium text-white hover:bg-rose-700"
          >
            Try Again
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
