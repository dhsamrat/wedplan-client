
"use client";

import Link from "next/link";
import { useState } from "react";
import {
  Heart,
  User,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
} from "lucide-react";

export default function SignUpPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [role, setRole] = useState("customer");

  return (
    <main className="flex min-h-screen items-center justify-center bg-rose-50 px-4 py-12">
      <div className="grid w-full max-w-5xl overflow-hidden rounded-3xl bg-white shadow-xl md:grid-cols-2">

        {/* Left Side */}
        <div className="relative hidden min-h-[700px] flex-col justify-between overflow-hidden bg-gradient-to-br from-rose-500 to-pink-800 p-12 text-white md:flex">
          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-white/10" />
          <div className="absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-white/10" />

          <Link href="/" className="relative z-10 flex items-center gap-2 text-2xl font-bold">
            <Heart className="fill-white" />
            WedPlan
          </Link>

          <div className="relative z-10">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-rose-100">
              Join Our Community
            </p>
            <h1 className="mb-5 text-4xl font-bold leading-tight">
              Let's Make Your Dream Wedding Happen.
            </h1>
            <p className="text-lg leading-8 text-rose-100">
              Create your account and discover everything you need
              to plan an unforgettable wedding.
            </p>
          </div>

          <p className="relative z-10 text-sm text-rose-100">
            Your perfect day begins with WedPlan.
          </p>
        </div>

        {/* Right Side */}
        <div className="flex items-center justify-center p-7 sm:p-12">
          <div className="w-full max-w-md">

            <Link href="/" className="mb-8 flex items-center gap-2 text-xl font-bold text-rose-600 md:hidden">
              <Heart className="fill-rose-600" />
              WedPlan
            </Link>

            <div className="mb-7">
              <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-rose-500">
                Get Started
              </p>
              <h2 className="text-3xl font-bold text-gray-900">
                Create Account
              </h2>
              <p className="mt-2 text-gray-500">
                Join WedPlan and start planning today.
              </p>
            </div>

            <form className="space-y-4">

              {/* Full Name */}
              <div>
                <label htmlFor="name" className="mb-2 block text-sm font-medium text-gray-700">
                  Full Name
                </label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={19} />
                  <input
                    id="name"
                    type="text"
                    placeholder="Enter your full name"
                    required
                    className="w-full rounded-xl border border-gray-200 py-3.5 pl-12 pr-4 outline-none transition focus:border-rose-400 focus:ring-2 focus:ring-rose-100"
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label htmlFor="email" className="mb-2 block text-sm font-medium text-gray-700">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={19} />
                  <input
                    id="email"
                    type="email"
                    placeholder="you@example.com"
                    required
                    className="w-full rounded-xl border border-gray-200 py-3.5 pl-12 pr-4 outline-none transition focus:border-rose-400 focus:ring-2 focus:ring-rose-100"
                  />
                </div>
              </div>

              {/* Account Type */}
              <div>
                <label htmlFor="role" className="mb-2 block text-sm font-medium text-gray-700">
                  I want to join as
                </label>
                <select
                  id="role"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3.5 outline-none transition focus:border-rose-400 focus:ring-2 focus:ring-rose-100"
                >
                  <option value="customer">Customer</option>
                  <option value="vendor">Vendor</option>
                </select>
              </div>

              {/* Password */}
              <div>
                <label htmlFor="password" className="mb-2 block text-sm font-medium text-gray-700">
                  Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={19} />
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Create a password"
                    minLength={8}
                    required
                    className="w-full rounded-xl border border-gray-200 py-3.5 pl-12 pr-12 outline-none transition focus:border-rose-400 focus:ring-2 focus:ring-rose-100"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-rose-600"
                  >
                    {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                  </button>
                </div>
                <p className="mt-1 text-xs text-gray-400">
                  Password must be at least 8 characters.
                </p>
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-rose-600 py-3.5 font-semibold text-white transition hover:bg-rose-700"
              >
                Create Account <ArrowRight size={19} />
              </button>

            </form>

            <p className="mt-7 text-center text-sm text-gray-500">
              Already have an account?{" "}
              <Link href="/sign-in" className="font-semibold text-rose-600 hover:underline">
                Sign In
              </Link>
            </p>

          </div>
        </div>
      </div>
    </main>
  );
}
