
"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Heart,
  Users,
  Sparkles,
  CalendarCheck,
  ShieldCheck,
  ArrowRight,
  Camera,
  MapPin,
  Flower2,
} from "lucide-react";

const features = [
  {
    icon: CalendarCheck,
    title: "Easy Planning",
    description:
      "Discover wedding services and manage your wedding plans from one convenient platform.",
  },
  {
    icon: ShieldCheck,
    title: "Trusted Vendors",
    description:
      "Explore approved wedding service providers and find the right professionals for your special day.",
  },
  {
    icon: Heart,
    title: "Personalized Experience",
    description:
      "Find services that match your preferences, needs, and wedding vision.",
  },
];

const services = [
  { icon: Camera, title: "Photography & Videography" },
  { icon: Flower2, title: "Decoration & Florist" },
  { icon: Users, title: "Catering Services" },
  { icon: MapPin, title: "Wedding Venues" },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-rose-50 via-white to-pink-50 px-6 py-24 md:py-32">
        <div className="mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="mx-auto max-w-3xl text-center"
          >
            <span className="mb-5 inline-flex items-center gap-2 rounded-full bg-rose-100 px-4 py-2 text-sm font-semibold text-rose-600">
              <Heart size={16} />
              About WedPlan
            </span>

            <h1 className="text-4xl font-extrabold leading-tight tracking-tight md:text-6xl">
              Making Your Dream Wedding
              <span className="text-rose-500"> Come True</span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-gray-600 md:text-lg">
              Your wedding day deserves to be extraordinary. WedPlan
              brings wedding planning and trusted service providers
              together to make your special journey easier and more
              memorable.
            </p>

            <div className="mt-9 flex flex-wrap justify-center gap-4">
              <Link
                href="/browse-services"
                className="inline-flex items-center gap-2 rounded-full bg-rose-500 px-7 py-3.5 font-semibold text-white shadow-lg shadow-rose-200 transition hover:bg-rose-600"
              >
                Explore Services
                <ArrowRight size={18} />
              </Link>

              <Link
                href="/contact"
                className="rounded-full border border-rose-300 px-7 py-3.5 font-semibold text-rose-600 transition hover:bg-rose-50"
              >
                Contact Us
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Our Story */}
      <section className="px-6 py-20">
        <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="font-semibold uppercase tracking-widest text-rose-500">
              Our Story
            </span>

            <h2 className="mt-4 text-3xl font-bold leading-tight md:text-4xl">
              Every Beautiful Wedding Starts With a Plan
            </h2>

            <p className="mt-6 leading-8 text-gray-600">
              Planning a wedding can be exciting, but finding the right
              venue, photographer, decorator, and other professionals
              can sometimes feel overwhelming.
            </p>

            <p className="mt-4 leading-8 text-gray-600">
              That is why we created WedPlan — a platform designed to
              connect customers with wedding service providers in one
              place. Our goal is to simplify the planning process and
              help people turn their wedding dreams into reality.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="rounded-3xl bg-gradient-to-br from-rose-100 to-pink-200 p-5">
              <img
                src="https://images.unsplash.com/photo-1519741497674-611481863552?w=1000"
                alt="Beautiful wedding celebration"
                className="h-80 w-full rounded-2xl object-cover md:h-96"
              />
            </div>
            <div className="absolute -bottom-5 -left-3 rounded-2xl bg-white p-5 shadow-xl md:-left-7">
              <div className="flex items-center gap-3">
                <div className="rounded-full bg-rose-100 p-3 text-rose-500">
                  <Heart size={24} />
                </div>
                <div>
                  <p className="font-bold">Your Special Day</p>
                  <p className="text-sm text-gray-500">
                    Our priority
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-gray-50 px-6 py-20">
        <div className="mx-auto grid max-w-6xl gap-7 md:grid-cols-2">
          <motion.div
            whileInView={{ opacity: 1, y: 0 }}
            initial={{ opacity: 0, y: 25 }}
            viewport={{ once: true }}
            className="rounded-3xl bg-white p-8 shadow-sm"
          >
            <div className="mb-5 inline-flex rounded-2xl bg-rose-100 p-4 text-rose-500">
              <Sparkles size={30} />
            </div>
            <h3 className="text-2xl font-bold">Our Mission</h3>
            <p className="mt-4 leading-8 text-gray-600">
              To make wedding planning simpler, more organized, and
              accessible by connecting customers with suitable wedding
              service providers through a convenient digital platform.
            </p>
          </motion.div>

          <motion.div
            whileInView={{ opacity: 1, y: 0 }}
            initial={{ opacity: 0, y: 25 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            className="rounded-3xl bg-white p-8 shadow-sm"
          >
            <div className="mb-5 inline-flex rounded-2xl bg-pink-100 p-4 text-pink-500">
              <Heart size={30} />
            </div>
            <h3 className="text-2xl font-bold">Our Vision</h3>
            <p className="mt-4 leading-8 text-gray-600">
              To become a trusted wedding planning destination where
              every couple can discover the services and professionals
              they need to create unforgettable memories.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Why WedPlan */}
      <section className="px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <span className="font-semibold uppercase tracking-widest text-rose-500">
              Why Choose Us
            </span>
            <h2 className="mt-4 text-3xl font-bold md:text-4xl">
              Why WedPlan?
            </h2>
            <p className="mt-4 leading-7 text-gray-600">
              We focus on making your wedding planning journey
              convenient, organized, and enjoyable.
            </p>
          </div>

          <div className="grid gap-7 md:grid-cols-3">
            {features.map((feature, index) => {
              const Icon = feature.icon;

              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15 }}
                  className="rounded-3xl border border-gray-100 bg-white p-8 shadow-sm transition hover:-translate-y-2 hover:shadow-xl"
                >
                  <div className="mb-6 inline-flex rounded-2xl bg-rose-100 p-4 text-rose-500">
                    <Icon size={28} />
                  </div>
                  <h3 className="text-xl font-bold">{feature.title}</h3>
                  <p className="mt-4 leading-7 text-gray-600">
                    {feature.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-rose-50 px-6 py-20">
        <div className="mx-auto max-w-6xl text-center">
          <h2 className="text-3xl font-bold md:text-4xl">
            Everything You Need for Your Wedding
          </h2>
          <p className="mx-auto mt-4 max-w-2xl leading-7 text-gray-600">
            Explore different categories and find the right services
            for your celebration.
          </p>

          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service, index) => {
              const Icon = service.icon;

              return (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="rounded-2xl bg-white p-7 shadow-sm transition hover:shadow-lg"
                >
                  <Icon className="mx-auto mb-4 text-rose-500" size={34} />
                  <h3 className="font-semibold">{service.title}</h3>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-20">
        <div className="mx-auto max-w-5xl rounded-3xl bg-gradient-to-r from-rose-500 to-pink-600 px-7 py-14 text-center text-white md:px-16">
          <h2 className="text-3xl font-bold md:text-4xl">
            Let&apos;s Make Your Dream Wedding Happen
          </h2>
          <p className="mx-auto mt-5 max-w-2xl leading-7 text-rose-50">
            Start exploring wedding services and take the first step
            towards your unforgettable celebration.
          </p>
          <Link
            href="/browse-services"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 font-bold text-rose-600 transition hover:bg-rose-50"
          >
            Get Started
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
}
