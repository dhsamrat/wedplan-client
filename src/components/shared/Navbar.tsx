
"use client";

import Link from "next/link";
import { useState } from "react";
import { Heart, Menu, X, ChevronDown } from "lucide-react";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Services", href: "/browse-services" },
  { name: "About Us", href: "/about" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-rose-100/80 bg-white/95 shadow-sm backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">

        {/* Logo */}
        <Link
          href="/"
          className="group flex items-center gap-2.5"
          onClick={() => setIsOpen(false)}
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-rose-600 text-white shadow-lg shadow-rose-200 transition duration-300 group-hover:rotate-[-8deg] group-hover:scale-105">
            <Heart size={23} fill="currentColor" />
          </div>

          <div>
            <h1 className="text-2xl font-bold tracking-tight text-[#30242a]">
              Wed<span className="text-rose-600">Plan</span>
            </h1>
            <p className="-mt-1 text-[9px] font-semibold tracking-[0.2em] text-gray-400 uppercase">
              Plan your perfect day
            </p>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-9 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="group relative py-2 text-sm font-semibold text-gray-600 transition hover:text-rose-600"
            >
              {link.name}

              <span className="absolute bottom-0 left-0 h-0.5 w-0 rounded-full bg-rose-600 transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
        </div>

        {/* Desktop Buttons */}
        <div className="hidden items-center gap-3 md:flex">
          <Link
            href="/sign-in"
            className="rounded-full px-5 py-2.5 text-sm font-semibold text-gray-700 transition hover:bg-rose-50 hover:text-rose-600"
          >
            Sign In
          </Link>

          <Link
            href="/sign-up"
            className="group inline-flex items-center gap-2 rounded-full bg-rose-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-rose-200 transition duration-300 hover:-translate-y-0.5 hover:bg-rose-700 hover:shadow-xl"
          >
            Get Started
            <Heart
              size={15}
              className="transition group-hover:scale-110"
            />
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
          onClick={() => setIsOpen((prev) => !prev)}
          className="rounded-xl border border-rose-100 bg-rose-50 p-2.5 text-rose-700 transition hover:bg-rose-100 md:hidden"
        >
          {isOpen ? <X size={23} /> : <Menu size={23} />}
        </button>
      </nav>

      {/* Mobile Navigation */}
      <div
        id="mobile-navigation"
        className={`overflow-hidden border-t border-rose-100 bg-white transition-all duration-300 md:hidden ${
          isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="mx-auto flex max-w-7xl flex-col gap-1 px-5 py-4">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="rounded-xl px-4 py-3 text-sm font-semibold text-gray-700 transition hover:bg-rose-50 hover:text-rose-600"
            >
              {link.name}
            </Link>
          ))}

          <div className="mt-3 grid grid-cols-2 gap-3 border-t border-rose-100 pt-4">
            <Link
              href="/sign-in"
              onClick={() => setIsOpen(false)}
              className="rounded-full border border-rose-200 px-4 py-3 text-center text-sm font-semibold text-rose-700 transition hover:bg-rose-50"
            >
              Sign In
            </Link>

            <Link
              href="/sign-up"
              onClick={() => setIsOpen(false)}
              className="rounded-full bg-rose-600 px-4 py-3 text-center text-sm font-semibold text-white transition hover:bg-rose-700"
            >
              Get Started
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
