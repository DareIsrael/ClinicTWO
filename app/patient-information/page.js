"use client";

import { useState } from "react";
import Link from "next/link";

export default function PatientInformationPage() {
  const [feeSearch, setFeeSearch] = useState("");
  const [openPolicyIds, setOpenPolicyIds] = useState(["appointment-policy"]);
  const [openFaqIds, setOpenFaqIds] = useState(["faq-0"]);

  const togglePolicy = (id) => {
    setOpenPolicyIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const toggleFaq = (id) => {
    setOpenFaqIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const clinicPolicies = [
    {
      id: "patient-rights",
      title: "Patient rights",
      summary: "Your rights to respectful, transparent and confidential care",
      items: [
        {
          heading: "Respect & Dignity",
          text: "Be treated with courtesy, compassion, and professionalism at every visit.",
        },
        {
          heading: "Clear Communication",
          text: "Receive understandable information about your health, treatment options, and any costs associated with uninsured services before proceeding.",
        },
        {
          heading: "Privacy Protection (PHIPA)",
          text: "Your health information is protected under Ontario's Personal Health Information Protection Act (PHIPA). Records are stored securely and accessed only when necessary for your care.",
        },
        {
          heading: "Access to Your Records",
          text: "You may request copies of your medical records or corrections to inaccuracies (administrative copy fees may apply).",
        },
        {
          heading: "Involvement in Care",
          text: "Participate actively in decisions about your treatment and ongoing care plan.",
        },
        {
          heading: "Safe Environment",
          text: "Expect a safe, harassment-free, and discrimination-free clinical environment.",
        },
      ],
    },
    {
      id: "patient-responsibilities",
      title: "Patient responsibilities",
      summary: "How we work together for a safe and respectful clinic",
      items: [
        {
          heading: "Respectful Conduct",
          text: "Treat clinic staff, physicians, and other patients with courtesy. We maintain a zero-tolerance policy for verbal abuse, threats, or harassment.",
        },
        {
          heading: "Accurate Information",
          text: "Keep your demographic, Ontario health card (OHIP), medication, and contact information current with reception.",
        },
        {
          heading: "Collaboration",
          text: "Follow your agreed treatment plan, ask questions when unclear, and inform us of changes in your health, medications, or hospital visits.",
        },
      ],
    },
    {
      id: "appointment-policy",
      title: "Appointments, cancellations and missed visits",
      summary:
        "Arrival times, 24-hour cancellation notice and $60 no-show policy",
      items: [
        {
          heading: "Arrivals",
          text: "Please arrive at least 10 minutes early to check in, complete any required forms, and prepare for your appointment.",
        },
        {
          heading: "Late Arrivals",
          text: "Patients arriving more than 10 minutes late may be asked to reschedule out of fairness to other scheduled patients.",
        },
        {
          heading: "Cancellations & Rescheduling (24 Hours’ Notice)",
          text: "Please notify the clinic at least 24 hours before your appointment if you wish to cancel or reschedule. You can cancel or reschedule by calling 705-242-5090, emailing contact@trimmedicalcentre.ca, or leaving a voicemail if we are unable to answer your call.",
        },
        {
          heading: "Same-Day Cancellations & Missed Appointments (No-Shows)",
          text: "OHIP does not pay for missed or late appointments. The fee for same-day cancellations and missed appointments (no-shows) is $60 CAD, and no further appointments may be booked until the balance is paid. Three no-shows result in a formal warning; four no-shows result in automatic de-rostering from the practice.",
        },
      ],
    },
    {
      id: "prescription-policy",
      title: "Prescription renewals",
      summary: "How to arrange timely medication refills with your physician",
      items: [
        {
          heading: "Booking or Contacting the Clinic",
          text: "Patients requiring prescription renewals should contact the clinic at 705-242-5090 or book an appointment with their family physician to discuss their prescription renewal.",
        },
        {
          heading: "Plan Ahead",
          text: "Please arrange your renewal before your medication runs out and allow 3–5 business days for processing. Urgent same-day renewals cannot be guaranteed.",
        },
      ],
    },
    {
      id: "clinic-conduct",
      title: "Clinic conduct",
      summary:
        "Phones, recording, fragrance-free environment and waiting areas",
      items: [
        {
          heading: "Phones & Recording",
          text: "Phones must be set to silent while in the clinic. No audio or video recording and no speakerphone calls are permitted anywhere inside the clinic.",
        },
        {
          heading: "Fragrance-Free Clinic",
          text: "Strong fragrances can trigger allergies or respiratory sensitivities in other patients and staff. Please avoid perfumes, colognes, scented sprays, or strongly scented lotions when visiting.",
        },
        {
          heading: "Food & Cleanliness",
          text: "No food is permitted in the waiting areas. Beverages must have secure lids.",
        },
      ],
    },
    {
      id: "privacy-policy",
      title: "Privacy and confidentiality (PHIPA)",
      summary: "How your personal health information is safeguarded",
      items: [
        {
          heading: "Personal Health Information Protection Act (PHIPA)",
          text: "Your medical records are strictly confidential and securely stored. Personal health information is disclosed only with your consent or when legally required. You may request access or corrections to your records, and any privacy questions or concerns may be directed to the Clinic Manager.",
        },
      ],
    },
    {
      id: "accessibility",
      title: "Accessibility and inclusion",
      summary: "Welcoming patients of all backgrounds and abilities",
      items: [
        {
          heading: "Inclusive & Accessible Facility",
          text: "We welcome patients of all backgrounds and abilities. Our clinic features wheelchair-accessible ground-level entry, welcomes service animals, offers interpretation or communication assistance upon request, and trains staff to support diverse patient needs.",
        },
      ],
    },
    {
      id: "preparing",
      title: "Preparing for your appointment",
      summary: "What to bring with you to ensure a smooth visit",
      items: [
        {
          heading: "Checklist for Your Visit",
          text: "Please bring your valid Ontario health card (OHIP), an up-to-date list of medications or medication bottles, any relevant recent test results, a list of your questions or concerns, infant/child immunization records (if applicable), and an interpreter if needed.",
        },
      ],
    },
    {
      id: "after-hours",
      title: "After-hours care",
      summary: "What to do outside clinic opening hours",
      items: [
        {
          heading: "Emergencies & Urgent Care",
          text: "If you are experiencing a medical emergency, call 911 immediately or proceed to the nearest hospital emergency department. For urgent non-emergency concerns outside clinic hours, visit your nearest urgent care clinic. For minor non-urgent inquiries, leave a voicemail or use our online booking system.",
        },
      ],
    },
  ];

  const feeCategories = [
    {
      title: "Medical notes and certificates",
      items: [
        {
          service: "Sick note / Return-to-work or school note",
          fee: "$40",
        },
        {
          service:
            "Certificate of freedom from communicable disease (e.g., clearance to return to work/school after an infection)",
          fee: "$40",
        },
        {
          service: "Detailed fitness-to-work note",
          fee: "From $50",
        },
      ],
    },
    {
      title: "Forms and reports",
      items: [
        {
          service: "School / camp / daycare physical form",
          fee: "$40",
        },
        {
          service: "University / international student admission forms",
          fee: "$40",
        },
        {
          service: "Pre-employment fitness / fitness club forms",
          fee: "$50",
        },
        {
          service: "Hospital / nursing-home employment forms",
          fee: "$50",
        },
        {
          service: "Driver’s medical – form only",
          fee: "$75",
        },
        {
          service: "Travel insurance cancellation form",
          fee: "$160",
        },
        {
          service:
            "Employment Insurance (EI) sickness benefits medical certificate",
          fee: "$50",
        },
        {
          service: "EI compassionate care medical certificate",
          fee: "$72",
        },
        {
          service: "Disability Tax Credit (T2201)",
          fee: "From $150",
        },
      ],
    },
    {
      title: "Exams and third-party evaluations",
      items: [
        {
          service:
            "Practice admission interview (patient interviewing a physician about joining the practice)",
          fee: "$150",
        },
        {
          service:
            "Pre-adoption exam & evaluation (Children’s Aid Society – CAS)",
          fee: "$246",
        },
      ],
    },
    {
      title: "Employment Tuberculosis (TB) testing",
      note: "Some TB tests are insured by OHIP when medically necessary. However, when a TB skin test is requested solely for employment or school purposes, it is not covered by OHIP.",
      items: [
        {
          service: "One-step TB skin test + employment form",
          fee: "$45",
        },
        {
          service: "Two-step TB skin test + employment form",
          fee: "$80",
        },
      ],
    },
    {
      title: "Medical records and documentation",
      items: [
        {
          service: "Copy of your medical records",
          fee: "$30.00 first 20 pages + $0.25/page thereafter",
        },
        {
          service:
            "Physician review / summarizing of records (complex third-party requests, summaries or legal reports)",
          fee: "$45.00 per 15 minutes (after first 15 mins)",
        },
        {
          service: "Courier / shipping costs",
          fee: "At cost",
        },
      ],
    },
    {
      title: "Missed appointments & same-day cancellations",
      note: "Please provide at least 24 hours' notice when cancelling or rescheduling an appointment.",
      items: [
        {
          service: "Same-day cancellation or missed appointment (no-show) fee",
          fee: "$60",
        },
      ],
    },
  ];

  const normalizedQuery = feeSearch.trim().toLowerCase();
  const filteredFeeCategories = feeCategories
    .map((cat) => {
      if (!normalizedQuery) return cat;
      const matchingItems = cat.items.filter(
        (item) =>
          item.service.toLowerCase().includes(normalizedQuery) ||
          item.fee.toLowerCase().includes(normalizedQuery) ||
          cat.title.toLowerCase().includes(normalizedQuery),
      );
      return { ...cat, items: matchingItems };
    })
    .filter((cat) => cat.items.length > 0);

  const faqs = [
    {
      id: "faq-0",
      category: "New Patient Registration",
      question: "Are you accepting new patients?",
      answer:
        "Yes. We welcome new patients to join our family practice waitlist. As capacity opens, our team contacts individuals on the waitlist to arrange introductory meet-and-greet appointments.",
    },
    {
      id: "faq-1",
      category: "Family Practice Waitlist",
      question: "Does joining the waitlist register me with a doctor?",
      answer:
        "No. Joining the waitlist or attending a meet-and-greet appointment does not automatically register you with a family physician. Our team will contact you to arrange a meet-and-greet and confirm formal registration separately once accepted into the practice.",
    },
    {
      id: "faq-2",
      category: "New Patient Registration",
      question:
        "Should I leave my current family doctor when joining the waitlist?",
      answer:
        "No. Please wait until your new registration with a physician at Trim Medical Centre is formally confirmed before leaving your current family physician.",
    },
    {
      id: "faq-3",
      category: "Online Appointment Booking",
      question: "Can I book an appointment online?",
      answer:
        "Yes. Registered patients can book online directly using their own family physician's booking link on our Appointments page. Please only book with the physician you are registered with.",
    },
    {
      id: "faq-4",
      category: "Walk-In Appointments & Availability",
      question: "Do you offer walk-in appointments?",
      answer:
        "Walk-in appointments are subject to physician schedules and clinic capacity. You are welcome to check our online walk-in booking page or visit the clinic in person during opening hours (Monday–Friday, 9:00 AM – 5:00 PM) without a prior appointment. Wait times may apply, and same-day consultations are subject to availability.",
    },
    {
      id: "faq-5",
      category: "Cancellations & Rescheduling",
      question: "How do I cancel or reschedule my appointment?",
      answer:
        "Please notify us at least 24 hours before your appointment by calling 705-242-5090, emailing contact@trimmedicalcentre.ca, or leaving a voicemail if we are unable to answer your call. Same-day cancellations and missed appointments (no-shows) are subject to a $60 fee.",
    },
    {
      id: "faq-6",
      category: "Prescription Renewals",
      question: "How do I renew my prescription?",
      answer:
        "Please call the clinic at 705-242-5090 or book an appointment with your family physician to discuss your prescription renewal. Please arrange this before your medication runs out and allow 3–5 business days for processing.",
    },
    {
      id: "faq-7",
      category: "Test Results & Follow-Up",
      question: "How do I obtain test results?",
      answer:
        "Please follow your physician’s instructions regarding test follow-up, or contact the clinic to book a follow-up appointment if you are unsure.",
    },
    {
      id: "faq-8",
      category: "OHIP Coverage & Uninsured Services",
      question: "Are all services covered by OHIP?",
      answer:
        "No. While most medically necessary consultations are covered by OHIP with a valid health card, certain third-party forms, medical notes, certificates, employment evaluations, and missed appointments are not covered by OHIP and incur a fee. Please refer to the Uninsured Services fee schedule above or contact reception for further information.",
    },
    {
      id: "faq-9",
      category: "Location & Hours",
      question: "Where are you located and what are your hours?",
      answer:
        "We are located at 1282 Trim Road, Unit B, Orléans, ON K4A 3N3. Our clinic hours are Monday to Friday, 9:00 AM – 5:00 PM.",
    },
  ];

  const expandAllPolicies = () => {
    if (openPolicyIds.length === clinicPolicies.length) {
      setOpenPolicyIds([]);
    } else {
      setOpenPolicyIds(clinicPolicies.map((p) => p.id));
    }
  };

  const expandAllFaqs = () => {
    if (openFaqIds.length === faqs.length) {
      setOpenFaqIds([]);
    } else {
      setOpenFaqIds(faqs.map((f) => f.id));
    }
  };

  return (
    <div className="min-h-screen bg-white text-slate-700">
      {/* Hero Section & 4 Section Jump Cards */}
      <section className="bg-[#12304A]-50 border-b border-slate-200/80 py-12 sm:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 text-center">
          <div className="hero-badge inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-50 border border-cyan-200/80 text-cyan-700 text-sm font-semibold uppercase tracking-widest mb-4">
            {/* <span className="w-2 h-2 rounded-full bg-cyan-600"></span> */}
            <span>BEFORE YOUR VISIT</span>
          </div>
          <h1 className="hero-heading text-4xl sm:text-5xl font-bold text-[#12304A] tracking-tight mb-3">
            Patient information
          </h1>
          <p className="hero-sub text-slate-600 text-lg sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
            Helpful information about your care, our clinic policies, uninsured
            service fees and what to expect when you visit.
          </p>

          {/* 4 Quick Section Jump Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-6xl mx-auto text-left">
            {[
              {
                num: "01",
                title: "Clinic policies",
                sub: "Your rights and responsibilities →",
                href: "#policies",
              },
              {
                num: "02",
                title: "Uninsured services",
                sub: "Fees and coverage →",
                href: "#fees",
              },
              {
                num: "03",
                title: "Frequently asked questions",
                sub: "Find answers to common questions →",
                href: "#faq",
              },
              {
                num: "04",
                title: "Use of AI in your care",
                sub: "Your choice and privacy →",
                href: "#ai",
              },
            ].map((card) => (
              <a
                key={card.href}
                href={card.href}
                className="group bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs clinical-card flex flex-col justify-between"
              >
                <div>
                  <span className="text-sm font-bold text-cyan-600 uppercase tracking-wider">
                    {card.num}
                  </span>
                  <h2 className="text-xl font-bold text-[#12304A] group-hover:text-cyan-600 transition-colors mt-1 mb-1.5">
                    {card.title}
                  </h2>
                </div>
                <span className="text-sm sm:text-base font-semibold text-slate-500 group-hover:text-cyan-600 transition-colors">
                  {card.sub}
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Sticky Sub-Navigation Bar */}
      <div className="bg-[#12304A] text-white py-3.5 px-4 sticky top-16 sm:top-20 z-30 shadow-xs">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-sm sm:text-base font-medium">
          <a href="#policies" className="hover:text-cyan-400 transition-colors">
            01. Clinic Policies
          </a>
          <a href="#fees" className="hover:text-cyan-400 transition-colors">
            02. Uninsured Services
          </a>
          <a href="#faq" className="hover:text-cyan-400 transition-colors">
            03. FAQs
          </a>
          <a href="#ai" className="hover:text-cyan-400 transition-colors">
            04. AI Notice
          </a>
        </div>
      </div>

      {/* SECTION 01: CLINIC POLICIES (#policies) */}
      <section id="policies" className="py-16 sm:py-24 bg-white scroll-mt-28">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <div className="text-sm font-semibold uppercase tracking-widest text-cyan-600 mb-2">
                01 / CLINIC POLICIES
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#12304A] tracking-tight">
                What to expect from us
              </h2>
              <p className="text-slate-600 text-lg mt-1">
                Understand your rights, responsibilities and our clinic
                procedures.
              </p>
            </div>
            <button
              type="button"
              onClick={expandAllPolicies}
              className="self-start sm:self-auto px-4 py-2 rounded-xl bg-cyan-50 hover:bg-cyan-100/80 text-cyan-700 border border-cyan-100 text-sm font-semibold transition-colors"
            >
              {openPolicyIds.length === clinicPolicies.length
                ? "Collapse All"
                : "Expand All"}
            </button>
          </div>

          {/* Highlighted Cancellation & No-Show Policy Callout */}
          <div className="mb-8 bg-cyan-50/70 border-l-4 border-l-cyan-600 border border-cyan-100 rounded-r-2xl p-5 sm:p-6">
            <h3 className="text-lg sm:text-xl font-bold text-[#12304A] mb-2">
              Important Update: Appointment Cancellations &amp; Missed Visits
            </h3>
            <ul className="space-y-1.5 text-sm sm:text-base text-slate-700 leading-relaxed">
              <li>
                • Please notify the clinic{" "}
                <strong className="text-[#12304A]">
                  at least 24 hours before your appointment
                </strong>{" "}
                if you wish to cancel or reschedule.
              </li>
              <li>
                • You can cancel or reschedule by calling{" "}
                <a
                  href="tel:7052425090"
                  className="text-cyan-600 font-semibold hover:text-cyan-700 hover:underline"
                >
                  705-242-5090
                </a>
                , emailing{" "}
                <a
                  href="mailto:contact@trimmedicalcentre.ca"
                  className="text-cyan-600 font-semibold hover:text-cyan-700 hover:underline"
                >
                  contact@trimmedicalcentre.ca
                </a>
                , or leaving a voicemail.
              </li>
              <li>
                • The fee for{" "}
                <strong className="text-[#12304A]">
                  same-day cancellations and missed appointments (no-shows) is
                  $60 CAD
                </strong>
                .
              </li>
              <li>
                • For{" "}
                <strong className="text-[#12304A]">
                  prescription renewals
                </strong>
                , please contact the clinic or book an appointment with your
                family physician before your medication runs out.
              </li>
            </ul>
          </div>

          {/* Expandable Policies Accordion */}
          <div className="divide-y divide-slate-200/80 border-y border-slate-200/80">
            {clinicPolicies.map((policy) => {
              const isOpen = openPolicyIds.includes(policy.id);
              return (
                <div key={policy.id} className="py-4">
                  <button
                    type="button"
                    onClick={() => togglePolicy(policy.id)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-4 text-left py-1.5 group"
                  >
                    <div>
                      <h3 className="text-xl font-bold text-[#12304A] group-hover:text-cyan-600 transition-colors">
                        {policy.title}
                      </h3>
                      <p className="text-sm sm:text-base text-slate-500 mt-0.5">
                        {policy.summary}
                      </p>
                    </div>
                    <span
                      className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-200 ${
                        isOpen
                          ? "rotate-180 bg-cyan-600 text-white"
                          : "bg-[#12304A]-100 text-slate-600 group-hover:bg-cyan-50 group-hover:text-cyan-600"
                      }`}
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
                          d="M19 9l-7 7-7-7"
                        />
                      </svg>
                    </span>
                  </button>

                  {isOpen && (
                    <div className="mt-4 pl-4 border-l-2 border-cyan-600 space-y-3.5 pb-2">
                      {policy.items.map((item, idx) => (
                        <div key={idx}>
                          <h4 className="text-base font-bold text-[#12304A]">
                            {item.heading}
                          </h4>
                          <p className="text-base text-slate-600 leading-relaxed mt-0.5">
                            {item.text}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 02: UNINSURED SERVICES (#fees) */}
      <section
        id="fees"
        className="py-16 sm:py-24 bg-[#12304A]-50 border-y border-slate-200/80 scroll-mt-28"
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="max-w-3xl mb-6">
            <div className="text-sm font-semibold uppercase tracking-widest text-cyan-600 mb-2">
              02 / UNINSURED SERVICES
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#12304A] tracking-tight mb-3">
              Understanding uninsured services &amp; fees
            </h2>
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
              At Trim Medical Centre, most medically necessary care is covered
              by the Ontario Health Insurance Plan (OHIP). However, OHIP does
              not cover certain third-party forms, medical notes, certificates,
              reports, or missed appointments. In these cases, fees follow the
              Ontario Medical Association (OMA) recommended fee guide. We will
              always inform you of any applicable fee before proceeding.
            </p>
          </div>

          {/* Interactive Search Bar */}
          <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200/80 shadow-xs mb-6">
            <label
              htmlFor="fee-search"
              className="block text-sm font-bold uppercase tracking-wider text-slate-800 mb-2"
            >
              Search the fee schedule
            </label>
            <div className="relative">
              <svg
                className="w-5 h-5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
              <input
                id="fee-search"
                type="search"
                value={feeSearch}
                onChange={(e) => setFeeSearch(e.target.value)}
                placeholder="Search by service or keyword (e.g. sick note, driver, TB, records, T2201, missed appointment)..."
                className="w-full pl-11 pr-4 py-3 rounded-xl border border-slate-200 bg-[#12304A]-50/70 focus:bg-white text-base sm:text-lg text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-cyan-600 focus:ring-2 focus:ring-cyan-600/15 transition-all"
              />
            </div>
          </div>

          {/* Categorized Fee Tables */}
          {filteredFeeCategories.length > 0 ? (
            <div className="space-y-6">
              {filteredFeeCategories.map((category, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden"
                >
                  <div className="px-5 py-4 bg-white border-b border-slate-200/80">
                    <h3 className="text-xl sm:text-2xl font-bold text-[#12304A]">
                      {category.title}
                    </h3>
                    {category.note && (
                      <p className="text-sm sm:text-base text-slate-500 mt-1">
                        {category.note}
                      </p>
                    )}
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full border-collapse text-left text-base sm:text-lg">
                      <thead>
                        <tr className="bg-[#12304A]-50 text-slate-700 text-sm font-bold uppercase tracking-wider">
                          <th className="py-3 px-5 border-b border-slate-200/80">
                            Service
                          </th>
                          <th className="py-3 px-5 border-b border-slate-200/80 w-1/3 sm:w-1/4">
                            Fee (CAD)
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200/70">
                        {category.items.map((row, rIdx) => (
                          <tr
                            key={rIdx}
                            className="hover:bg-[#12304A]-50/80 transition-colors"
                          >
                            <td className="py-3.5 px-5 text-slate-700">
                              {row.service}
                            </td>
                            <td className="py-3.5 px-5 font-bold text-[#12304A]">
                              {row.fee}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-2xl p-8 text-center border border-slate-200/80 shadow-xs">
              <p className="text-lg font-bold text-[#12304A] mb-1">
                No matching services found for &ldquo;{feeSearch}&rdquo;
              </p>
              <p className="text-base text-slate-500 mb-4">
                Try another search term or contact our reception desk for
                specific fee inquiries.
              </p>
              <button
                type="button"
                onClick={() => setFeeSearch("")}
                className="px-4 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-700 text-white text-sm font-semibold transition-colors"
              >
                Show All Fees
              </button>
            </div>
          )}

          {/* Travel Medicine & Advisory Footer */}
          <div className="mt-6 bg-white rounded-2xl p-5 sm:p-6 border border-slate-200/80 shadow-xs space-y-2 text-sm sm:text-base text-slate-600 leading-relaxed">
            <p className="font-bold text-[#12304A]">
              Travel Medicine &amp; Additional Uninsured Clinical Services
            </p>
            <p>
              Travel health consultations, non-insured vaccines, and certain
              employment-related assessments are not covered by OHIP. If you are
              unsure whether a form, test, or consultation is covered by OHIP or
              subject to an uninsured fee, please contact our clinic at{" "}
              <a
                href="tel:7052425090"
                className="text-cyan-600 font-semibold hover:text-cyan-700 hover:underline"
              >
                705-242-5090
              </a>{" "}
              or{" "}
              <a
                href="mailto:contact@trimmedicalcentre.ca"
                className="text-cyan-600 font-semibold hover:text-cyan-700 hover:underline"
              >
                contact@trimmedicalcentre.ca
              </a>{" "}
              for further information.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 03: FREQUENTLY ASKED QUESTIONS (#faq) */}
      <section id="faq" className="py-16 sm:py-24 bg-white scroll-mt-28">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <div className="text-sm font-semibold uppercase tracking-widest text-cyan-600 mb-2">
                03 / FREQUENTLY ASKED QUESTIONS
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#12304A] tracking-tight">
                How can we help?
              </h2>
              <p className="text-slate-600 text-lg mt-1">
                Common questions about registration, appointments, prescriptions
                and clinic policies.
              </p>
            </div>
            <button
              type="button"
              onClick={expandAllFaqs}
              className="self-start sm:self-auto px-4 py-2 rounded-xl bg-cyan-50 hover:bg-cyan-100/80 text-cyan-700 border border-cyan-100 text-sm font-semibold transition-colors"
            >
              {openFaqIds.length === faqs.length
                ? "Collapse All"
                : "Expand All"}
            </button>
          </div>

          <div className="divide-y divide-slate-200/80 border-y border-slate-200/80">
            {faqs.map((faq) => {
              const isOpen = openFaqIds.includes(faq.id);
              return (
                <div key={faq.id} className="py-4">
                  <button
                    type="button"
                    onClick={() => toggleFaq(faq.id)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-4 text-left py-1.5 group"
                  >
                    <div>
                      <span className="text-xs font-bold uppercase tracking-wider text-cyan-600">
                        {faq.category}
                      </span>
                      <h3 className="text-lg sm:text-xl font-bold text-[#12304A] group-hover:text-cyan-600 transition-colors mt-0.5">
                        {faq.question}
                      </h3>
                    </div>
                    <span
                      className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-200 ${
                        isOpen
                          ? "rotate-180 bg-cyan-600 text-white"
                          : "bg-[#12304A]-100 text-slate-600 group-hover:bg-cyan-50 group-hover:text-cyan-600"
                      }`}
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
                          d="M19 9l-7 7-7-7"
                        />
                      </svg>
                    </span>
                  </button>

                  {isOpen && (
                    <div className="mt-3 pl-4 border-l-2 border-cyan-600 pb-2">
                      <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-8">
            <Link
              href="/appointment"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-cyan-600 hover:bg-cyan-700 text-white font-semibold text-base sm:text-lg transition-colors shadow-xs"
            >
              <span>View appointment options</span>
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

      {/* SECTION 04: USE OF AI IN PATIENT CARE (#ai) */}
      <section
        id="ai"
        className="py-16 sm:py-24 bg-[#12304A]-50 border-t border-slate-200/80 scroll-mt-28"
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="bg-white rounded-2xl p-6 sm:p-8 lg:p-10 border border-slate-200/80 shadow-xs">
            <div className="max-w-3xl mb-8">
              <div className="text-sm font-semibold uppercase tracking-widest text-cyan-600 mb-2">
                04 / IMPORTANT PATIENT NOTICE
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#12304A] tracking-tight mb-3">
                Use of Artificial Intelligence (AI) During Consultations
              </h2>
              <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
                We may use AI-assisted documentation during medical
                consultations to help our physicians prepare clinical notes.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch mb-6">
              {/* Column 1: Why Do We Use AI? */}
              <div className="bg-[#12304A]-50/70 rounded-xl p-6 border border-slate-200/80 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-xl bg-cyan-50 border border-cyan-100 text-cyan-600 flex items-center justify-center flex-shrink-0">
                      <svg
                        className="w-5 h-5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={1.75}
                          d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                    </div>
                    <h3 className="text-lg font-bold text-[#12304A]">
                      Why Do We Use AI?
                    </h3>
                  </div>
                  <p className="text-base text-slate-600 leading-relaxed mb-4">
                    This technology helps reduce time spent typing notes so your
                    physician can focus more fully on listening to you,
                    understanding your concerns and providing care.
                  </p>
                </div>
                <div className="bg-cyan-50/80 border border-cyan-100 rounded-xl p-3.5 text-sm text-slate-800">
                  <span className="font-bold text-[#12304A] block mb-0.5">
                    Focused Care:
                  </span>
                  More face-to-face attention, less computer screen time during
                  your visit.
                </div>
              </div>

              {/* Column 2: Your Choice Matters */}
              <div className="bg-[#12304A]-50/70 rounded-xl p-6 border border-slate-200/80 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-xl bg-cyan-50 border border-cyan-100 text-cyan-600 flex items-center justify-center flex-shrink-0">
                      <svg
                        className="w-5 h-5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={1.75}
                          d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                        />
                      </svg>
                    </div>
                    <h3 className="text-lg font-bold text-[#12304A]">
                      Your Choice Matters
                    </h3>
                  </div>
                  <p className="text-base text-slate-600 leading-relaxed mb-3">
                    Your participation is voluntary, and you have the right to
                    decline the use of AI during your consultation.
                  </p>
                  <div className="bg-cyan-50/80 border-l-3 border-cyan-600 p-3 rounded-r-xl text-sm text-slate-800 mb-3">
                    <strong className="text-[#12304A]">
                      If you do not want AI used:
                    </strong>{" "}
                    please tell your physician before the consultation begins.
                  </div>
                </div>
                <p className="text-sm text-slate-500 leading-relaxed">
                  You may also withdraw your consent at any time during your
                  consultation. Your decision will be respected and will not
                  affect the quality of care you receive.
                </p>
              </div>

              {/* Column 3: Your Privacy and Care */}
              <div className="bg-[#12304A]-50/70 rounded-xl p-6 border border-slate-200/80 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-xl bg-cyan-50 border border-cyan-100 text-cyan-600 flex items-center justify-center flex-shrink-0">
                      <svg
                        className="w-5 h-5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={1.75}
                          d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                        />
                      </svg>
                    </div>
                    <h3 className="text-lg font-bold text-[#12304A]">
                      Your Privacy &amp; Care
                    </h3>
                  </div>
                  <ul className="space-y-2.5 text-sm sm:text-base text-slate-600">
                    <li className="flex items-start">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-600 mt-1.5 mr-2.5 flex-shrink-0"></span>
                      <span>
                        AI supports documentation; it does not replace your
                        physician&apos;s professional judgment.
                      </span>
                    </li>
                    <li className="flex items-start">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-600 mt-1.5 mr-2.5 flex-shrink-0"></span>
                      <span>
                        Your physician reviews and verifies AI-generated
                        clinical notes and remains responsible for your care.
                      </span>
                    </li>
                    <li className="flex items-start">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-600 mt-1.5 mr-2.5 flex-shrink-0"></span>
                      <span>
                        Your personal health information must be managed in
                        accordance with Ontario&apos;s privacy law (PHIPA).
                      </span>
                    </li>
                    <li className="flex items-start">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-600 mt-1.5 mr-2.5 flex-shrink-0"></span>
                      <span>
                        You may ask how the AI tool processes, stores or shares
                        information before consenting.
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="border-t border-slate-200/80 pt-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
              <p className="text-sm sm:text-base text-slate-600 font-medium">
                Thank you for helping us provide thoughtful, efficient and
                patient-centred care.
              </p>
              <div className="inline-flex items-center gap-2 text-sm font-bold text-slate-800 bg-cyan-50 border border-cyan-100 px-4 py-1.5 rounded-full tracking-wider uppercase flex-shrink-0">
                <span>YOUR CARE</span>
                <span className="text-cyan-600">•</span>
                <span>YOUR CHOICE</span>
                <span className="text-cyan-600">•</span>
                <span>YOUR PRIVACY</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="bg-[#12304A] text-white py-14 sm:py-18 text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-10 space-y-4">
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Still have questions?
          </h2>
          <p className="text-slate-300 text-lg sm:text-xl max-w-xl mx-auto">
            Our reception team is happy to help with any questions about our
            policies, fees or appointments.
          </p>
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <a
              href="tel:7052425090"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-semibold text-base sm:text-lg shadow-sm transition-all"
            >
              <span>Call reception (705-242-5090)</span>
            </a>
            <Link
              href="/contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-[#12304A]-800 hover:bg-[#12304A]-700 text-white border border-slate-700 font-semibold text-base sm:text-lg transition-all"
            >
              <span>Contact Us Online</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
