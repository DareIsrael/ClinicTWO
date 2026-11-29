import Link from "next/link";
import Image from "next/image";
import Announcements from "@/components/Announcements";
import TeaserBanner from "@/components/TeaserBanner";
import dbConnect from "@/utils/db";
import Announcement from "@/models/Announcement";
import Teaser from "@/models/Teaser";

export const revalidate = 30;

async function getInitialHomepageBanners() {
  try {
    const queryPromise = (async () => {
      await dbConnect();
      const [announcements, teasers] = await Promise.all([
        Announcement.find({
          isActive: true,
          $or: [
            { endDate: { $exists: false } },
            { endDate: null },
            { endDate: { $gt: new Date() } },
          ],
        })
          .sort({ priority: -1, createdAt: -1 })
          .select("title content type priority isActive")
          .lean(),
        Teaser.find({ isPublished: true })
          .sort({ createdAt: -1 })
          .limit(1)
          .select("headline message buttonText buttonLink isPublished")
          .lean(),
      ]);

      return {
        initialAnnouncements: JSON.parse(JSON.stringify(announcements || [])),
        initialTeaser: teasers?.[0]
          ? JSON.parse(JSON.stringify(teasers[0]))
          : null,
      };
    })();

    const timeoutPromise = new Promise((resolve) =>
      setTimeout(
        () =>
          resolve({
            initialAnnouncements: undefined,
            initialTeaser: undefined,
          }),
        2000,
      ),
    );

    return await Promise.race([queryPromise, timeoutPromise]);
  } catch {
    return {
      initialAnnouncements: undefined,
      initialTeaser: undefined,
    };
  }
}

