import Image from "next/image";
import Link from "next/link";
import DoctorAvatar from "@/components/DoctorAvatar";

export default function AboutPage() {

  const coreValues = [
    "Compassion",
    "Respect & Inclusivity",
    "Excellence",
    "Integrity",
    "Collaboration",
    "Continuous Improvement",
  ];

  const medicalServices = [
    {
      title: "Family Medicine",
      description:
        "Ongoing primary care, general consultations and follow-up for individuals and families.",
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
            d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"
          />
        </svg>
      ),
    },
    {
      title: "Preventive Healthcare",
      description:
        "Routine assessments, appropriate screening, skin checks and personalized lifestyle guidance.",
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
      title: "Children’s Health",
      description:
        "Dedicated care, growth monitoring and wellness check-ups for infants, children and adolescents.",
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
            d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
      ),
    },
    {
      title: "Women’s Health",
      description:
        "Routine assessments, cervical screening and reproductive health consultations in a supportive setting.",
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
            d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
          />
        </svg>
      ),
    },
    {
      title: "Chronic Disease Management",
      description:
        "Ongoing monitoring and management of long-term conditions such as diabetes, hypertension and asthma.",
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
            d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
          />
        </svg>
      ),
    },
    {
      title: "Immunizations",
      description:
        "Routine childhood and adult immunizations, subject to eligibility and vaccine availability.",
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
            d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"
          />
        </svg>
      ),
    },
    {
      title: "Medical Forms & Assessments",
      description:
        "Medical certificates, employment and school forms, driver's medicals and selected assessments. Fees may apply.",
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
      title: "Walk-In Care",
      description:
        "Timely non-emergency medical consultations, subject to daily physician schedules and clinic capacity.",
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

  // Extensible physicians list
  const physicians = [
    {
      id: "dr-ahmad-bayaa",
      name: "Dr. Ahmad Bayaa",
      role: "Family Physician",
      avatarVariant: "bayaa",
      languages: "English & Arabic",
      status: "Accepting new patients",
      waitlistHref: "/waitlist",
      existingBookingHref:
        "https://ocean.cognisantmd.com/online-booking/ebd1ccdc-7fe3-481e-acc3-b7455f15322e",
      interests: [
        "Preventative Healthcare",
        "Chronic Disease Management",
        "Musculoskeletal Medicine",
        "Skin Cancer Screening & Dermoscopy",
        "Minor Surgical Procedures",
      ],
      bio: [
        "Dr. Ahmad Bayaa is a family physician who recently returned to Canada after spending several years practising medicine in Australia, where he gained extensive experience in family medicine, rural healthcare, and emergency medicine.",
        "He enjoys all aspects of family medicine, with particular interests in preventative healthcare, chronic disease management, and musculoskeletal medicine. During his time in Australia, he also developed a strong interest and extensive experience in skin cancer screening, dermoscopy, and minor surgical procedures.",
        "Dr. Bayaa believes in taking a practical, patient-centred approach to healthcare, focusing on building long-term relationships with his patients and working together to achieve better health outcomes.",
        "He is fluent in both English and Arabic and welcomes patients from diverse backgrounds.",
        "Outside of medicine, he enjoys spending time with his family, strength training, cycling, and maintaining an active lifestyle.",
      ],
    },
    {
      id: "dr-nnamdi-ekpunobi",
      name: "Dr. Nnamdi Ekpunobi",
      role: "Family Physician",
      image: "/images/dr-nnamdi-ekpunobi.jpg",
      waitlistHref: "/waitlist",
      qualifications: [
        "MBBS",
        "Diploma in Paediatrics (RCPI)",
        "MRCGP",
        "CCFP",
      ],
      interestsTitle: "Special Interests",
      interests: [
        "Men’s health",
        "Chronic disease management",
        "Preventive medicine",
        "Minor operations",
      ],
      bio: [
        "Dr Nnamdi Ekpunobi is a qualified family physician with more than 10 years’ clinical experience. He has worked across both primary and secondary care.",
        "He completed GP training in the United Kingdom and gained experience in Care of the Elderly, Obstetrics & Gynaecology, Paediatrics, Acute Medicine, and General Practice.",
        "Dr Ekpunobi is committed to holistic, compassionate, patient-centred care and manages both short- and long-term conditions with skill.",
        "He is interested in preventive healthcare, using health promotion to support patients in achieving their long-term health goals.",
        "Known for his friendly manner and excellent bedside skills, Dr Ekpunobi strives for clinical excellence in the day-to-day management of his patients. He works closely with multidisciplinary teams to deliver safe, high-quality, personalised care to patients of all ages.",
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-white text-slate-600">
      {/* Hero Section */}
      <section className="bg-[#12304A]-50 border-b border-slate-200/80 py-10 sm:py-14 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-4 text-center lg:text-left">
              <div className="hero-badge inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-50 border border-cyan-200/80 text-cyan-700 text-sm font-semibold uppercase tracking-wider">
                <span>About Trim Medical Centre</span>
              </div>
              <h1 className="hero-heading text-4xl sm:text-5xl font-bold text-[#12304A] leading-tight tracking-tight">
                Caring for you.
                <br />
                <span className="text-cyan-600">Caring for your family.</span>
              </h1>
              <p className="hero-sub text-lg sm:text-xl text-slate-600 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                Building healthier lives through compassionate, comprehensive
                family medicine in Orléans.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="relative rounded-2xl overflow-hidden shadow-xs border border-slate-200/80 aspect-[16/10] bg-slate-100">
                <Image
                  src="https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=1000&q=80"
                  alt="Compassionate family healthcare across generations"
                  width={1000}
                  height={625}
                  priority
                  fetchPriority="high"
                  quality={80}
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Jump Navigation Bar */}
      <div className="bg-[#12304A] text-white py-2.5 sm:py-3.5 px-3 sm:px-6 sticky top-16 sm:top-20 z-30 shadow-2xs">
        <div className="max-w-7xl mx-auto grid grid-cols-2 sm:flex sm:flex-wrap items-center justify-center gap-2 sm:gap-x-8 sm:gap-y-2 text-sm sm:text-base font-medium">
          <a
            href="#who"
            className="text-center py-1.5 px-2.5 sm:p-0 rounded-lg bg-white/10 sm:bg-transparent hover:bg-white/15 sm:hover:bg-transparent hover:text-cyan-300 transition-colors whitespace-nowrap"
          >
            Who We Are
          </a>
          <a
            href="#services"
            className="text-center py-1.5 px-2.5 sm:p-0 rounded-lg bg-white/10 sm:bg-transparent hover:bg-white/15 sm:hover:bg-transparent hover:text-cyan-300 transition-colors whitespace-nowrap"
          >
            Our Services
          </a>
          <a
            href="#team"
            className="text-center py-1.5 px-2.5 sm:p-0 rounded-lg bg-white/10 sm:bg-transparent hover:bg-white/15 sm:hover:bg-transparent hover:text-cyan-300 transition-colors whitespace-nowrap"
          >
            Meet Our Team
          </a>
          <a
            href="#clinic"
            className="text-center py-1.5 px-2.5 sm:p-0 rounded-lg bg-white/10 sm:bg-transparent hover:bg-white/15 sm:hover:bg-transparent hover:text-cyan-300 transition-colors whitespace-nowrap"
          >
            Our Clinic
          </a>
        </div>
      </div>

      {/* Who We Are (#who) */}
      <section id="who" className="py-12 sm:py-16 bg-white scroll-mt-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="reveal-on-scroll lg:col-span-6">
              <div className="rounded-2xl overflow-hidden shadow-xs border border-slate-200/80 aspect-[4/3] bg-slate-100">
                <Image
                  src="/Trim_Rec.jpeg"
                  alt="Trim Medical Centre Reception"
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
                Who We Are
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#12304A] tracking-tight">
                Your local family medical practice.
              </h2>
              <p className="text-slate-600 text-lg sm:text-xxl leading-relaxed">
                Trim Medical Centre is a family medical clinic located on Trim
                Road in Orléans, Ottawa. We are dedicated to comprehensive,
                patient-centred healthcare for individuals and families at every
                stage of life.
              </p>
              <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
                We believe in building lasting relationships and supporting
                everyday and long-term health in a warm, respectful and
                accessible clinical environment.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission, Vision & Core Values */}
      <section className="py-12 sm:py-16 bg-[#12304A]-50 border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="reveal-on-scroll text-center max-w-2xl mx-auto mb-8 sm:mb-10">
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-cyan-50 border border-cyan-100 text-cyan-700 text-sm font-semibold uppercase tracking-wider mb-2.5">
              Our Purpose
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#12304A] tracking-tight">
              Healthcare with purpose.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto mb-8">
            <div className="reveal-on-scroll bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/80 shadow-2xs clinical-card">
              <div className="w-12 h-12 rounded-xl bg-cyan-50 text-cyan-600 border border-cyan-100 flex items-center justify-center mb-4">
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
                    d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                  />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-[#12304A] mb-2">
                Our Mission
              </h3>
              <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
                To provide comprehensive, compassionate and patient-centred
                healthcare that supports individuals, families and our
                community.
              </p>
            </div>

            <div className="reveal-on-scroll bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/80 shadow-2xs clinical-card">
              <div className="w-12 h-12 rounded-xl bg-cyan-50 text-cyan-600 border border-cyan-100 flex items-center justify-center mb-4">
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
                    d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.8}
                    d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                  />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-[#12304A] mb-2">
                Our Vision
              </h3>
              <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
                To be a trusted family medical practice in Orléans, recognized
                for quality care, meaningful relationships and continuous
                improvement.
              </p>
            </div>
          </div>

          {/* Core Values Pills */}
          <div className="reveal-on-scroll flex flex-wrap items-center justify-center gap-2.5 max-w-4xl mx-auto">
            {coreValues.map((val, idx) => (
              <span
                key={idx}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-200/80 text-sm sm:text-base font-semibold text-slate-800 shadow-2xs"
              >
                {/* <span className="w-2 h-2 rounded-full bg-cyan-600"></span> */}
                {val}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Our Medical Services (#services) */}
      <section id="services" className="py-14 sm:py-20 bg-white scroll-mt-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="reveal-on-scroll max-w-2xl mb-10">
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-cyan-50 border border-cyan-100 text-cyan-700 text-sm font-semibold uppercase tracking-wider mb-2.5">
              Our Services
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#12304A] tracking-tight mb-3">
              Comprehensive care for every stage of life.
            </h2>
            <p className="text-slate-600 text-lg">
              We provide a broad range of primary care and preventive medical
              services for registered and walk-in patients.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {medicalServices.map((srv, idx) => (
              <div
                key={idx}
                className="reveal-on-scroll group bg-white rounded-2xl p-6 border border-slate-200/80 shadow-2xs clinical-card flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-cyan-50 text-cyan-600 border border-cyan-100 group-hover:bg-cyan-600 group-hover:text-white flex items-center justify-center mb-4 transition-colors duration-300">
                    {srv.icon}
                  </div>
                  <h3 className="text-xl font-bold text-[#12304A] mb-2">
                    {srv.title}
                  </h3>
                  <p className="text-slate-600 text-base leading-relaxed">
                    {srv.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <p className="text-sm sm:text-base text-slate-500 mt-6">
            Services are subject to clinical assessment and availability. Some
            services may not be covered by OHIP—view our{" "}
            <Link
              href="/patient-information#fees"
              className="text-cyan-600 font-semibold hover:underline"
            >
              Uninsured Services fee schedule
            </Link>{" "}
            for details.
          </p>
        </div>
      </section>

      {/* Meet Our Physicians (#team) */}
      <section
        id="team"
        className="py-14 sm:py-20 bg-[#12304A]-50 border-t border-slate-200/80 scroll-mt-28"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="reveal-on-scroll text-center max-w-2xl mx-auto mb-10 sm:mb-12">
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-cyan-50 border border-cyan-100 text-cyan-700 text-sm font-semibold uppercase tracking-wider mb-2.5">
              Medical Team
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#12304A] tracking-tight">
              Meet our physicians
            </h2>
          </div>

          <div className="space-y-8 max-w-5xl mx-auto">
            {physicians.map((doc) => (
              <div
                key={doc.id}
                className="reveal-on-scroll bg-white rounded-2xl p-6 sm:p-8 lg:p-10 border border-slate-200/80 shadow-xs"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  {/* Left Sidebar: Physician Photo/Avatar, Languages, Status & Booking Links */}
                  <div className="lg:col-span-4 bg-slate-50 border border-slate-200/80 rounded-2xl p-6 flex flex-col items-center text-center">
                    {doc.image ? (
                      <div className="w-44 h-52 sm:w-52 sm:h-64 mb-4 rounded-2xl overflow-hidden border border-slate-200/80 bg-white shadow-2xs">
                        <Image
                          src={doc.image}
                          alt={doc.name}
                          width={416}
                          height={512}
                          sizes="(max-width: 1024px) 208px, 240px"
                          quality={85}
                          className="w-full h-full object-cover object-top"
                        />
                      </div>
                    ) : (
                      <DoctorAvatar
                        variant={doc.avatarVariant}
                        className="w-40 h-44 sm:w-48 sm:h-52 mb-4"
                      />
                    )}

                    {(doc.status || doc.languages) && (
                      <div className="space-y-2 w-full">
                        {doc.status && (
                          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-semibold bg-cyan-50 text-cyan-800 border border-cyan-200">
                            <span>{doc.status}</span>
                          </div>
                        )}

                        {doc.languages && (
                          <p className="text-base font-semibold text-[#12304A]">
                            Languages:{" "}
                            <span className="text-cyan-700">
                              {doc.languages}
                            </span>
                          </p>
                        )}
                      </div>
                    )}

                    {/* Action Buttons */}
                    {(doc.waitlistHref || doc.existingBookingHref) && (
                      <div className="w-full space-y-2.5 mt-5 pt-5 border-t border-slate-200/80">
                        {doc.waitlistHref && (
                          <Link
                            href={doc.waitlistHref}
                            className="inline-flex items-center justify-center w-full gap-2 px-4 py-3 rounded-xl bg-cyan-600 hover:bg-cyan-700 text-white font-semibold text-base shadow-2xs transition-colors"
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
                        )}

                        {doc.existingBookingHref && (
                          <a
                            href={doc.existingBookingHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center w-full gap-2 px-4 py-2.5 rounded-xl bg-white hover:bg-cyan-50 text-cyan-700 border border-cyan-200 font-semibold text-base transition-colors"
                          >
                            <span>Existing Patient Booking</span>
                            <svg
                              className="w-3.5 h-3.5"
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
                        )}
                      </div>
                    )}
                  </div>

                  {/* Right Column: Full Biography, Qualifications & Clinical Interests */}
                  <div className="lg:col-span-8 space-y-4">
                    <div>
                      <span className="text-sm font-semibold uppercase tracking-wider text-cyan-700">
                        {doc.role}
                      </span>
                      <h3 className="text-2xl sm:text-3xl font-bold text-[#12304A] mt-0.5">
                        {doc.name}
                      </h3>
                    </div>

                    <div className="space-y-3.5 text-slate-600 text-base sm:text-lg leading-relaxed">
                      {doc.bio.map((paragraph, pIdx) => (
                        <p key={pIdx}>{paragraph}</p>
                      ))}
                    </div>

                    {/* Qualifications */}
                    {doc.qualifications && doc.qualifications.length > 0 && (
                      <div className="pt-4 border-t border-slate-100">
                        <p className="text-sm font-bold uppercase tracking-wider text-[#12304A] mb-2.5">
                          Qualifications
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {doc.qualifications.map((qual, qIdx) => (
                            <span
                              key={qIdx}
                              className="px-3 py-1 rounded-lg bg-slate-100 text-[#12304A] border border-slate-200/80 text-sm font-semibold"
                            >
                              {qual}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Clinical Interests Tags */}
                    {doc.interests && doc.interests.length > 0 && (
                      <div className="pt-4 border-t border-slate-100">
                        <p className="text-sm font-bold uppercase tracking-wider text-[#12304A] mb-2.5">
                          {doc.interestsTitle || "Areas of Clinical Interest"}
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {doc.interests.map((interest, iIdx) => (
                            <span
                              key={iIdx}
                              className="px-3 py-1 rounded-lg bg-cyan-50 text-cyan-800 border border-cyan-100 text-sm font-medium"
                            >
                              {interest}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      

      {/* Clinical & Administrative Support Team */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-10 text-center space-y-4">
          <span className="inline-flex items-center px-3 py-1 rounded-full bg-cyan-50 border border-cyan-100 text-cyan-700 text-sm font-semibold uppercase tracking-wider">
            Our Support Team
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#12304A] tracking-tight">
            Behind every patient visit.
          </h2>
          <p className="text-slate-600 text-lg sm:text-xxl leading-relaxed">
            Our dedicated clinical and administrative team works closely with
            our physicians to provide a smooth, organized and welcoming patient
            experience.
          </p>
          <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
            From coordinating appointments to supporting the daily delivery of
            care, our team is here to help.
          </p>
        </div>
      </section>

      {/* Photographs of Our Clinic (#clinic) */}
      <section
        id="clinic"
        className="py-14 sm:py-20 bg-[#12304A]-50 border-t border-slate-200/80 scroll-mt-28"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="reveal-on-scroll text-center max-w-2xl mx-auto mb-10">
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-cyan-50 border border-cyan-100 text-cyan-700 text-sm font-semibold uppercase tracking-wider mb-2.5">
              Our Facility
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#12304A] tracking-tight">
              A welcoming space for your care.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 max-w-5xl mx-auto">
            <div className="reveal-on-scroll bg-white rounded-2xl overflow-hidden border border-slate-200/80 shadow-2xs clinical-card">
              <div className="relative h-72 sm:h-80 w-full bg-slate-100">
                <Image
                  src="/Trim_Rec.jpeg"
                  alt="Trim Medical Centre Reception"
                  width={900}
                  height={675}
                  quality={75}
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-5">
                <h3 className="text-xl font-bold text-[#12304A]">
                  Our reception
                </h3>
                <p className="text-slate-500 text-base mt-0.5">
                  A bright, comfortable and welcoming reception area for our
                  patients and families.
                </p>
              </div>
            </div>

            <div className="reveal-on-scroll bg-white rounded-2xl overflow-hidden border border-slate-200/80 shadow-2xs clinical-card">
              <div className="relative h-72 sm:h-80 w-full bg-slate-100">
                <Image
                  src="/images/clinic-entrance.jpg"
                  alt="Trim Medical Centre Clinic Entrance"
                  width={900}
                  height={675}
                  quality={75}
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-5">
                <h3 className="text-xl font-bold text-[#12304A]">
                  Our clinic entrance
                </h3>
                <p className="text-slate-500 text-base mt-0.5">
                  Conveniently located at 1282 Trim Road, Unit B in Orléans with
                  accessible ground-level entry.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Call-to-Action Section */}
      <section className="bg-cyan-600 text-white py-12 sm:py-16 text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-10 space-y-5">
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            We’re here for you and your family.
          </h2>
          <p className="text-cyan-50 text-lg sm:text-xl max-w-xl mx-auto">
            Join our family practice waitlist or book an appointment with our
            clinic today.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-1">
            <Link
              href="/waitlist"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-white text-cyan-700 hover:bg-cyan-50 font-semibold text-base sm:text-lg shadow-xs transition-all"
            >
              <span>Join Our Waitlist</span>
            </Link>
            <Link
              href="/appointment"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-transparent hover:bg-white/10 text-white border border-white font-semibold text-base sm:text-lg transition-all"
            >
              <span>Book an Appointment</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
