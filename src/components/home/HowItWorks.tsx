
"use client";

import Link from "next/link";
import {
  Search,
  CalendarCheck,
  MessageCircle,
  Heart,
  ArrowRight,
} from "lucide-react";
import { motion } from "framer-motion";

const steps = [
  {
    number: "01",
    icon: Search,
    title: "Explore Services",
    description:
      "Browse wedding services and discover vendors that match your needs and budget.",
  },
  {
    number: "02",
    icon: MessageCircle,
    title: "Choose Your Vendor",
    description:
      "Explore service details and select the perfect vendor for your special day.",
  },
  {
    number: "03",
    icon: CalendarCheck,
    title: "Book Your Service",
    description:
      "Submit your booking request and track its status from your dashboard.",
  },
  {
    number: "04",
    icon: Heart,
    title: "Enjoy Your Big Day",
    description:
      "Get ready to celebrate your wedding with less stress and more happiness.",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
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
      duration: 0.55,
      ease: "easeOut" as const,
    },
  },
};

export default function HowItWorks() {
  return (
    <section className="bg-rose-50/60 px-4 py-14 sm:px-6 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mx-auto mb-9 max-w-2xl text-center sm:mb-12 lg:mb-14"
        >
          <p className="text-xs font-semibold uppercase tracking-widest text-rose-600 sm:text-sm">
            Simple & Easy
          </p>

          <h2 className="mt-3 text-2xl font-bold text-gray-900 sm:text-3xl lg:text-4xl">
            How WedPlan Works
          </h2>

          <p className="mt-3 text-sm leading-7 text-gray-600 sm:mt-4 sm:text-base">
            Planning your dream wedding is easier than ever.
            Just follow four simple steps.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4 lg:gap-6"
        >
          {steps.map((step) => {
            const Icon = step.icon;

            return (
              <motion.div
                key={step.number}
                variants={itemVariants}
                whileHover={{ y: -8 }}
                className="relative min-w-0 rounded-2xl border border-rose-100 bg-white p-5 shadow-sm transition-shadow duration-300 hover:shadow-lg sm:p-6 lg:p-7"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="text-3xl font-bold text-rose-100 sm:text-4xl">
                    {step.number}
                  </span>

                  <motion.div
                    whileHover={{ rotate: 12, scale: 1.1 }}
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-rose-100 text-rose-600 sm:h-14 sm:w-14 sm:rounded-2xl"
                  >
                    <Icon size={25} />
                  </motion.div>
                </div>

                <h3 className="mt-5 break-words text-lg font-bold text-gray-900 sm:mt-7 sm:text-xl">
                  {step.title}
                </h3>

                <p className="mt-2 text-sm leading-7 text-gray-600 sm:mt-3">
                  {step.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-9 text-center sm:mt-12 lg:mt-14"
        >
          <Link
            href="/browse-services"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-rose-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-rose-200 transition hover:bg-rose-700 sm:w-auto sm:px-8 sm:py-3.5 sm:text-base"
          >
            Start Planning Today
            <ArrowRight size={18} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
