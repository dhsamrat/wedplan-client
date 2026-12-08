
"use client";

import Link from "next/link";
import { ArrowRight, Heart, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

export default function HeroSection() {
  return (
    <section className="relative isolate overflow-hidden bg-rose-50">
      <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-rose-200/40 blur-3xl" />
      <div className="absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-pink-200/40 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 md:grid-cols-2 md:py-28">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-rose-200 bg-white px-4 py-2 text-sm font-medium text-rose-600 shadow-sm">
            <Sparkles size={16} />
            Your Dream Wedding Starts Here
          </div>

          <h1 className="max-w-xl text-4xl font-bold leading-tight text-gray-900 sm:text-5xl lg:text-6xl">
            Plan Your Perfect Wedding with{" "}
            <span className="text-rose-600">WedPlan</span>
          </h1>

          <p className="mt-6 max-w-lg text-base leading-8 text-gray-600 md:text-lg">
            Discover trusted wedding vendors, explore beautiful venues,
            and find everything you need to make your special day
            unforgettable.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/browse-services"
              className="inline-flex items-center gap-2 rounded-full bg-rose-600 px-7 py-3.5 font-semibold text-white shadow-lg shadow-rose-200 transition hover:bg-rose-700"
            >
              Explore Services
              <ArrowRight size={18} />
            </Link>

            <Link
              href="/sign-up"
              className="inline-flex items-center gap-2 rounded-full border border-rose-300 bg-white px-7 py-3.5 font-semibold text-rose-600 transition hover:bg-rose-100"
            >
              Become a Vendor
              <Heart size={18} />
            </Link>
          </div>

          <p className="mt-6 text-sm text-gray-500">
            Make your wedding memorable, without the stress.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <div className="absolute -inset-4 rounded-[2rem] bg-rose-200/50 blur-2xl" />

          <div className="relative overflow-hidden rounded-[2rem] border-8 border-white shadow-2xl">
            <img
              src="https://images.unsplash.com/photo-1519741497674-611481863552?w=1200&q=85"
              alt="Beautiful outdoor wedding ceremony"
              className="h-[350px] w-full object-cover sm:h-[450px]"
            />
          </div>

          <div className="absolute -bottom-6 -left-5 rounded-2xl bg-white p-4 shadow-xl sm:-left-8">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-rose-100 text-rose-600">
                <Heart size={22} />
              </div>
              <div>
                <p className="font-bold text-gray-900">Your Special Day</p>
                <p className="text-xs text-gray-500">Perfectly planned with love</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
