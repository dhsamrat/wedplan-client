
"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  MessageCircle,
  Heart,
} from "lucide-react";

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [responseMessage, setResponseMessage] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setLoading(true);
    setResponseMessage("");
    setIsSuccess(false);

    try {
      const apiUrl =
        process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

      const response = await fetch(`${apiUrl}/api/contact`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to send message.");
      }

      setIsSuccess(true);
      setResponseMessage(
        data.message || "Your message has been submitted successfully."
      );

      setForm({
        name: "",
        email: "",
        subject: "",
        message: "",
      });
    } catch (error) {
      setIsSuccess(false);

      setResponseMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-white text-gray-900">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-rose-50 via-white to-pink-50 px-6 py-20 text-center md:py-28">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-3xl"
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-rose-100 px-4 py-2 text-sm font-semibold text-rose-600">
            <Heart size={16} />
            Get In Touch
          </span>

          <h1 className="mt-6 text-4xl font-extrabold md:text-6xl">
            Contact <span className="text-rose-500">WedPlan</span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-gray-600 md:text-lg">
            Have questions about wedding planning or our services?
            We would love to hear from you. Send us a message and
            let&apos;s make your special day unforgettable.
          </p>
        </motion.div>
      </section>

      {/* Contact Section */}
      <section className="px-6 py-20">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-5">
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2"
          >
            <span className="font-semibold uppercase tracking-widest text-rose-500">
              Contact Information
            </span>

            <h2 className="mt-4 text-3xl font-bold">
              Let&apos;s Talk About Your Wedding
            </h2>

            <p className="mt-5 leading-8 text-gray-600">
              Whether you are looking for wedding services, want to
              become a vendor, or need help using WedPlan, our team
              is here to help.
            </p>

            <div className="mt-9 space-y-6">
              <div className="flex items-start gap-4">
                <div className="rounded-xl bg-rose-100 p-3 text-rose-500">
                  <Mail size={23} />
                </div>

                <div>
                  <h3 className="font-bold">Email</h3>
                  <p className="mt-1 text-sm text-gray-500">
                    Contact us through our support team.
                  </p>
                  <p className="mt-2 text-sm font-medium text-rose-600">
                    Email information coming soon
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="rounded-xl bg-rose-100 p-3 text-rose-500">
                  <Phone size={23} />
                </div>

                <div>
                  <h3 className="font-bold">Phone</h3>
                  <p className="mt-1 text-sm text-gray-500">
                    Phone support information will be available soon.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="rounded-xl bg-rose-100 p-3 text-rose-500">
                  <MapPin size={23} />
                </div>

                <div>
                  <h3 className="font-bold">Location</h3>
                  <p className="mt-1 text-sm text-gray-500">
                    Bangladesh
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="rounded-xl bg-rose-100 p-3 text-rose-500">
                  <Clock size={23} />
                </div>

                <div>
                  <h3 className="font-bold">Support Hours</h3>
                  <p className="mt-1 text-sm text-gray-500">
                    Online support and assistance.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-3xl border border-gray-100 bg-white p-7 shadow-xl shadow-rose-100/40 md:p-10 lg:col-span-3"
          >
            <div className="mb-8">
              <div className="mb-4 inline-flex rounded-xl bg-rose-100 p-3 text-rose-500">
                <MessageCircle size={25} />
              </div>

              <h2 className="text-2xl font-bold">
                Send Us a Message
              </h2>

              <p className="mt-2 text-sm leading-6 text-gray-500">
                Fill out the form below and tell us how we can help.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="name"
                    className="mb-2 block text-sm font-semibold"
                  >
                    Your Name
                  </label>

                  <input
                    id="name"
                    type="text"
                    minLength={2}
                    maxLength={100}
                    required
                    value={form.name}
                    onChange={(e) =>
                      setForm({ ...form, name: e.target.value })
                    }
                    placeholder="Enter your name"
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-rose-400 focus:ring-2 focus:ring-rose-100"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-sm font-semibold"
                  >
                    Email Address
                  </label>

                  <input
                    id="email"
                    type="email"
                    maxLength={254}
                    required
                    value={form.email}
                    onChange={(e) =>
                      setForm({ ...form, email: e.target.value })
                    }
                    placeholder="Enter your email"
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-rose-400 focus:ring-2 focus:ring-rose-100"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="subject"
                  className="mb-2 block text-sm font-semibold"
                >
                  Subject
                </label>

                <input
                  id="subject"
                  type="text"
                  minLength={3}
                  maxLength={150}
                  required
                  value={form.subject}
                  onChange={(e) =>
                    setForm({ ...form, subject: e.target.value })
                  }
                  placeholder="What is your message about?"
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-rose-400 focus:ring-2 focus:ring-rose-100"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="mb-2 block text-sm font-semibold"
                >
                  Your Message
                </label>

                <textarea
                  id="message"
                  required
                  minLength={10}
                  maxLength={3000}
                  rows={5}
                  value={form.message}
                  onChange={(e) =>
                    setForm({ ...form, message: e.target.value })
                  }
                  placeholder="Write your message here..."
                  className="w-full resize-none rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-rose-400 focus:ring-2 focus:ring-rose-100"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-rose-500 px-6 py-3.5 font-bold text-white shadow-lg shadow-rose-200 transition hover:bg-rose-600 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "Sending..." : "Send Message"}

                {!loading && <Send size={18} />}
              </button>

              {responseMessage && (
                <p
                  role="status"
                  className={`rounded-xl p-4 text-sm ${
                    isSuccess
                      ? "bg-green-50 text-green-700"
                      : "bg-red-50 text-red-700"
                  }`}
                >
                  {responseMessage}
                </p>
              )}
            </form>
          </motion.div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="px-6 pb-20">
        <div className="mx-auto max-w-6xl rounded-3xl bg-gradient-to-r from-rose-500 to-pink-600 px-7 py-12 text-center text-white md:px-16">
          <Heart className="mx-auto mb-4" size={35} />

          <h2 className="text-2xl font-bold md:text-3xl">
            Your Dream Wedding Starts Here
          </h2>

          <p className="mx-auto mt-4 max-w-xl leading-7 text-rose-50">
            Explore our wedding services and find everything you
            need to make your celebration special.
          </p>

          <a
            href="/browse-services"
            className="mt-7 inline-block rounded-full bg-white px-7 py-3 font-bold text-rose-600 transition hover:bg-rose-50"
          >
            Explore Services
          </a>
        </div>
      </section>
    </main>
  );
}
