import Image from "next/image";
import Link from "next/link";
import DoctorAvatar from "@/components/DoctorAvatar";

export default function BookAppointment() {
  // Extensible physician booking directory
  const physicianDirectory = [
    {
      id: "dr-ahmad-bayaa",
      name: "Dr. Ahmad Bayaa",
      subtitle: "Family Physician · Registered patients only",
      badge: "English & Arabic",
      avatarVariant: "bayaa",
      bookingUrl:
        "https://ocean.cognisantmd.com/online-booking/ebd1ccdc-7fe3-481e-acc3-b7455f15322e",
      available: true,
    },
    {
      id: "dr-nnamdi-ekpunobi",
      name: "Dr. Nnamdi Ekpunobi",
      subtitle: "Family Physician · Online booking coming soon",
      badge: "MBBS · MRCGP · CCFP",
      image: "/images/dr-nnamdi-ekpunobi.jpg",
      waitlistHref: "/waitlist",
      available: true,
    },
  ];

  const preparationChecklist = [
    "Bring your valid Ontario health card (OHIP), where applicable.",
    "Arrive on time (at least 10 minutes early) for your appointment.",
    "Complete any intake or pre-visit forms sent before your visit.",
    "Bring an up-to-date list of medications or your medication bottles.",
    "Notify us at least 24 hours in advance if you need to cancel or reschedule.",
    "Review our clinic policies and uninsured services information before attending.",
  ];

  return (
    <div className="min-h-screen bg-white text-slate-600">
      {/* Hero Section & 3 Top Pathway Cards */}
      <section className="bg-[#12304A]-50 border-b border-slate-200/80 py-10 sm:py-14 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 text-center">
          <div className="hero-badge inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-50 border border-cyan-200/80 text-cyan-700 text-sm font-semibold uppercase tracking-wider mb-3">
            {/* <span className="w-2 h-2 rounded-full bg-cyan-600"></span> */}
            <span>Accessing Care at Trim</span>
          </div>
          <h1 className="hero-heading text-4xl sm:text-5xl font-bold text-[#12304A] tracking-tight mb-3">
            Book an appointment
          </h1>
          <p className="hero-sub text-slate-600 text-lg sm:text-xl max-w-2xl mx-auto mb-10">
            Whether you&apos;re looking for a family doctor, already registered
            with us or need walk-in care, choose the option that applies to you.
          </p>

          {/* 3 Top Pathway Jump Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto text-center">
            <article className="bg-white rounded-2xl p-6 sm:p-7 border border-slate-200/80 shadow-2xs clinical-card flex flex-col items-center">
              <div className="w-13 h-13 rounded-xl bg-cyan-50 text-cyan-600 border border-cyan-100 flex items-center justify-center mb-4">
                <svg
                  className="w-6 h-6"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                >
                  <circle cx="12" cy="7" r="4" />
                  <path d="M3 22v-3a9 9 0 0 1 18 0v3M20 4v6m-3-3h6" />
                </svg>
              </div>
              <h2 className="text-2xl font-bold text-[#12304A] mb-2">
                New patients
              </h2>
              <p className="text-slate-600 text-base mb-6">
                Looking for a family doctor in Orléans?
              </p>
              <a
                href="#new"
                className="mt-auto inline-flex items-center justify-center w-full px-5 py-3 rounded-xl bg-cyan-600 hover:bg-cyan-700 text-white font-semibold text-base transition-colors"
              >
                Join our waitlist
              </a>
            </article>

            <article className="bg-white rounded-2xl p-6 sm:p-7 border border-slate-200/80 shadow-2xs clinical-card flex flex-col items-center">
              <div className="w-13 h-13 rounded-xl bg-cyan-50 text-cyan-600 border border-cyan-100 flex items-center justify-center mb-4">
                <svg
                  className="w-6 h-6"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                >
                  <rect x="3" y="5" width="18" height="16" rx="3" />
                  <path d="M3 10h18M7 2v6m10-6v6m-9 7 3 3 5-5" />
                </svg>
              </div>
              <h2 className="text-2xl font-bold text-[#12304A] mb-2">
                Existing patients
              </h2>
              <p className="text-slate-600 text-base mb-6">
                Already registered with a physician at Trim?
              </p>
              <a
                href="#existing"
                className="mt-auto inline-flex items-center justify-center w-full px-5 py-3 rounded-xl bg-cyan-600 hover:bg-cyan-700 text-white font-semibold text-base transition-colors"
              >
                Book with your doctor
              </a>
            </article>

            <article className="bg-white rounded-2xl p-6 sm:p-7 border border-slate-200/80 shadow-2xs clinical-card flex flex-col items-center">
              <div className="w-13 h-13 rounded-xl bg-cyan-50 text-cyan-600 border border-cyan-100 flex items-center justify-center mb-4">
                <svg
                  className="w-6 h-6"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                >
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 6v12M6 12h12" />
                </svg>
              </div>
              <h2 className="text-2xl font-bold text-[#12304A] mb-2">
                Walk-in care
              </h2>
              <p className="text-slate-600 text-base mb-6">
                Need care for a non-emergency concern?
              </p>
              <a
                href="#walkin"
                className="mt-auto inline-flex items-center justify-center w-full px-5 py-3 rounded-xl bg-cyan-600 hover:bg-cyan-700 text-white font-semibold text-base transition-colors"
              >
                Check availability
              </a>
            </article>
          </div>
        </div>
      </section>

      {/* Emergency Notice Strip - Unified Navy/Cyan Palette */}
      <div className="bg-[#12304A] text-slate-200 py-3 px-4 text-sm sm:text-base">
        <div className="max-w-7xl mx-auto flex items-center justify-center gap-2 text-center">
          <svg
            className="w-4 h-4 text-cyan-400 flex-shrink-0"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.35 16.5c-.77.833.192 2.5 1.732 2.5z"
            />
          </svg>
          <span>
            <strong className="text-white">Medical emergency?</strong> Call 911
            or go to the nearest emergency department. Online booking is not
            intended for emergencies.
          </span>
        </div>
      </div>

      {/* Pathway 1: New Patients (#new) */}
      <section id="new" className="py-14 sm:py-20 bg-white scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left Column: Explanation & Waitlist Link */}
            <div className="lg:col-span-6 space-y-4">
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-cyan-50 border border-cyan-100 text-cyan-700 text-sm font-semibold uppercase tracking-wider">
                01 / New Patients
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#12304A] tracking-tight">
                Looking for a family doctor?
              </h2>
              <p className="text-slate-600 text-lg sm:text-xl leading-relaxed">
                We are welcoming new patients to Trim Medical Centre. Join our
                family practice waitlist and our team will contact you as
                meet-and-greet appointments become available.
              </p>

              {/* Meet & Greet Availability Note */}
              <div className="bg-cyan-50/70 border-l-4 border-l-cyan-600 border border-cyan-100 rounded-r-xl p-4 text-base text-slate-700 space-y-1.5">
                <p className="font-bold text-[#12304A]">
                  Meet-and-Greet &amp; Waitlist Outreach Update
                </p>
                <p>
                  Dr. Ahmad Bayaa is available for meet-and-greet appointments
                  from <strong>November 23</strong>. Our team is currently
                  contacting people on the waitlist to arrange appointments. If
                  you are already registered on our waitlist, you do not need to
                  register again.
                </p>
              </div>

              <div className="pt-2">
                <Link
                  href="/waitlist"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-cyan-600 hover:bg-cyan-700 text-white font-semibold text-base sm:text-lg shadow-xs transition-colors"
                >
                  <span>Join our family practice waitlist</span>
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
              </div>

              <p className="text-sm sm:text-base text-slate-500 pt-1">
                <strong className="text-slate-700">Important:</strong> Please
                wait until your registration is confirmed before leaving your
                current family physician.
              </p>
            </div>

            {/* Right Column: How It Works Card */}
            <div className="lg:col-span-6 bg-[#12304A]-50 rounded-2xl p-6 sm:p-8 border border-slate-200/80">
              <h3 className="text-2xl font-bold text-[#12304A] mb-5">
                How the registration process works
              </h3>
              <ol className="space-y-4">
                {[
                  {
                    step: "1",
                    title: "Complete the online waitlist form",
                    desc: "Submit your contact and Ontario health card details through our secure online waitlist registration.",
                  },
                  {
                    step: "2",
                    title: "Our team contacts you to arrange a meet-and-greet",
                    desc: "As capacity opens, our staff reaches out directly to schedule your introductory appointment.",
                  },
                  {
                    step: "3",
                    title: "Attend your appointment with the physician",
                    desc: "Meet the physician to discuss your medical history and ongoing primary care needs.",
                  },
                  {
                    step: "4",
                    title:
                      "Complete registration if accepted into the practice",
                    desc: "Once mutually confirmed, your formal rostered registration with the family physician is completed.",
                  },
                ].map((item) => (
                  <li key={item.step} className="flex items-start gap-3.5">
                    <span className="w-7 h-7 rounded-full bg-cyan-600 text-white text-sm font-bold flex items-center justify-center flex-shrink-0 mt-0.5">
                      {item.step}
                    </span>
                    <div>
                      <p className="text-base sm:text-lg font-bold text-[#12304A]">
                        {item.title}
                      </p>
                      <p className="text-sm sm:text-base text-slate-600 mt-0.5">
                        {item.desc}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>

              <div className="mt-6 pt-4 border-t border-slate-200/80 text-sm text-slate-500 leading-relaxed">
                <strong className="text-slate-700">Please note:</strong> Joining
                the waitlist or attending a meet-and-greet appointment does not
                automatically register you with a family physician.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pathway 2: Existing Patients (#existing) */}
      <section
        id="existing"
        className="py-14 sm:py-20 bg-[#12304A]-50 border-y border-slate-200/80 scroll-mt-24"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="max-w-3xl mb-8">
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-cyan-50 border border-cyan-100 text-cyan-700 text-sm font-semibold uppercase tracking-wider mb-2.5">
              02 / Existing Patients
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#12304A] tracking-tight mb-3">
              Book with your family physician
            </h2>
            <p className="text-slate-600 text-lg sm:text-xl">
              Already registered at Trim? Select your own family physician below
              to book an eligible appointment online.
            </p>
          </div>

          {/* Physician Booking Cards Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {physicianDirectory.map((doc) => (
              <div
                key={doc.id}
                className="bg-white rounded-2xl p-6 sm:p-7 border border-slate-200/80 shadow-2xs clinical-card flex flex-col sm:flex-row items-center gap-6"
              >
                {doc.image ? (
                  <div className="w-28 h-32 sm:w-32 sm:h-36 flex-shrink-0 rounded-2xl overflow-hidden border border-slate-200/80 bg-white">
                    <Image
                      src={doc.image}
                      alt={doc.name}
                      width={256}
                      height={288}
                      sizes="128px"
                      quality={85}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                ) : (
                  <DoctorAvatar
                    variant={doc.avatarVariant}
                    className="w-28 h-32 sm:w-32 sm:h-36 flex-shrink-0"
                  />
                )}

                <div className="flex-1 text-center sm:text-left space-y-2.5 w-full">
                  {doc.badge && (
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-sm font-semibold bg-cyan-50 text-cyan-700 border border-cyan-100">
                      <span>{doc.badge}</span>
                    </div>
                  )}
                  <h3 className="text-2xl sm:text-3xl font-bold text-[#12304A]">
                    {doc.name}
                  </h3>
                  <p className="text-slate-500 text-base font-medium">
                    {doc.subtitle}
                  </p>
                  <div className="pt-2">
                    {doc.bookingUrl ? (
                      <a
                        href={doc.bookingUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center w-full sm:w-auto gap-2 px-6 py-3 rounded-xl bg-cyan-600 hover:bg-cyan-700 text-white font-semibold text-base shadow-2xs transition-colors"
                      >
                        <span>Book an appointment</span>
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
                            d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                          />
                        </svg>
                      </a>
                    ) : doc.waitlistHref ? (
                      <Link
                        href={doc.waitlistHref}
                        className="inline-flex items-center justify-center w-full sm:w-auto gap-2 px-6 py-3 rounded-xl bg-cyan-600 hover:bg-cyan-700 text-white font-semibold text-base shadow-2xs transition-colors"
                      >
                        <span>Join Our Waitlist</span>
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
                    ) : null}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 bg-white rounded-xl p-4 border border-slate-200/80 flex items-start sm:items-center gap-3 text-sm sm:text-base text-slate-600">
            <svg
              className="w-5 h-5 text-cyan-600 flex-shrink-0 mt-0.5 sm:mt-0"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <p>
              <strong className="text-[#12304A]">Important reminder:</strong>{" "}
              Please only book appointments with the family physician you are
              registered with. If your appointment type is not available online,
              please contact reception at{" "}
              <a
                href="tel:7052425090"
                className="text-cyan-600 font-semibold hover:underline"
              >
                705-242-5090
              </a>{" "}
              for assistance.
            </p>
          </div>
        </div>
      </section>

      {/* Pathway 3: Walk-In Patients (#walkin) */}
      <section id="walkin" className="py-14 sm:py-20 bg-white scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-4">
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-cyan-50 border border-cyan-100 text-cyan-700 text-sm font-semibold uppercase tracking-wider">
                03 / Walk-In Care
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#12304A] tracking-tight">
                Need medical attention?
              </h2>
              <p className="text-slate-600 text-lg sm:text-xl leading-relaxed">
                Walk-in appointments are subject to physician schedules and
                clinic capacity. Patients are welcome to visit the clinic in
                person during our opening hours without a prior appointment,
                although wait times may apply and same-day consultations are
                subject to availability.
              </p>
              <div className="pt-2 flex flex-wrap gap-3">
                <Link
                  href="/book-appointment"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-cyan-600 hover:bg-cyan-700 text-white font-semibold text-base sm:text-lg shadow-xs transition-colors"
                >
                  <span>Check walk-in availability</span>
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
                <a
                  href="tel:7052425090"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-white hover:bg-cyan-50 text-cyan-700 border border-cyan-200 font-semibold text-base sm:text-lg transition-colors"
                >
                  <span>Call Reception</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 bg-[#12304A]-50 rounded-2xl p-6 sm:p-8 border border-slate-200/80 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-cyan-50 text-cyan-600 border border-cyan-100 flex items-center justify-center flex-shrink-0">
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.8}
                      d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-[#12304A]">
                    Walk-in availability &amp; hours
                  </h3>
                  <p className="text-sm sm:text-base text-slate-500">
                    Monday–Friday: 9:00 AM – 5:00 PM
                  </p>
                </div>
              </div>

              <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
                Check our online walk-in booking system for available time slots
                before visiting the clinic, or visit us in person at{" "}
                <strong className="text-slate-800">
                  1282 Trim Road, Unit B, Orléans
                </strong>{" "}
                during opening hours.
              </p>

              <p className="text-sm text-slate-500 bg-white p-3.5 rounded-xl border border-slate-200/80 leading-relaxed">
                Availability may change depending on daily physician schedules
                and clinic capacity. If no online appointments are listed,
                please check again or contact reception at{" "}
                <a
                  href="tel:7052425090"
                  className="text-cyan-600 font-semibold hover:underline"
                >
                  705-242-5090
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Preparing for Your Appointment */}
      <section className="py-14 sm:py-20 bg-[#12304A]-50 border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="max-w-2xl mb-8">
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-cyan-50 border border-cyan-100 text-cyan-700 text-sm font-semibold uppercase tracking-wider mb-2.5">
              Before Your Visit
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#12304A] tracking-tight">
              Preparing for your appointment
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            {preparationChecklist.map((item, idx) => (
              <div
                key={idx}
                className="bg-white rounded-xl p-4 border border-slate-200/80 flex items-start gap-3 shadow-2xs"
              >
                <span className="w-6 h-6 rounded-full bg-cyan-50 text-cyan-600 border border-cyan-100 font-bold text-sm flex items-center justify-center flex-shrink-0 mt-0.5">
                  ✓
                </span>
                <span className="text-base sm:text-lg font-medium text-slate-800">
                  {item}
                </span>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <Link
              href="/patient-information#policies"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white hover:bg-cyan-50 text-cyan-700 border border-cyan-200 font-semibold text-base sm:text-lg transition-colors shadow-2xs"
            >
              <span>View clinic policies &amp; patient information</span>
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
          </div>
        </div>
      </section>

      {/* Bottom CTA Section */}
      <section className="bg-cyan-600 text-white py-12 sm:py-16 text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-10 space-y-4">
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Need help booking?
          </h2>
          <p className="text-cyan-50 text-lg sm:text-xl max-w-xl mx-auto">
            Our reception team is here to help you choose the appropriate
            appointment.
          </p>
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <a
              href="tel:7052425090"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-white text-cyan-700 hover:bg-cyan-50 font-semibold text-base sm:text-lg shadow-xs transition-all"
            >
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
                  d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                />
              </svg>
              <span>Call 705-242-5090</span>
            </a>
            <Link
              href="/contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-transparent hover:bg-white/10 text-white border border-white font-semibold text-base sm:text-lg transition-all"
            >
              <span>Contact Us Online</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
