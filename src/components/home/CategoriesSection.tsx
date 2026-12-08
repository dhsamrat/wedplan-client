
"use client";

import Link from "next/link";
import {
  Camera,
  Building2,
  Flower2,
  Utensils,
  Sparkles,
  Shirt,
  ArrowUpRight,
} from "lucide-react";
import { motion } from "framer-motion";

const categories = [
  {
    name: "Photography & Videography",
    description: "Capture every beautiful moment.",
    icon: Camera,
  },
  {
    name: "Wedding Venues",
    description: "Find the perfect place to celebrate.",
    icon: Building2,
  },
  {
    name: "Decoration & Florist",
    description: "Create your dream wedding atmosphere.",
    icon: Flower2,
  },
  {
    name: "Catering Services",
    description: "Delight your guests with delicious food.",
    icon: Utensils,
  },
  {
    name: "Makeup & Styling",
    description: "Look and feel your absolute best.",
    icon: Sparkles,
  },
  {
    name: "Wedding Fashion",
    description: "Discover your perfect wedding outfit.",
    icon: Shirt,
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 35,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: "easeOut" as const,
    },
  },
};

export default function CategoriesSection() {
  return (
    <section className="bg-rose-50/60 px-4 py-14 sm:px-6 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mx-auto mb-9 max-w-2xl text-center sm:mb-12"
        >
          <p className="text-xs font-semibold uppercase tracking-widest text-rose-600 sm:text-sm">
            Explore Categories
          </p>

          <h2 className="mt-3 text-2xl font-bold leading-tight text-gray-900 sm:text-3xl lg:text-4xl">
            Everything You Need for Your Wedding
          </h2>

          <p className="mt-3 text-sm leading-7 text-gray-600 sm:mt-4 sm:text-base">
            From beautiful venues to talented photographers, discover
            all the services you need in one place.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-6"
        >
          {categories.map((category) => {
            const Icon = category.icon;

            return (
              <motion.div
                key={category.name}
                variants={itemVariants}
                whileHover={{ y: -7, scale: 1.02 }}
                className="min-w-0"
              >
                <Link
                  href={`/browse-services?category=${encodeURIComponent(category.name)}`}
                  className="group block h-full rounded-2xl border border-rose-100 bg-white p-5 shadow-sm transition duration-300 hover:border-rose-300 hover:shadow-lg sm:p-6 lg:p-7"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-rose-100 text-rose-600 transition group-hover:bg-rose-600 group-hover:text-white sm:h-14 sm:w-14 sm:rounded-2xl">
                      <Icon size={25} />
                    </div>

                    <ArrowUpRight
                      size={21}
                      className="shrink-0 text-gray-400 transition group-hover:text-rose-600"
                    />
                  </div>

                  <h3 className="mt-5 break-words text-base font-bold leading-snug text-gray-900 sm:mt-6 sm:text-lg">
                    {category.name}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-gray-500">
                    {category.description}
                  </p>
                </Link>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
