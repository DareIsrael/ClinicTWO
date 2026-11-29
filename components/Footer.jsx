"use client";

import Link from "next/link";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#12304A] text-white border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-12 sm:py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 pb-10 border-b border-slate-800">
          {/* Column 1: Clinic Brand & Summary */}
          <div className="lg:col-span-5 space-y-3">
            <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Trim Medical Centre
            </h3>
            <p className="text-cyan-400 font-semibold text-base sm:text-lg">
              Family medicine. Closer to home.
            </p>
            <p className="text-slate-300 text-base leading-relaxed max-w-md">
              Compassionate, comprehensive healthcare for individuals and
              families at every stage of life on Trim Road in Orléans, Ottawa.
            </p>
            <div className="pt-2 flex flex-wrap gap-2.5">
              <Link
                href="/waitlist"
                className="inline-flex items-center px-4 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-sm sm:text-base font-semibold transition-colors"
              >
                Join Our Waitlist
              </Link>
              <Link
                href="/appointment"
                className="inline-flex items-center px-4 py-2.5 rounded-xl bg-[#12304A]-800 hover:bg-[#12304A]-700 text-white border border-slate-700 text-sm sm:text-base font-semibold transition-colors"
              >
                Book an Appointment
              </Link>
            </div>
          </div>

          {/* Column 2: Quick Navigation */}
          <div className="lg:col-span-3 space-y-2.5">
            <h4 className="text-sm font-bold uppercase tracking-wider text-cyan-400">
              Navigation
            </h4>
            <ul className="space-y-2 text-base text-slate-300">
              <li>
                <Link href="/" className="hover:text-cyan-300 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="hover:text-cyan-300 transition-colors"
                >
                  About Us &amp; Our Services
                </Link>
              </li>
              <li>
                <Link
                  href="/appointment"
                  className="hover:text-cyan-300 transition-colors"
                >
                  Appointments
                </Link>
              </li>
              <li>
                <Link
                  href="/patient-information"
                  className="hover:text-cyan-300 transition-colors"
                >
                  Patient Information
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="hover:text-cyan-300 transition-colors"
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact & Hours */}
          <div className="lg:col-span-4 space-y-2.5 text-base text-slate-300">
            <h4 className="text-sm font-bold uppercase tracking-wider text-cyan-400">
              Contact &amp; Location
            </h4>
            <p className="leading-relaxed">
              1282 Trim Road, Unit B
              <br />
              Orléans, ON K4A 3N3
            </p>
            <div className="space-y-1">
              <a
                href="tel:7052425090"
                className="block font-semibold text-white hover:text-cyan-300 transition-colors"
              >
                Tel: 705-242-5090
              </a>
              <span className="block text-slate-400 text-sm">
                Fax: (705) 408-3177
              </span>
              <a
                href="mailto:contact@trimmedicalcentre.ca"
                className="block text-cyan-300 hover:text-white transition-colors break-all"
              >
                contact@trimmedicalcentre.ca
              </a>
            </div>
            <p className="text-sm text-slate-300 pt-1">
              <strong className="text-white">Opening Hours:</strong>{" "}
              Monday–Friday, 9:00 AM – 5:00 PM
            </p>
          </div>
        </div>

        {/* Bottom Legal, Emergency Notice & Quick Policy Links */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-400">
          <div className="text-center sm:text-left space-y-1">
            <p className="text-slate-300 font-medium">
              For medical emergencies, call <strong className="text-white">911</strong> or go to the nearest emergency
              department.
            </p>
            <p>&copy; {currentYear} Trim Medical Centre. All rights reserved.</p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
            <Link
              href="/patient-information#policies"
              className="hover:text-white transition-colors"
            >
              Clinic Policies
            </Link>
            <span className="text-slate-700">·</span>
            <Link
              href="/patient-information#fees"
              className="hover:text-white transition-colors"
            >
              Uninsured Services
            </Link>
            <span className="text-slate-700">·</span>
            <Link
              href="/patient-information#faq"
              className="hover:text-white transition-colors"
            >
              FAQs
            </Link>
            <span className="text-slate-700">·</span>
            <Link
              href="/patient-information#ai"
              className="hover:text-white transition-colors"
            >
              AI Notice
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
