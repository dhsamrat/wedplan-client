
"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Heart,
  Menu,
  X,
  ChevronDown,
  LogOut,
  LayoutDashboard,
  Settings,
} from "lucide-react";

import { useSession, signOut } from "@/lib/auth-client";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Services", href: "/browse-services" },
  { name: "About Us", href: "/about" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  const { data: session, isPending } = useSession();
  const user = session?.user;
  const router = useRouter();

  const role = user?.role || "customer";

  const dashboardPath =
    role === "admin"
      ? "/admin/dashboard"
      : role === "vendor"
        ? "/vendor/dashboard"
        : "/customer/dashboard";

  const profilePath =
    role === "admin"
      ? "/admin/dashboard/profile"
      : role === "vendor"
        ? "/vendor/dashboard/profile"
        : "/customer/dashboard/profile";

  const closeMenus = () => {
    setIsOpen(false);
    setIsProfileOpen(false);
  };

  const handleSignOut = async () => {
    try {
      await signOut();
      closeMenus();
      router.push("/");
      router.refresh();
    } catch (error) {
      console.error("Sign out failed:", error);
    }
  };

  const profileMenu = (
    <div className="absolute right-0 top-full z-50 mt-3 w-64 rounded-2xl border border-rose-100 bg-white p-3 shadow-xl">
      <div className="border-b border-gray-100 px-3 py-3">
        <p className="truncate font-semibold text-gray-800">
          {user?.name}
        </p>

        <p className="truncate text-xs text-gray-500">
          {user?.email}
        </p>

        <p className="mt-2 text-xs font-semibold capitalize text-rose-600">
          {role} account
        </p>
      </div>

      <Link
        href={dashboardPath}
        onClick={closeMenus}
        className="mt-2 flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold text-gray-700 transition hover:bg-rose-50 hover:text-rose-600"
      >
        <LayoutDashboard size={18} />
        Dashboard
      </Link>

      <Link
        href={profilePath}
        onClick={closeMenus}
        className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold text-gray-700 transition hover:bg-rose-50 hover:text-rose-600"
      >
        <Settings size={18} />
        Profile Settings
      </Link>

      <button
        type="button"
        onClick={handleSignOut}
        className="mt-2 flex w-full items-center gap-3 rounded-xl border-t border-gray-100 px-3 py-3 text-sm font-semibold text-red-600 transition hover:bg-red-50"
      >
        <LogOut size={18} />
        Sign Out
      </button>
    </div>
  );

  return (
    <header className="sticky top-0 z-50 w-full border-b border-rose-100/80 bg-white/95 shadow-sm backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">

        {/* Logo */}
        <Link
          href="/"
          className="group flex items-center gap-2.5"
          onClick={closeMenus}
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

        {/* Desktop Authentication */}
        <div className="hidden items-center gap-3 md:flex">
          {isPending ? (
            <span className="text-sm text-gray-400">
              Loading...
            </span>
          ) : user ? (
            <div className="relative">
              <button
                type="button"
                onClick={() =>
                  setIsProfileOpen((prev) => !prev)
                }
                aria-expanded={isProfileOpen}
                className="flex items-center gap-2 rounded-full border border-rose-100 px-3 py-2 transition hover:bg-rose-50"
              >
                <div className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-full bg-rose-100 font-bold text-rose-700">
                  {user.image ? (
                    <img
                      src={user.image}
                      alt="Profile"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    user.name?.charAt(0).toUpperCase() ||
                    user.email?.charAt(0).toUpperCase() ||
                    "U"
                  )}
                </div>

                <span className="max-w-28 truncate text-sm font-semibold text-gray-700">
                  {user.name || "My Account"}
                </span>

                <ChevronDown size={16} className="text-gray-500" />
              </button>

              {isProfileOpen && profileMenu}
            </div>
          ) : (
            <>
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
            </>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          aria-label={
            isOpen ? "Close navigation menu" : "Open navigation menu"
          }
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
        className={`overflow-visible border-t border-rose-100 bg-white transition-all duration-300 md:hidden ${
          isOpen
            ? "max-h-[700px] opacity-100"
            : "max-h-0 overflow-hidden opacity-0"
        }`}
      >
        <div className="mx-auto flex max-w-7xl flex-col gap-1 px-5 py-4">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={closeMenus}
              className="rounded-xl px-4 py-3 text-sm font-semibold text-gray-700 transition hover:bg-rose-50 hover:text-rose-600"
            >
              {link.name}
            </Link>
          ))}

          <div className="mt-3 border-t border-rose-100 pt-4">
            {isPending ? (
              <p className="px-4 py-2 text-sm text-gray-400">
                Loading...
              </p>
            ) : user ? (
              <div>
                <button
                  type="button"
                  onClick={() =>
                    setIsProfileOpen((prev) => !prev)
                  }
                  aria-expanded={isProfileOpen}
                  className="flex w-full items-center gap-3 rounded-xl border border-rose-100 p-3 text-left"
                >
                  <div className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full bg-rose-100 font-bold text-rose-700">
                    {user.image ? (
                      <img
                        src={user.image}
                        alt="Profile"
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      user.name?.charAt(0).toUpperCase() ||
                      "U"
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-gray-800">
                      {user.name}
                    </p>

                    <p className="truncate text-xs text-gray-500">
                      {user.email}
                    </p>
                  </div>

                  <ChevronDown
                    size={18}
                    className="text-gray-500"
                  />
                </button>

                {isProfileOpen && (
                  <div className="mt-2 rounded-xl border border-rose-100 bg-white p-2">
                    <Link
                      href={dashboardPath}
                      onClick={closeMenus}
                      className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold text-gray-700 hover:bg-rose-50"
                    >
                      <LayoutDashboard size={18} />
                      Dashboard
                    </Link>

                    <Link
                      href={profilePath}
                      onClick={closeMenus}
                      className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold text-gray-700 hover:bg-rose-50"
                    >
                      <Settings size={18} />
                      Profile Settings
                    </Link>

                    <button
                      type="button"
                      onClick={handleSignOut}
                      className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold text-red-600 hover:bg-red-50"
                    >
                      <LogOut size={18} />
                      Sign Out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-3">
                <Link
                  href="/sign-in"
                  onClick={closeMenus}
                  className="rounded-full border border-rose-200 px-4 py-3 text-center text-sm font-semibold text-rose-700 transition hover:bg-rose-50"
                >
                  Sign In
                </Link>

                <Link
                  href="/sign-up"
                  onClick={closeMenus}
                  className="rounded-full bg-rose-600 px-4 py-3 text-center text-sm font-semibold text-white transition hover:bg-rose-700"
                >
                  Get Started
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
