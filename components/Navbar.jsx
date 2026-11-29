"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import { useLanguage } from "@/contexts/LanguageContext";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();
  const { user, isAuthenticated, signOut } = useAuth();
  const { language, setLanguage, t } = useLanguage();

  const handleLogout = () => {
    signOut();
    setIsMenuOpen(false);
  };

  const closeMobileMenu = () => {
    setIsMenuOpen(false);
  };

  const isActiveLink = (path) => {
    if (path === "/") {
      return pathname === "/";
    }
    return pathname === path || pathname?.startsWith(`${path}/`);
  };

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About Us" },
    { href: "/appointment", label: "Appointments" },
    { href: "/patient-information", label: "Patient Information" },
    { href: "/contact", label: "Contact Us" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200/80">
      {/* Top Info Bar - Deep Navy (slate-900) with Cyan Accents */}
      <div className="bg-[#12304A] text-white text-sm py-2.5 px-4 sm:px-6 lg:px-10">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
          {/* Left: Address & Opening Hours */}
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-5 gap-y-1">
            <a
              href="https://www.google.com/maps/search/?api=1&query=1282+Trim+Road+Orleans+Ottawa"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-slate-200 hover:text-cyan-300 transition-colors"
            >
              <svg
                className="w-3.5 h-3.5 text-cyan-400 flex-shrink-0"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
              <span className="font-medium">
                1282 Trim Road, Unit B, Orléans, ON K4A 3N3
              </span>
            </a>

            <span className="hidden lg:inline-flex items-center gap-1.5 text-slate-300">
              <svg
                className="w-3.5 h-3.5 text-cyan-400 flex-shrink-0"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <span>Mon–Fri: 9:00 AM – 5:00 PM</span>
            </span>
          </div>

          {/* Right: Phone, Email & Language Selector */}
          <div className="flex flex-wrap items-center justify-center sm:justify-end gap-x-5 gap-y-1">
            <a
              href="tel:7052425090"
              className="inline-flex items-center gap-1.5 font-semibold text-white hover:text-cyan-300 transition-colors whitespace-nowrap"
            >
              <svg
                className="w-3.5 h-3.5 text-cyan-400 flex-shrink-0"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                />
              </svg>
              <span>705-242-5090</span>
            </a>

            <a
              href="mailto:contact@trimmedicalcentre.ca"
              className="hidden sm:inline-flex items-center gap-1.5 text-slate-200 hover:text-cyan-300 transition-colors"
            >
              <svg
                className="w-3.5 h-3.5 text-cyan-400 flex-shrink-0"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                />
              </svg>
              <span>contact@trimmedicalcentre.ca</span>
            </a>

            {/* Language Selector */}
            <div className="flex items-center space-x-1 bg-[#12304A]-800 px-2 py-0.5 rounded-md border border-slate-700">
              <svg
                className="w-3.5 h-3.5 text-cyan-400 flex-shrink-0"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129"
                />
              </svg>
              <select
                id="language-selector"
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="bg-transparent text-white text-sm font-medium focus:outline-none cursor-pointer"
                aria-label="Language Selector"
              >
                <option value="en" className="bg-[#12304A] text-white">
                  English
                </option>
                <option value="fr" className="bg-[#12304A] text-white">
                  Français
                </option>
                <option value="de" className="bg-[#12304A] text-white">
                  Deutsch
                </option>
                <option value="es" className="bg-[#12304A] text-white">
                  Español
                </option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <nav
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10"
        aria-label="Main Navigation"
      >
        <div className="flex justify-between items-center h-16 sm:h-20">
          {/* Official Clinic Logo */}
          <Link
            href="/"
            className="flex-shrink-0 block w-[116px] h-[44px] sm:w-[140px] sm:h-[52px]"
            onClick={closeMobileMenu}
          >
            <Image
              src="/TrimLOGO11.svg"
              alt="Trim Medical Centre"
              width={140}
              height={52}
              className="w-full h-full object-contain hover:opacity-90 transition-opacity"
              priority
            />
          </Link>

          {/* Desktop 5-Page Navigation Links */}
          <div className="hidden lg:flex items-center space-x-1 xl:space-x-1.5">
            {navLinks.map((link) => {
              const active = isActiveLink(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-3.5 py-2 rounded-lg text-base font-medium transition-all duration-200 whitespace-nowrap ${
                    active
                      ? "text-cyan-700 bg-cyan-50 font-semibold"
                      : "text-slate-700 hover:text-cyan-600 hover:bg-[#12304A]-50"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}

            {isAuthenticated &&
              (user?.role === "admin" || user?.role === "doctor") && (
                <Link
                  href="/admin"
                  className={`px-3.5 py-2 rounded-lg text-base font-medium transition-all duration-200 whitespace-nowrap ${
                    isActiveLink("/admin")
                      ? "text-cyan-700 bg-cyan-50 font-semibold"
                      : "text-slate-700 hover:text-cyan-600 hover:bg-[#12304A]-50"
                  }`}
                >
                  {t("nav_admin")}
                </Link>
              )}
          </div>

          {/* Right: Prominent Book an Appointment Button & Admin Profile */}
          <div className="hidden lg:flex items-center gap-3">
            <Link
              href="/appointment"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-700 text-white text-base font-semibold shadow-2xs hover:shadow-sm transition-all duration-200 whitespace-nowrap"
            >
              <span>Book an Appointment</span>
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </Link>

            {isAuthenticated && (
              <div className="relative group">
                <button
                  type="button"
                  className="flex items-center space-x-1.5 text-slate-700 hover:text-cyan-600 p-1.5 rounded-lg transition-colors"
                  aria-label="User menu"
                >
                  <div className="w-8 h-8 bg-[#12304A] rounded-full flex items-center justify-center text-white font-semibold text-xs">
                    {user?.firstName?.charAt(0) || "A"}
                  </div>
                </button>
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-lg py-1.5 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 border border-slate-200/80 z-50">
                  <div className="px-3.5 py-2 border-b border-slate-100">
                    <div className="text-xs font-semibold text-[#12304A] truncate">
                      {user?.firstName} {user?.lastName}
                    </div>
                    <div className="text-xs text-slate-500 mt-0.5 truncate">
                      {user?.email}
                    </div>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="block w-full text-left px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-cyan-50 hover:text-cyan-700 transition-colors"
                  >
                    {t("nav_signout")}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-2 lg:hidden">
            <Link
              href="/appointment"
              onClick={closeMobileMenu}
              className="inline-flex items-center justify-center px-3.5 py-2 rounded-lg bg-cyan-600 hover:bg-cyan-700 text-white text-xs sm:text-sm font-semibold shadow-2xs transition-colors whitespace-nowrap"
            >
              Book Now
            </Link>
            <button
              type="button"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-lg text-slate-700 hover:bg-[#12304A]-100 focus:outline-none focus:ring-2 focus:ring-cyan-600 transition-colors"
              aria-label="Toggle Menu"
              aria-expanded={isMenuOpen}
            >
              <svg
                className="h-6 w-6"
                stroke="currentColor"
                fill="none"
                viewBox="0 0 24 24"
              >
                {isMenuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {isMenuOpen && (
          <div className="lg:hidden border-t border-slate-100 py-4 space-y-1 bg-white">
            {navLinks.map((link) => {
              const active = isActiveLink(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={closeMobileMenu}
                  className={`flex items-center justify-between px-3.5 py-2.5 rounded-lg text-base font-medium transition-colors ${
                    active
                      ? "bg-cyan-50 text-cyan-700 font-semibold"
                      : "text-slate-700 hover:bg-[#12304A]-50"
                  }`}
                >
                  <span>{link.label}</span>
                  <svg
                    className="w-4 h-4 text-slate-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </Link>
              );
            })}

            <div className="pt-3 mt-2 border-t border-slate-100 flex flex-col gap-2 px-1">
              <Link
                href="/appointment"
                onClick={closeMobileMenu}
                className="w-full py-2.5 px-4 rounded-xl bg-cyan-600 hover:bg-cyan-700 text-white text-center font-semibold text-sm shadow-2xs transition-colors"
              >
                Book an Appointment
              </Link>
              <Link
                href="/waitlist"
                onClick={closeMobileMenu}
                className="w-full py-2.5 px-4 rounded-xl bg-cyan-50 hover:bg-cyan-100 text-cyan-700 border border-cyan-200 text-center font-semibold text-sm transition-colors"
              >
                Join Family Practice Waitlist
              </Link>
            </div>

            {isAuthenticated && (
              <div className="border-t border-slate-100 mt-3 pt-3 px-2">
                {(user?.role === "admin" || user?.role === "doctor") && (
                  <Link
                    href="/admin"
                    onClick={closeMobileMenu}
                    className="block px-3 py-2.5 rounded-lg text-base font-medium text-slate-800 hover:bg-[#12304A]-50"
                  >
                    {t("nav_admin")}
                  </Link>
                )}
                <button
                  onClick={handleLogout}
                  className="w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-slate-600 hover:bg-[#12304A]-50 transition-colors"
                >
                  {t("nav_signout")} ({user?.email})
                </button>
              </div>
            )}
          </div>
        )}
      </nav>
    </header>
  );
}
