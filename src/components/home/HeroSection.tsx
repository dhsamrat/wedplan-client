
"use client";

import Link from "next/link";
import { ArrowRight, Heart, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import Image from "next/image";

export default function HeroSection() {
  return (
    <section className="relative isolate overflow-hidden bg-rose-50">
      <div className="absolute -right-20 -top-20 h-48 w-48 rounded-full bg-rose-200/40 blur-3xl sm:h-72 sm:w-72" />
      <div className="absolute -bottom-24 -left-20 h-48 w-48 rounded-full bg-pink-200/40 blur-3xl sm:h-72 sm:w-72" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-14 sm:px-6 sm:py-20 md:grid-cols-2 md:gap-10 md:py-24 lg:gap-16 lg:py-28">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="min-w-0 text-center md:text-left"
        >
          <div className="mb-5 inline-flex max-w-full items-center justify-center gap-2 rounded-full border border-rose-200 bg-white px-3 py-2 text-xs font-medium text-rose-600 shadow-sm sm:mb-6 sm:px-4 sm:text-sm">
            <Sparkles size={16} className="shrink-0" />
            <span>Your Dream Wedding Starts Here</span>
          </div>

          <h1 className="mx-auto max-w-xl text-3xl font-bold leading-tight text-gray-900 sm:text-4xl md:mx-0 md:text-4xl lg:text-6xl">
            Plan Your Perfect Wedding with{" "}
            <span className="text-rose-600">WedPlan</span>
          </h1>

          <p className="mx-auto mt-5 max-w-lg text-sm leading-7 text-gray-600 sm:mt-6 sm:text-base sm:leading-8 md:mx-0 md:text-lg">
            Discover trusted wedding vendors, explore beautiful venues,
            and find everything you need to make your special day
            unforgettable.
          </p>

          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap sm:gap-4 md:justify-start">
            <Link
              href="/browse-services"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-rose-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-rose-200 transition hover:bg-rose-700 sm:w-auto sm:px-7 sm:py-3.5 sm:text-base"
            >
              Explore Services
              <ArrowRight size={18} />
            </Link>

            <Link
              href="/sign-up"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-rose-300 bg-white px-6 py-3 text-sm font-semibold text-rose-600 transition hover:bg-rose-100 sm:w-auto sm:px-7 sm:py-3.5 sm:text-base"
            >
              Become a Vendor
              <Heart size={18} />
            </Link>
          </div>

          <p className="mt-5 text-xs text-gray-500 sm:mt-6 sm:text-sm">
            Make your wedding memorable, without the stress.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="relative mx-auto w-full min-w-0 max-w-xl px-2 pb-7 sm:px-4 md:pb-8"
        >
          <div className="absolute -inset-2 rounded-[2rem] bg-rose-200/50 blur-2xl sm:-inset-4" />

          <div className="relative overflow-hidden rounded-2xl border-4 border-white shadow-2xl sm:rounded-[2rem] sm:border-8">
            <Image
  src="https://images.unsplash.com/photo-1519741497674-611481863552?w=1200&q=85"
  alt="Beautiful outdoor wedding ceremony"
  width={1200}
  height={800}
  priority
  sizes="(max-width: 768px) 100vw, 50vw"
  className="h-[240px] w-full object-cover sm:h-[350px] md:h-[380px] lg:h-[450px]"
/>
          </div>

          <div className="absolute bottom-0 left-0 max-w-[calc(100%-1rem)] rounded-xl bg-white p-3 shadow-xl sm:left-1 sm:rounded-2xl sm:p-4 md:-left-2 lg:-left-4">
            <div className="flex items-center gap-2 sm:gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-rose-100 text-rose-600 sm:h-11 sm:w-11">
                <Heart size={20} />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-bold text-gray-900 sm:text-base">
                  Your Special Day
                </p>
                <p className="text-[10px] text-gray-500 sm:text-xs">
                  Perfectly planned with love
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
