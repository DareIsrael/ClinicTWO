"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/contexts/LanguageContext";

export default function ContactPage() {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [submitStatus, setSubmitStatus] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSubmitStatus("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (result.success) {
        setSubmitStatus("success");
        setFormData({
          name: "",
          email: "",
          subject: "",
          message: "",
        });
      } else {
        setSubmitStatus("error");
      }
    } catch (error) {
      console.error("Contact form error:", error);
      setSubmitStatus("error");
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full px-4 py-2.5 bg-[#12304A]-50/70 focus:bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-cyan-600 focus:ring-2 focus:ring-cyan-600/15 transition text-slate-800 text-base placeholder:text-slate-400";

  return (
    <div className="min-h-screen bg-white text-slate-700">
      {/* Hero Section */}
      <section className="bg-[#12304A]-50 border-b border-slate-200/80 py-12 sm:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 text-center">
          <div className="hero-badge inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-50 border border-cyan-200/80 text-cyan-700 text-sm font-semibold uppercase tracking-widest mb-4">
            {/* <span className="w-2 h-2 rounded-full bg-cyan-600"></span> */}
            <span>{t("contact_badge") || "GET IN TOUCH"}</span>
          </div>
          <h1 className="hero-heading text-4xl sm:text-5xl font-bold text-[#12304A] tracking-tight mb-3">
            {t("contact_title") || "Contact Us"}
          </h1>
          <p className="hero-sub text-slate-600 text-lg sm:text-xl max-w-2xl mx-auto leading-relaxed">
            We are conveniently located on Trim Road in Orléans. Reach out to
            our reception team or visit us during opening hours.
          </p>
        </div>
      </section>

      {/* 4 Contact Information Cards (Clickable Phone, Email, Address, Hours) */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {/* Visit Us */}
            <a
              href="https://www.google.com/maps/search/?api=1&query=1282+Trim+Road+Orleans+Ottawa"
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-white p-6 rounded-2xl text-center border border-slate-200/80 shadow-xs clinical-card block"
            >
              <div className="w-12 h-12 bg-cyan-50 border border-cyan-100 group-hover:bg-cyan-600 group-hover:border-cyan-600 text-cyan-600 group-hover:text-white rounded-xl flex items-center justify-center mx-auto mb-4 transition-colors duration-200">
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.75}
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.75}
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
              </div>
              <h2 className="text-lg font-bold text-[#12304A] mb-1.5">
                {t("contact_visit_us") || "Visit Us"}
              </h2>
              <p className="text-slate-600 text-base">1282 Trim Road, Unit B</p>
              <p className="text-slate-600 text-base">Orléans, ON K4A 3N3</p>
              <span className="inline-block text-sm font-semibold text-cyan-600 mt-2.5 group-hover:text-cyan-700">
                Get Directions →
              </span>
            </a>

            {/* Call Us */}
            <div className="group bg-white p-6 rounded-2xl text-center border border-slate-200/80 shadow-xs clinical-card">
              <div className="w-12 h-12 bg-cyan-50 border border-cyan-100 group-hover:bg-cyan-600 group-hover:border-cyan-600 text-cyan-600 group-hover:text-white rounded-xl flex items-center justify-center mx-auto mb-4 transition-colors duration-200">
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.75}
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                  />
                </svg>
              </div>
              <h2 className="text-lg font-bold text-[#12304A] mb-1.5">
                {t("contact_call_us") || "Call Us"}
              </h2>
              <a
                href="tel:7052425090"
                className="block text-lg font-bold text-cyan-600 hover:text-cyan-700 transition-colors"
              >
                705-242-5090
              </a>
              <p className="text-slate-500 text-sm mt-1.5">
                Fax: (705) 408-3177
              </p>
            </div>

            {/* Email Us */}
            <div className="group bg-white p-6 rounded-2xl text-center border border-slate-200/80 shadow-xs clinical-card">
              <div className="w-12 h-12 bg-cyan-50 border border-cyan-100 group-hover:bg-cyan-600 group-hover:border-cyan-600 text-cyan-600 group-hover:text-white rounded-xl flex items-center justify-center mx-auto mb-4 transition-colors duration-200">
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.75}
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
              </div>
              <h2 className="text-lg font-bold text-[#12304A] mb-1.5">
                {t("contact_email_us") || "Email Us"}
              </h2>
              <a
                href="mailto:contact@trimmedicalcentre.ca"
                className="block text-base font-bold text-cyan-600 hover:text-cyan-700 transition-colors break-all"
              >
                contact@trimmedicalcentre.ca
              </a>
              <p className="text-slate-500 text-sm mt-1.5">
                General inquiries &amp; 24h cancellations
              </p>
            </div>

            {/* Opening Hours */}
            <div className="group bg-white p-6 rounded-2xl text-center border border-slate-200/80 shadow-xs clinical-card">
              <div className="w-12 h-12 bg-cyan-50 border border-cyan-100 group-hover:bg-cyan-600 group-hover:border-cyan-600 text-cyan-600 group-hover:text-white rounded-xl flex items-center justify-center mx-auto mb-4 transition-colors duration-200">
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.75}
                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <h2 className="text-lg font-bold text-[#12304A] mb-1.5">
                Opening Hours
              </h2>
              <p className="text-slate-700 font-semibold text-base">
                Monday – Friday: 9:00 AM – 5:00 PM
              </p>
              <p className="text-slate-500 text-sm mt-1.5">
                Weekend availability varies.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form, Clinic Entrance Photograph & Google Map Section */}
      <section className="bg-[#12304A]-50 py-14 sm:py-20 border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
            {/* Left Column: Contact Form & Patient Pathway Quick Links */}
            <div className="lg:col-span-6 space-y-6">
              <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/80 shadow-xs">
                <h2 className="text-2xl sm:text-3xl font-bold text-[#12304A] mb-1.5">
                  Send Us a Message
                </h2>
                <p className="text-slate-500 text-base mb-6">
                  Have a general question? Fill out the form below and our
                  administrative team will respond promptly.
                </p>

                {submitStatus === "success" && (
                  <div className="bg-cyan-50 border border-cyan-200 text-slate-800 px-4 py-3.5 rounded-xl mb-5 text-base">
                    <div className="flex items-center gap-2.5">
                      <svg
                        className="w-5 h-5 text-cyan-600 flex-shrink-0"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                      <span className="font-medium">
                        Thank you for your message! We&apos;ll get back to you
                        within 24 hours.
                      </span>
                    </div>
                  </div>
                )}

                {submitStatus === "error" && (
                  <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3.5 rounded-xl mb-5 text-base">
                    <div className="flex items-center gap-2.5">
                      <svg
                        className="w-5 h-5 text-red-600 flex-shrink-0"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                      <span>
                        There was an error sending your message. Please try
                        again or call us at 705-242-5090.
                      </span>
                    </div>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-base font-semibold text-slate-800 mb-1.5"
                    >
                      Full Name <span className="text-cyan-600">*</span>
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className={inputClass}
                      placeholder="Your full name"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block text-base font-semibold text-slate-800 mb-1.5"
                    >
                      Email Address <span className="text-cyan-600">*</span>
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className={inputClass}
                      placeholder="your.email@example.com"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="subject"
                      className="block text-base font-semibold text-slate-800 mb-1.5"
                    >
                      Subject <span className="text-cyan-600">*</span>
                    </label>
                    <select
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      className={inputClass}
                    >
                      <option value="">Select a subject</option>
                      <option value="appointment">Appointment Inquiry</option>
                      <option value="prescription">Prescription Refill</option>
                      <option value="medical-records">Medical Records</option>
                      <option value="billing">Billing Question</option>
                      <option value="referral">Specialist Referral</option>
                      <option value="general">General Inquiry</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-base font-semibold text-slate-800 mb-1.5"
                    >
                      Message <span className="text-cyan-600">*</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows="5"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      className={`${inputClass} resize-none`}
                      placeholder="Please describe your inquiry in detail (do not include sensitive medical emergencies)..."
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-cyan-600 hover:bg-cyan-700 text-white py-3 rounded-xl focus:outline-none disabled:opacity-50 transition-colors font-semibold text-base shadow-xs"
                  >
                    {loading ? "Sending..." : "Send Message"}
                  </button>
                </form>
              </div>

              {/* Relevant Links to Appointments and Family Practice Waitlist */}
              <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs">
                <h3 className="text-lg sm:text-xl font-bold text-[#12304A] mb-1.5">
                  Looking to book an appointment or register as a new patient?
                </h3>
                <p className="text-sm sm:text-base text-slate-600 mb-4 leading-relaxed">
                  Use our online pathways for faster access to family practice
                  registration, existing patient booking or walk-in care.
                </p>
                <div className="flex flex-wrap gap-3">
                  <Link
                    href="/appointment"
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-700 text-white text-sm sm:text-base font-semibold transition-colors shadow-2xs"
                  >
                    <span>Book an Appointment</span>
                    <span>→</span>
                  </Link>
                  <Link
                    href="/waitlist"
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#12304A]-50 hover:bg-cyan-50 text-slate-800 hover:text-cyan-700 border border-slate-200 hover:border-cyan-200 text-sm sm:text-base font-semibold transition-colors"
                  >
                    <span>Join Family Practice Waitlist</span>
                  </Link>
                </div>
              </div>
            </div>

            {/* Right Column: Clinic Entrance Photograph, Google Map & Emergency Info */}
            <div className="lg:col-span-6 space-y-6">
              {/* Clinic Entrance Photograph */}
              <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-lg font-bold text-[#12304A]">
                    Our Clinic Entrance
                  </h3>
                  <span className="text-sm font-semibold text-cyan-700 bg-cyan-50 px-2.5 py-1 rounded-md border border-cyan-100">
                    1282 Trim Road, Unit B
                  </span>
                </div>
                <div className="relative rounded-xl overflow-hidden h-56 sm:h-64 w-full bg-slate-100">
                  <Image
                    src="/images/clinic-entrance.jpg"
                    alt="Trim Medical Centre Entrance at 1282 Trim Road, Unit B"
                    width={800}
                    height={550}
                    quality={75}
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* Google Map & Directions */}
              <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-lg font-bold text-[#12304A]">
                    Map &amp; Directions
                  </h3>
                  <a
                    href="https://www.google.com/maps/dir/?api=1&destination=1282+Trim+Rd+Orl%C3%A9ans+ON+K4A+3P7"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-cyan-600 hover:text-cyan-700 font-semibold text-sm sm:text-base transition-colors"
                  >
                    Get Directions
                    <svg
                      className="w-4 h-4 ml-1"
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
                  </a>
                </div>
                <div className="rounded-xl overflow-hidden h-[260px] bg-[#12304A]-100 border border-slate-200/80">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2796.9693144595276!2d-75.48229282372449!3d45.490562671074414!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4cce13bffd30622b%3A0x25df1a6495298a33!2s1282%20Trim%20Rd%2C%20Orl%C3%A9ans%2C%20ON%20K4A%203P7!5e0!3m2!1sen!2sca!4v1776962002053!5m2!1sen!2sca"
                    width="100%"
                    height="260"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Trim Medical Centre Location"
                    className="w-full h-[260px] block"
                  ></iframe>
                </div>
              </div>

              {/* Emergency Info */}
              <div className="bg-cyan-700 text-white rounded-2xl p-5 sm:p-6 shadow-xs">
                <div className="flex items-start space-x-3.5">
                  <div className="w-9 h-9 rounded-xl bg-cyan-500/15 border border-cyan-400/25 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg
                      className="w-5 h-5 text-cyan-400"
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
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-base">
                      Medical Emergencies
                    </h4>
                    <p className="text-slate-300 text-sm sm:text-base mt-1 leading-relaxed">
                      For medical emergencies, call{" "}
                      <span className="font-bold text-white">911</span> or go
                      directly to your nearest hospital emergency department.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