export default async function Home() {
  const { initialAnnouncements, initialTeaser } =
    await getInitialHomepageBanners();

  const pathways = [
    {
      title: "New patients",
      description:
        "Looking for a family doctor? Register your interest and our team will contact you as appointments become available.",
      buttonText: "Join Our Waitlist",
      href: "/waitlist",
      badge: "Family Practice Waitlist",
      icon: (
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
            d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z"
          />
        </svg>
      ),
    },
    {
      title: "Existing patients",
      description:
        "Already registered with us? Book an appointment online directly with your family physician.",
      buttonText: "Book With Your Doctor",
      href: "/appointment#existing",
      badge: "Registered Patients",
      icon: (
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
            d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
          />
        </svg>
      ),
    },
    {
      title: "Walk-in care",
      description:
        "Need care for a non-emergency concern? Check available walk-in appointments or visit us during clinic hours.",
      buttonText: "Check Availability",
      href: "/book-appointment",
      badge: "Subject to Capacity",
      icon: (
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
      ),
    },
  ];

  const generations = [
    {
      title: "Young families & children",
      subtitle: "Infants, children & parents",
      description:
        "Well-child visits, routine childhood immunizations, developmental check-ups and attentive primary care for growing families.",
      image:
        "/Trim_Pic.png",
      alt: "Parent and child smiling together",
    },
    {
      title: "Adults & working professionals",
      subtitle: "Preventive & everyday health",
      description:
        "Preventive health screenings, women's and men's health, mental wellness support, medical forms and timely acute care.",
      image:
        "/Trim_Pic2.jpg",
      alt: "Adult patient in a welcoming healthcare setting",
    },
    {
      title: "Older adults & seniors",
      subtitle: "Continuity & chronic care",
      description:
        "Long-term relationship-based care, chronic condition management, medication reviews and coordinated support for healthy aging.",
      image:
        "/Trim_Pic3.jpg",
      alt: "Senior couple smiling outdoors",
    },
  ];

  const patientInfoLinks = [
    {
      title: "Clinic Policies",
      description:
        "Understand your rights, patient responsibilities, appointment arrival guidelines and our 24-hour cancellation policy.",
      href: "/patient-information#policies",
      icon: (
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
            d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
          />
        </svg>
      ),
    },
    {
      title: "Uninsured Services",
      description:
        "Browse our categorized fee schedule for non-OHIP medical notes, driver's medicals, third-party forms and records.",
      href: "/patient-information#fees",
      icon: (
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
            d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
          />
        </svg>
      ),
    },
    {
      title: "Frequently Asked Questions",
      description:
        "Quick answers about new patient registration, the waitlist process, online booking, walk-in visits and prescriptions.",
      href: "/patient-information#faq",
      icon: (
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
            d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
      ),
    },
    {
      title: "Use of AI in Your Care",
      description:
        "Learn how AI-assisted clinical documentation helps our physicians focus on you, and how your choice and PHIPA privacy are protected.",
      href: "/patient-information#ai",
      icon: (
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
            d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
          />
        </svg>
      ),
    },
  ];

  return (
    <div className="min-h-screen bg-white text-[#12304A]">
      {/* Hero Section - Clean Split Layout on Light Cool Grey / Cyan Tint */}
      <section className="bg-cyan-50 border-b border-slate-200/80 pt-3 pb-12 sm:pt-4 sm:pb-16 lg:pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          {/* Live Admin Announcements & Teaser Banner */}
          <Announcements initialAnnouncements={initialAnnouncements} />
          <TeaserBanner initialTeaser={initialTeaser} />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Column: Text & CTAs */}
            <div className="lg:col-span-6 space-y-5 text-center lg:text-left">
              <div className="hero-badge inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-50 border border-cyan-200/80 text-cyan-700 text-sm font-semibold uppercase tracking-wider">
               
                <span>Welcoming New Patients</span>
              </div>

              <h1 className="hero-heading text-4xl sm:text-5xl lg:text-[56px] font-bold text-[#12304A] leading-[1.12] tracking-tight">
                Family medicine.
                <br />
                <span className="text-cyan-600">Closer to home.</span>
              </h1>

              <p className="hero-sub text-lg sm:text-xl text-slate-600 leading-relaxed max-w-xl mx-auto lg:mx-0">
                Compassionate, comprehensive healthcare for you and your family,
                right here on Trim Road, Orléans.
              </p>

              <div className="hero-cta flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-1">
                <Link
                  href="/waitlist"
                  className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-cyan-600 hover:bg-cyan-700 text-white font-semibold text-base sm:text-lg shadow-xs hover:shadow-sm transition-all duration-200"
                >
                  <span>Find a Family Doctor</span>
                  <svg
                    className="w-4 h-4 group-hover:translate-x-0.5 transition-transform"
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

                <Link
                  href="/appointment"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white hover:bg-cyan-50 text-cyan-700 border border-cyan-200 hover:border-cyan-300 font-semibold text-base sm:text-lg transition-all duration-200"
                >
                  <span>Book an Appointment</span>
                </Link>
              </div>
            </div>

            {/* Right Column: Family Imagery */}
            <div className="lg:col-span-6">
              <div className="relative rounded-2xl overflow-hidden shadow-sm border border-slate-200/80 bg-slate-100 aspect-[4/3]">
                <Image
                  src="/Trim_Pic4.jpg"
                  alt="Warm multigenerational family smiling together"
                  fill
                  priority
                  fetchPriority="high"
                  quality={80}
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <div className="absolute bottom-4 left-4 right-4 sm:bottom-5 sm:left-5 sm:right-5 bg-white/95 backdrop-blur-xs rounded-xl p-3.5 sm:p-4 shadow-sm border border-slate-200/80 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-cyan-50 text-cyan-600 flex items-center justify-center flex-shrink-0 border border-cyan-100">
                      <svg
                        className="w-5 h-5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                        />
                      </svg>
                    </div>
                    <div>
                      <p className="text-sm sm:text-base font-bold text-[#12304A]">
                        Patient-Centred Family Practice
                      </p>
                      <p className="text-xs sm:text-sm text-slate-500">
                        Accepting waitlist registrations for new patients
                      </p>
                    </div>
                  </div>
                  <Link
                    href="/waitlist"
                    className="hidden sm:inline-flex items-center px-3.5 py-1.5 rounded-lg bg-cyan-600 hover:bg-cyan-700 text-white text-sm font-semibold transition-colors whitespace-nowrap"
                  >
                    Register →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      
      {/* Three Clearly Defined Patient Pathways (#access) */}
      <section id="access" className="py-14 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="reveal-on-scroll text-center max-w-2xl mx-auto mb-10 sm:mb-12">
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-cyan-50 border border-cyan-100 text-cyan-700 text-sm font-semibold uppercase tracking-wider mb-3">
              Accessing Care
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#12304A] tracking-tight mb-3">
              How can we help you today?
            </h2>
            <p className="text-slate-600 text-lg">
              Choose the option that best suits your healthcare needs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {pathways.map((item, idx) => (
              <div
                key={idx}
                className="reveal-on-scroll group bg-white rounded-2xl p-6 sm:p-7 border border-slate-200/80 shadow-2xs clinical-card flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-5">
                    <div className="w-12 h-12 rounded-xl bg-cyan-50 text-cyan-600 border border-cyan-100 group-hover:bg-cyan-600 group-hover:text-white flex items-center justify-center transition-colors duration-300">
                      {item.icon}
                    </div>
                    <span className="px-2.5 py-1 rounded-full text-sm font-medium bg-[#12304A]-100 text-slate-600">
                      {item.badge}
                    </span>
                  </div>

                  <h3 className="text-2xl font-bold text-[#12304A] mb-2">
                    {item.title}
                  </h3>
                  <p className="text-slate-600 text-base sm:text-lg leading-relaxed mb-6">
                    {item.description}
                  </p>
                </div>

                <Link
                  href={item.href}
                  className="inline-flex items-center justify-center w-full gap-2 px-5 py-3 rounded-xl bg-cyan-600 hover:bg-cyan-700 text-white font-semibold text-base transition-all shadow-2xs"
                >
                  <span>{item.buttonText}</span>
                  <svg
                    className="w-4 h-4 group-hover:translate-x-0.5 transition-transform"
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
            ))}
          </div>

          <p className="text-sm sm:text-base text-slate-500 text-center mt-8">
            Walk-in appointments are subject to availability.{" "}
            <strong className="text-slate-800">
              For medical emergencies, call 911
            </strong>{" "}
            or visit your nearest hospital emergency department.
          </p>
        </div>
      </section>

      {/* Welcome / Brief Introduction to Trim Medical Centre */}
      <section className="py-14 sm:py-20 bg-slate-50 border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="reveal-on-scroll lg:col-span-6">
              <div className="relative rounded-2xl overflow-hidden shadow-xs border border-slate-200/80 aspect-[4/3] bg-slate-100">
                <Image
                  src="/Trim_Rec.jpeg"
                  alt="Trim Medical Centre Reception Area"
                  width={900}
                  height={675}
                  quality={75}
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="reveal-on-scroll lg:col-span-6 space-y-4">
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-cyan-50 border border-cyan-100 text-cyan-700 text-sm font-semibold uppercase tracking-wider">
                Welcome to Trim Medical Centre
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#12304A] tracking-tight leading-tight">
                Your health. Your family. Your community.
              </h2>
              <p className="text-slate-600 text-lg sm:text-xl leading-relaxed">
                We believe quality healthcare starts with trust, compassion and
                meaningful relationships.
              </p>
              <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
                Our growing team is committed to providing comprehensive,
                patient-centred care at every stage of life. From preventive
                health screenings and childhood care to chronic disease
                management, we work alongside you to support your long-term
                wellbeing.
              </p>
              <div className="pt-2">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white hover:bg-cyan-50 text-cyan-700 border border-cyan-200 hover:border-cyan-300 font-semibold text-base sm:text-lg transition-colors shadow-2xs"
                >
                  <span>Learn More About Us</span>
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
          </div>
        </div>
      </section>

      {/* Our Approach to Care: Here for Every Generation */}
      <section className="py-14 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="reveal-on-scroll text-center max-w-2xl mx-auto mb-10 sm:mb-12">
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-cyan-50 border border-cyan-100 text-cyan-700 text-sm font-semibold uppercase tracking-wider mb-3">
              Our Approach to Care
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#12304A] tracking-tight mb-3">
              Here for every generation.
            </h2>
            <p className="text-slate-600 text-lg">
              Personalized family medical care tailored to every stage of life.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {generations.map((gen, idx) => (
              <div
                key={idx}
                className="reveal-on-scroll group bg-white rounded-2xl overflow-hidden border border-slate-200/80 shadow-2xs clinical-card flex flex-col"
              >
                <div className="relative h-56 w-full overflow-hidden bg-slate-100">
                  <Image
                    src={gen.image}
                    alt={gen.alt}
                    width={600}
                    height={400}
                    quality={75}
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-xs px-3 py-1 rounded-full text-sm font-semibold text-cyan-700 border border-cyan-100 shadow-2xs">
                    {gen.subtitle}
                  </div>
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-2xl font-bold text-[#12304A] mb-2">
                      {gen.title}
                    </h3>
                    <p className="text-slate-600 text-base leading-relaxed">
                      {gen.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Core Care Pillars Strip */}
          <div className="reveal-on-scroll mt-10 bg-[#12304A]-50 border border-slate-200/80 rounded-2xl p-4 sm:p-5 text-center">
            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm sm:text-base font-semibold text-slate-800">
              <span className="inline-flex items-center gap-2">
              
                Compassionate care
              </span>
              <span className="inline-flex items-center gap-2">
                {/* <span className="w-2 h-2 rounded-full bg-cyan-600"></span> */}
                Healthcare for all ages
              </span>
              <span className="inline-flex items-center gap-2">
                {/* <span className="w-2 h-2 rounded-full bg-cyan-600"></span> */}
                Convenient online booking
              </span>
              <span className="inline-flex items-center gap-2">
                {/* <span className="w-2 h-2 rounded-full bg-cyan-600"></span> */}
               A welcoming and inclusive environment
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Helpful Patient Information & Brief AI Notice (#info) */}
      <section
        id="info"
        className="py-14 sm:py-20 bg-[#12304A]-50 border-y border-slate-200/80"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="reveal-on-scroll flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-10">
            <div>
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-cyan-50 border border-cyan-100 text-cyan-700 text-sm font-semibold uppercase tracking-wider mb-2.5">
                Patient Resources
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#12304A] tracking-tight">
                Helpful patient information
              </h2>
            </div>
            <Link
              href="/patient-information"
              className="inline-flex items-center gap-1.5 text-base font-semibold text-cyan-600 hover:text-cyan-800 transition-colors"
            >
              <span>View all patient information</span>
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

          {/* 4 Quick Links Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-6">
            {patientInfoLinks.map((info, idx) => (
              <Link
                key={idx}
                href={info.href}
                className="reveal-on-scroll group bg-white rounded-2xl p-6 border border-slate-200/80 shadow-2xs clinical-card flex items-start gap-4"
              >
                <div className="w-12 h-12 rounded-xl bg-cyan-50 text-cyan-600 border border-cyan-100 group-hover:bg-cyan-600 group-hover:text-white flex items-center justify-center flex-shrink-0 transition-colors">
                  {info.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <h3 className="text-xl font-bold text-[#12304A] group-hover:text-cyan-700 transition-colors">
                      {info.title}
                    </h3>
                    <svg
                      className="w-4 h-4 text-cyan-600 group-hover:translate-x-1 transition-transform flex-shrink-0"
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
                  </div>
                  <p className="text-slate-600 text-base leading-relaxed">
                    {info.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>

          {/* Brief AI Notice Card linking to full notice on Patient Information page */}
          <div className="reveal-on-scroll bg-white rounded-2xl p-6 sm:p-7 border-l-4 border-l-cyan-600 border border-slate-200/80 shadow-2xs flex flex-col lg:flex-row lg:items-center justify-between gap-5">
            <div className="space-y-1.5 max-w-3xl">
              <div className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-cyan-700">
                <span>Important Patient Notice</span>
                <span>•</span>
                <span>Your Care · Your Choice · Your Privacy</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-[#12304A]">
                Important Notice: Use of AI in Your Care
              </h3>
              <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
                Our physicians may use AI-assisted tools to support clinical
                documentation during consultations so they can focus more fully
                on listening to you. Participation is voluntary—learn more about
                patient consent, PHIPA privacy and how these tools are used.
              </p>
            </div>

            <div className="flex-shrink-0">
              <Link
                href="/patient-information#ai"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-cyan-50 hover:bg-cyan-600 text-cyan-700 hover:text-white border border-cyan-200 font-semibold text-base transition-all whitespace-nowrap"
              >
                <span>Read our full AI notice</span>
                <span>→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Clinic Location, Opening Hours & Contact Information (#contact) */}
      <section id="contact" className="py-14 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            {/* Left: Clinic Entrance Photograph */}
            <div className="reveal-on-scroll lg:col-span-5">
              <div className="relative aspect-[4/3] lg:aspect-auto lg:h-full min-h-[280px] rounded-2xl overflow-hidden shadow-xs border border-slate-200/80 bg-slate-100">
                <Image
                  src="/images/clinic-entrance.jpg"
                  alt="Trim Medical Centre Entrance at 1282 Trim Road"
                  width={800}
                  height={600}
                  quality={75}
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-3 left-3 bg-[#12304A]/90 backdrop-blur-xs text-white px-3.5 py-1.5 rounded-lg text-sm font-medium">
                  1282 Trim Road, Unit B — Clinic Entrance
                </div>
              </div>
            </div>

            {/* Right: Location Details, Hours & Map */}
            <div className="reveal-on-scroll lg:col-span-7 bg-[#12304A]-50 rounded-2xl p-6 sm:p-8 border border-slate-200/80 flex flex-col justify-between space-y-6">
              <div>
                <span className="inline-flex items-center px-3 py-1 rounded-full bg-cyan-50 border border-cyan-100 text-cyan-700 text-sm font-semibold uppercase tracking-wider mb-2.5">
                  Visit or Contact Us
                </span>
                <h2 className="text-3xl sm:text-4xl font-bold text-[#12304A] tracking-tight mb-6">
                  Come find us on Trim Road
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {/* Address */}
                  <div className="bg-white rounded-xl p-4 border border-slate-200/80">
                    <p className="text-sm font-semibold uppercase tracking-wider text-cyan-700 mb-1">
                      Address
                    </p>
                    <p className="text-base font-semibold text-[#12304A] leading-relaxed">
                      1282 Trim Road, Unit B
                      <br />
                      Orléans, ON K4A 3N3
                    </p>
                  </div>

                  {/* Contact */}
                  <div className="bg-white rounded-xl p-4 border border-slate-200/80">
                    <p className="text-sm font-semibold uppercase tracking-wider text-cyan-700 mb-1">
                      Phone &amp; Email
                    </p>
                    <a
                      href="tel:7052425090"
                      className="block text-base font-bold text-[#12304A] hover:text-cyan-600 transition-colors"
                    >
                      705-242-5090
                    </a>
                    <p className="text-sm text-slate-500 mt-0.5">
                      Fax: (705) 408-3177
                    </p>
                    <a
                      href="mailto:contact@trimmedicalcentre.ca"
                      className="block text-sm font-semibold text-cyan-600 hover:underline mt-1 break-all"
                    >
                      contact@trimmedicalcentre.ca
                    </a>
                  </div>

                  {/* Hours */}
                  <div className="bg-white rounded-xl p-4 border border-slate-200/80">
                    <p className="text-sm font-semibold uppercase tracking-wider text-cyan-700 mb-1">
                      Opening Hours
                    </p>
                    <p className="text-base font-bold text-[#12304A]">
                      Monday–Friday
                      <br />9 AM – 5 PM
                    </p>
                    <p className="text-sm text-slate-500 mt-1">
                      Weekend availability varies.
                    </p>
                  </div>
                </div>
              </div>

              {/* Embedded Map Preview */}
              <div className="rounded-xl overflow-hidden h-[220px] bg-[#12304A]-100 border border-slate-200">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2796.9693144595276!2d-75.48229282372449!3d45.490562671074414!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4cce13bffd30622b%3A0x25df1a6495298a33!2s1282%20Trim%20Rd%2C%20Orl%C3%A9ans%2C%20ON%20K4A%203P7!5e0!3m2!1sen!2sca!4v1776962002053!5m2!1sen!2sca"
                  width="100%"
                  height="220"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Trim Medical Centre Location"
                  className="w-full h-[220px] block"
                ></iframe>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href="https://www.google.com/maps/search/?api=1&query=1282+Trim+Road+Orleans+Ottawa"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-700 text-white font-semibold text-base transition-colors shadow-2xs"
                >
                  <span>Get Directions</span>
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
                      d="M14 5l7 7m0 0l-7 7m7-7H3"
                    />
                  </svg>
                </a>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white hover:bg-cyan-50 text-cyan-700 border border-cyan-200 font-semibold text-base transition-colors"
                >
                  <span>Send Us a Message</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Call-to-Action Banner */}
      <section className="bg-cyan-600 text-white py-12 sm:py-16 text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-10 space-y-5">
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Looking for a family doctor in Orléans?
          </h2>
          <p className="text-cyan-50 text-lg sm:text-xl max-w-xl mx-auto">
            Register on our family practice waitlist today and our team will
            contact you as meet-and-greet appointments become available.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-1">
            <Link
              href="/waitlist"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-white text-cyan-700 hover:bg-cyan-50 font-semibold text-base sm:text-lg shadow-xs transition-all"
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
            <Link
              href="/appointment"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-transparent hover:bg-white/10 text-white border border-white font-semibold text-sm sm:text-base transition-all"
            >
              <span>Book an Appointment</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
