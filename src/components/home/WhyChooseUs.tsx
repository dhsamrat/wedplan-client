
"use client";

import {
  ShieldCheck,
  HeartHandshake,
  Clock,
  Star,
  Wallet,
  Headset,
} from "lucide-react";
import { motion } from "framer-motion";

const features = [
  {
    icon: ShieldCheck,
    title: "Trusted Vendors",
    description:
      "Discover wedding professionals and service providers in one convenient place.",
  },
  {
    icon: HeartHandshake,
    title: "Easy Booking",
    description:
      "Connect with vendors and submit booking requests without unnecessary hassle.",
  },
  {
    icon: Clock,
    title: "Save Your Time",
    description:
      "Explore multiple wedding services from one platform instead of searching everywhere.",
  },
  {
    icon: Star,
    title: "Quality Services",
    description:
      "Explore services reviewed by our admin team before appearing publicly.",
  },
  {
    icon: Wallet,
    title: "Compare Your Options",
    description:
      "Explore different service options and prices to plan within your budget.",
  },
  {
    icon: Headset,
    title: "Convenient Management",
    description:
      "Keep your bookings and wedding service information organized in one place.",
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

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 35,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: "easeOut" as const,
    },
  },
};

export default function WhyChooseUs() {
  return (
    <section className="bg-white px-4 py-14 sm:px-6 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mx-auto mb-9 max-w-2xl text-center sm:mb-12 lg:mb-14"
        >
          <p className="text-xs font-semibold uppercase tracking-widest text-rose-600 sm:text-sm">
            Why WedPlan?
          </p>

          <h2 className="mt-3 text-2xl font-bold leading-tight text-gray-900 sm:text-3xl lg:text-4xl">
            Making Wedding Planning Easier
          </h2>

          <p className="mt-3 text-sm leading-7 text-gray-600 sm:mt-4 sm:text-base">
            Your special day deserves the best planning experience.
            WedPlan brings essential wedding services together in one place.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-8"
        >
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <motion.div
                key={feature.title}
                variants={cardVariants}
                whileHover={{ y: -7, scale: 1.02 }}
                className="min-w-0 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition-shadow duration-300 hover:border-rose-200 hover:shadow-lg sm:p-6 lg:p-7"
              >
                <motion.div
                  whileHover={{ rotate: 8, scale: 1.1 }}
                  className="flex h-12 w-12 items-center justify-center rounded-xl bg-rose-100 text-rose-600 sm:h-14 sm:w-14 sm:rounded-2xl"
                >
                  <Icon size={25} />
                </motion.div>

                <h3 className="mt-5 break-words text-lg font-bold text-gray-900 sm:mt-6 sm:text-xl">
                  {feature.title}
                </h3>

                <p className="mt-2 text-sm leading-7 text-gray-600 sm:mt-3">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
