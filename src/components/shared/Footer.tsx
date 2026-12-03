
import Link from "next/link";
import {
  Heart,
  Mail,
  MapPin,
  Phone,
  ArrowRight,
} from "lucide-react";

const quickLinks = [
  { name: "Home", href: "/" },
  { name: "Browse Services", href: "/browse-services" },
  { name: "About Us", href: "/about" },
  { name: "Contact", href: "/contact" },
];

const serviceLinks = [
  { name: "Wedding Venues", href: "/browse-services" },
  { name: "Photography", href: "/browse-services" },
  { name: "Catering", href: "/browse-services" },
  { name: "Decoration", href: "/browse-services" },
  { name: "Wedding Planning", href: "/browse-services" },
];

export default function Footer() {
  return (
    <footer className="bg-[#30242a] text-white">

      {/* Main Footer */}
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:grid-cols-2 lg:grid-cols-4 lg:px-8">

        {/* Brand Information */}
        <div>
          <Link href="/" className="mb-6 inline-flex items-center gap-2.5">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-rose-600 shadow-lg shadow-rose-950/30">
              <Heart size={23} fill="currentColor" />
            </div>

            <span className="text-2xl font-bold">
              Wed<span className="text-rose-400">Plan</span>
            </span>
          </Link>

          <p className="max-w-xs text-sm leading-7 text-white/60">
            Your dream wedding starts with the right plan. Discover trusted
            wedding professionals and create beautiful memories with WedPlan.
          </p>

          <div className="mt-7 flex items-center gap-3">
            
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="mb-6 text-lg font-bold">Quick Links</h3>

          <ul className="space-y-4">
            {quickLinks.map((link) => (
              <li key={link.name}>
                <Link
                  href={link.href}
                  className="flex items-center gap-2 text-sm text-white/60 transition hover:translate-x-1 hover:text-rose-400"
                >
                  <ArrowRight size={14} className="text-rose-400" />
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Our Services */}
        <div>
          <h3 className="mb-6 text-lg font-bold">Our Services</h3>

          <ul className="space-y-4">
            {serviceLinks.map((link) => (
              <li key={link.name}>
                <Link
                  href={link.href}
                  className="flex items-center gap-2 text-sm text-white/60 transition hover:translate-x-1 hover:text-rose-400"
                >
                  <ArrowRight size={14} className="text-rose-400" />
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Information */}
        <div>
          <h3 className="mb-6 text-lg font-bold">Get In Touch</h3>

          <ul className="space-y-5">
            <li className="flex items-start gap-3">
              <MapPin size={19} className="mt-1 shrink-0 text-rose-400" />
              <span className="text-sm leading-6 text-white/60">
                Chattogram, Bangladesh
              </span>
            </li>

            <li className="flex items-center gap-3">
              <Mail size={19} className="shrink-0 text-rose-400" />
              <a
                href="mailto:support@wedplan.com"
                className="text-sm text-white/60 transition hover:text-rose-400"
              >
                support@wedplan.com
              </a>
            </li>

            <li className="flex items-center gap-3">
              <Phone size={19} className="shrink-0 text-rose-400" />
              <span className="text-sm text-white/60">
                Contact support
              </span>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 py-6 text-center sm:flex-row sm:text-left lg:px-8">
          <p className="text-sm text-white/50">
            © 2026 WedPlan. All rights reserved.
          </p>

          <p className="flex items-center gap-1.5 text-sm text-white/50">
            Made with
            <Heart size={14} className="text-rose-400" fill="currentColor" />
            for your special day
          </p>
        </div>
      </div>
    </footer>
  );
}
