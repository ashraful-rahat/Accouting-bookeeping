"use client";

import Link from "next/link";
import {
  FaEnvelope,
  FaFacebookF,
  FaLinkedinIn,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaTwitter,
} from "react-icons/fa";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0F1A19] text-white">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Company Info */}
          <div>
            <div className="flex flex-col leading-none gap-1 mb-5">
              <div className="flex items-baseline gap-px">
                <span className="text-2xl font-black tracking-[-1px] leading-none text-white">
                  Hisab
                </span>
                <span className="text-2xl font-black tracking-[-1px] leading-none text-teal-500">
                  BD
                </span>
              </div>
              <span className="text-[10px] font-semibold tracking-[1.8px] uppercase text-teal-300">
                Accounting & Tax
              </span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-5">
              Professional accounting and financial services for businesses and
              individuals across Bangladesh since 2015.
            </p>
            <div className="flex gap-3">
              <a
                href="#"
                className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-teal-600 transition-colors"
                aria-label="Facebook"
              >
                <FaFacebookF className="w-4 h-4 text-white" />
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-teal-600 transition-colors"
                aria-label="LinkedIn"
              >
                <FaLinkedinIn className="w-4 h-4 text-white" />
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-teal-600 transition-colors"
                aria-label="Twitter"
              >
                <FaTwitter className="w-4 h-4 text-white" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-base font-semibold text-white mb-5">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {[
                { label: "Home", href: "/" },
                { label: "About Us", href: "/about" },
                { label: "Services", href: "/services" },
                { label: "Pricing", href: "/pricing" },
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-gray-400 text-sm hover:text-teal-400 transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Links */}
          <div>
            <h3 className="text-base font-semibold text-white mb-5">
              Our Services
            </h3>
            <ul className="space-y-3">
              {[
                { label: "Tax Advisory", href: "/services#tax" },
                { label: "Business Accounting", href: "/services#accounting" },
                { label: "Audit & Assurance", href: "/services#audit" },
                { label: "Corporate Advisory", href: "/services#advisory" },
              ].map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-gray-400 text-sm hover:text-teal-400 transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-base font-semibold text-white mb-5">
              Get in Touch
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <FaMapMarkerAlt className="w-4 h-4 text-teal-400 mt-0.5 flex-shrink-0" />
                <span className="text-gray-400 text-sm">
                  House #12, Road #05, Block #C
                  <br />
                  Banani, Dhaka-1213, Bangladesh
                </span>
              </li>
              <li className="flex items-center gap-3">
                <FaPhoneAlt className="w-4 h-4 text-teal-400 flex-shrink-0" />
                <a
                  href="tel:+880123456789"
                  className="text-gray-400 text-sm hover:text-teal-400 transition-colors"
                >
                  +880 1234 56789
                </a>
              </li>
              <li className="flex items-center gap-3">
                <FaEnvelope className="w-4 h-4 text-teal-400 flex-shrink-0" />
                <a
                  href="mailto:info@hisabbd.com"
                  className="text-gray-400 text-sm hover:text-teal-400 transition-colors"
                >
                  info@hisabbd.com
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-xs">
              &copy; {currentYear} HisabBD. All rights reserved.
            </p>
            <div className="flex gap-6">
              <Link
                href="/privacy"
                className="text-gray-400 text-xs hover:text-teal-400 transition-colors"
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms"
                className="text-gray-400 text-xs hover:text-teal-400 transition-colors"
              >
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
