"use client";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useLanguage } from "@/contexts/LanguageContext";

export default function AppointmentBooking() {
  const { t } = useLanguage();
  const isInitialLoad = useRef(true);

  // State management
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [availableSlots, setAvailableSlots] = useState([]);
  const [availableDates, setAvailableDates] = useState([]);
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [otherProvince, setOtherProvince] = useState("");
  const [hoveredDate, setHoveredDate] = useState(null);
  const [confirmedDetails, setConfirmedDetails] = useState(null);

  // Form data
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    gender: "",
    healthcareProvince: "",
    healthcareNumber: "",
    dateOfBirth: "",
    cellPhone: "",
    address: "",
    country: "Canada",
    postalCode: "",
    appointmentDate: "",
    appointmentTime: "",
    reason: "",
    notes: "",
    urgency: "medium",
    howDidYouHearAboutUs: "",
    howDidYouHearAboutUsOther: "",
  });

  const canadianProvinces = [
    "Alberta",
    "British Columbia",
    "Manitoba",
    "New Brunswick",
    "Newfoundland and Labrador",
    "Northwest Territories",
    "Nova Scotia",
    "Nunavut",
    "Ontario",
    "Prince Edward Island",
    "Quebec",
    "Saskatchewan",
    "Yukon",
  ];

  const formatDateDisplay = (dateString) => {
    if (!dateString) return "";
    if (
      typeof dateString === "string" &&
      dateString.match(/^\d{4}-\d{2}-\d{2}$/)
    ) {
      const [year, month, day] = dateString.split("-");
      const dateObj = new Date(year, month - 1, day);
      return dateObj.toLocaleDateString("en-US", {
        weekday: "long",
        month: "long",
        day: "numeric",
      });
    }
    return dateString;
  };

  const fetchClinicData = async () => {
    setLoading(true);
    try {
      const response = await fetch("/api/appointments");
      const data = await response.json();
      if (data.success) {
        setAvailableDates(data.availableDates || []);
      } else {
        setError(data.message || "Failed to load clinic information");
      }
    } catch (error) {
      setError("Failed to load clinic information. Please try again.");
    } finally {
      setLoading(false);
      // Scroll to top after initial data load to fix iOS Safari scroll position
      // when DOM height changes from loading spinner to full content
      if (isInitialLoad.current) {
        isInitialLoad.current = false;
        requestAnimationFrame(() => {
          window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
        });
      }
    }
  };

  const fetchAvailableSlots = async (date) => {
    setLoading(true);
    try {
      const response = await fetch(`/api/appointments?date=${date}`);
      const data = await response.json();
      if (data.success) {
        setAvailableSlots(data.slots);
      } else {
        setAvailableSlots([]);
      }
    } catch (error) {
      setAvailableSlots([]);
    } finally {
      setLoading(false);
      // Scroll to top after initial data load to fix iOS Safari scroll position
      // when DOM height changes from loading spinner to full content
      if (isInitialLoad.current) {
        isInitialLoad.current = false;
        requestAnimationFrame(() => {
          window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
        });
      }
    }
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchClinicData();
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (selectedDate) fetchAvailableSlots(selectedDate);
  }, [selectedDate]);

  const handleDateSelect = (date) => {
    setSelectedDate(date);
    setFormData((prev) => ({ ...prev, appointmentDate: date }));
    setSelectedTime("");
    setStep(2);
  };

  const handleTimeSelect = (time) => {
    setSelectedTime(time);
    setFormData((prev) => ({ ...prev, appointmentTime: time }));
    setStep(3);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
      ...(name === "howDidYouHearAboutUs" && value !== "Other"
        ? { howDidYouHearAboutUsOther: "" }
        : {}),
    }));
  };

  const handleHealthcareProvinceChange = (e) => {
    const value = e.target.value;
    setFormData((prev) => ({ ...prev, healthcareProvince: value }));
    if (value !== "Other") setOtherProvince("");
  };

  const handleOtherProvinceChange = (e) => {
    const value = e.target.value;
    setOtherProvince(value);
    setFormData((prev) => ({ ...prev, healthcareProvince: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");

    const finalFormData = {
      ...formData,
      healthcareProvince:
        formData.healthcareProvince === "Other"
          ? otherProvince
          : formData.healthcareProvince,
    };

    try {
      const response = await fetch("/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(finalFormData),
      });

      const data = await response.json();

      if (data.success) {
        setConfirmedDetails({
          date: selectedDate,
          time: selectedTime,
          firstName: formData.firstName,
          lastName: formData.lastName,
        });
        setSuccess("Appointment booked successfully!");
        setStep(4);
        setFormData({
          firstName: "",
          lastName: "",
          email: "",
          gender: "",
          healthcareProvince: "",
          healthcareNumber: "",
          dateOfBirth: "",
          cellPhone: "",
          address: "",
          country: "Canada",
          postalCode: "",
          appointmentDate: "",
          appointmentTime: "",
          reason: "",
          notes: "",
          urgency: "medium",
          howDidYouHearAboutUs: "",
          howDidYouHearAboutUsOther: "",
        });
        setOtherProvince("");
        setSelectedDate("");
        setSelectedTime("");
      } else {
        setError(data.message);
      }
    } catch (error) {
      setError("Failed to book appointment. Please try again.");
    } finally {
      setLoading(false);
      // Scroll to top after initial data load to fix iOS Safari scroll position
      // when DOM height changes from loading spinner to full content
      if (isInitialLoad.current) {
        isInitialLoad.current = false;
        requestAnimationFrame(() => {
          window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
        });
      }
    }
  };

  const resetForm = () => {
    setStep(1);
    setSelectedDate("");
    setSelectedTime("");
    setConfirmedDetails(null);
    setOtherProvince("");
    setError("");
    setSuccess("");
    fetchClinicData();
  };

  const inputClass =
    "w-full px-4 py-2.5 bg-[#12304A]-50/70 focus:bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-cyan-600 focus:ring-2 focus:ring-cyan-600/15 transition-all text-slate-800 text-base placeholder:text-slate-400";

  return (
    <div className="min-h-screen bg-[#12304A]-50 text-slate-700">
      {/* Hero Section */}
      <div className="bg-white border-b border-slate-200/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-50 border border-cyan-200/80 text-cyan-700 text-sm font-semibold uppercase tracking-widest mb-3">
            {/* <span className="w-2 h-2 rounded-full bg-cyan-600"></span> */}
            <span>Walk-In &amp; Clinic Booking</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold text-[#12304A] mb-3 tracking-tight">
            {t("book_title")}
          </h1>
          <p className="text-slate-600 text-base sm:text-lg max-w-lg mx-auto">
            {t("book_subtitle")}
          </p>
        </div>
      </div>

      {/* Meet-and-Greet & Waitlist Notification Banner */}
      <div className="bg-white border-b border-slate-200/80">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-5">
          <div className="bg-cyan-50/60 border border-cyan-200/80 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3.5 flex-1">
              <div className="flex-shrink-0 w-10 h-10 bg-cyan-600 text-white rounded-xl flex items-center justify-center mt-0.5 shadow-2xs">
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
                    d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                  />
                </svg>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <span className="text-xs font-bold uppercase tracking-wider bg-cyan-100/80 text-cyan-800 px-2.5 py-0.5 rounded-md">
                    Meet &amp; Greet Availability
                  </span>
                  <span className="text-sm sm:text-base font-bold text-[#12304A]">
                    Dr. Ahmad Bayaa • Starting November 23
                  </span>
                </div>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-2">
                  Dr. Bayaa is available for meet-and-greet appointments from{" "}
                  <strong className="text-[#12304A]">November 23</strong>.
                </p>
                <div className="bg-white border border-cyan-100 rounded-xl p-2.5 text-sm text-slate-600 leading-relaxed">
                  <strong className="text-[#12304A] font-semibold">
                    Waitlist Note:
                  </strong>{" "}
                  Our team is currently contacting people on the waitlist to
                  arrange appointments.
                </div>
              </div>
            </div>
            <div className="flex-shrink-0 w-full sm:w-auto self-stretch sm:self-center">
              <Link
                href="/waitlist"
                className="inline-flex items-center justify-center w-full sm:w-auto px-4 py-2.5 bg-cyan-600 hover:bg-cyan-700 text-white text-sm sm:text-base font-semibold rounded-xl shadow-2xs transition-colors gap-1.5 whitespace-nowrap"
              >
                <span>Register with Us</span>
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

      {/* Walk-In Booking Slots Header & Steps */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-3">
        <div className="text-center max-w-xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-[#12304A] tracking-tight">
            Walk-In Booking Slots
          </h2>
          <p className="text-sm sm:text-base text-slate-500 mt-1">
            Choose an available date and time slot below to reserve your walk-in
            visit
          </p>
        </div>
      </div>

      {/* Progress Steps */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-6">
        <div className="flex items-center justify-center">
          <div className="flex items-center">
            <div
              className={`flex items-center justify-center w-9 h-9 rounded-full text-base font-bold transition-colors ${
                step >= 1
                  ? "bg-cyan-600 text-white shadow-2xs"
                  : "bg-[#12304A]-200 text-slate-500"
              }`}
            >
              1
            </div>
            <div
              className={`w-16 sm:w-24 h-0.5 transition-colors ${
                step >= 2 ? "bg-cyan-600" : "bg-[#12304A]-200"
              }`}
            ></div>
            <div
              className={`flex items-center justify-center w-9 h-9 rounded-full text-base font-bold transition-colors ${
                step >= 2
                  ? "bg-cyan-600 text-white shadow-2xs"
                  : "bg-[#12304A]-200 text-slate-500"
              }`}
            >
              2
            </div>
            <div
              className={`w-16 sm:w-24 h-0.5 transition-colors ${
                step >= 3 ? "bg-cyan-600" : "bg-[#12304A]-200"
              }`}
            ></div>
            <div
              className={`flex items-center justify-center w-9 h-9 rounded-full text-base font-bold transition-colors ${
                step >= 3
                  ? "bg-cyan-600 text-white shadow-2xs"
                  : "bg-[#12304A]-200 text-slate-500"
              }`}
            >
              3
            </div>
          </div>
        </div>
        <div className="flex justify-center mt-2 text-sm font-semibold text-slate-600">
          <span className="w-20 sm:w-28 text-center">Date</span>
          <span className="w-20 sm:w-28 text-center">Time</span>
          <span className="w-20 sm:w-28 text-center">Details</span>
        </div>
      </div>

      {/* Step 1: Date Selection */}
      {step === 1 && (
        <div className="step-enter max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
          <div className="bg-white border border-slate-200/80 rounded-2xl overflow-hidden shadow-xs">
            <div className="p-6 sm:p-8">
              <div className="mb-6 pb-4 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-[#12304A]">
                    Walk-In Booking Slots — Select Date
                  </h3>
                  <p className="text-sm text-slate-500 mt-0.5">
                    Click on an available date below to view open time slots
                  </p>
                </div>
                <span className="inline-flex items-center self-start sm:self-auto px-3 py-1 rounded-lg text-sm font-semibold bg-cyan-50 text-cyan-700 border border-cyan-100">
                  Step 1 of 3: Select Date
                </span>
              </div>
              {loading ? (
                <div className="flex flex-col items-center justify-center py-16">
                  <div className="w-10 h-10 border-2 border-slate-200 border-t-cyan-600 rounded-full animate-spin"></div>
                  <p className="mt-4 text-slate-500 text-base">
                    Loading available dates...
                  </p>
                </div>
              ) : availableDates.length > 0 ? (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3.5">
                  {availableDates.map((dateInfo) => {
                    const isFullyBooked = dateInfo.fullyBooked === true;
                    const isSelected = !isFullyBooked && selectedDate === dateInfo.date;
                    const isHovered = !isFullyBooked && hoveredDate === dateInfo.date;
                    return (
                      <button
                        key={dateInfo.date}
                        onClick={() => !isFullyBooked && handleDateSelect(dateInfo.date)}
                        onMouseEnter={() => !isFullyBooked && setHoveredDate(dateInfo.date)}
                        onMouseLeave={() => setHoveredDate(null)}
                        disabled={isFullyBooked}
                        className={`group relative p-4 rounded-xl text-center transition-all duration-200 border ${
                          isFullyBooked
                            ? "bg-slate-50 border-slate-200/60 text-slate-400 cursor-not-allowed opacity-70"
                            : isSelected
                              ? "bg-cyan-600 text-white border-cyan-600 shadow-sm"
                              : isHovered
                                ? "bg-cyan-50/60 border-cyan-300 text-[#12304A]"
                                : "bg-white border-slate-200/80 hover:border-cyan-300 text-[#12304A]"
                        }`}
                      >
                        <div
                          className={`text-3xl font-bold ${
                            isFullyBooked
                              ? "text-slate-400"
                              : isSelected ? "text-white" : "text-[#12304A]"
                          }`}
                        >
                          {(() => {
                            const [y, m, d] = dateInfo.date.split("-");
                            return new Date(y, m - 1, d).getDate();
                          })()}
                        </div>
                        <div
                          className={`text-base font-medium mt-1 ${
                            isFullyBooked
                              ? "text-slate-400"
                              : isSelected ? "text-cyan-50" : "text-slate-600"
                          }`}
                        >
                          {(() => {
                            const [y, m, d] = dateInfo.date.split("-");
                            return new Date(y, m - 1, d).toLocaleDateString(
                              "en-US",
                              { weekday: "short", month: "short" },
                            );
                          })()}
                        </div>
                        {dateInfo.isToday && (
                          <span
                            className={`absolute -top-2 -right-2 text-xs font-bold px-2 py-0.5 rounded-full ${
                              isFullyBooked
                                ? "bg-slate-200 text-slate-500"
                                : isSelected
                                  ? "bg-[#12304A] text-white"
                                  : "bg-cyan-100 text-cyan-800"
                            }`}
                          >
                            Today
                          </span>
                        )}
                        <div
                          className={`mt-3 pt-2 border-t text-sm font-semibold ${
                            isFullyBooked
                              ? "border-slate-200/60 text-red-400"
                              : isSelected
                                ? "border-cyan-500 text-cyan-50"
                                : "border-slate-100 text-cyan-700"
                          }`}
                        >
                          {isFullyBooked ? "Fully Booked" : `${dateInfo.availableSlots || 0} slots`}
                        </div>
                      </button>
                    );
                  })}
                </div>
              ) : (
                <div className="text-center py-16">
                  <div className="w-16 h-16 bg-cyan-50 border border-cyan-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <svg
                      className="w-8 h-8 text-cyan-600"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.75}
                        d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                      />
                    </svg>
                  </div>
                  <p className="text-slate-800 font-semibold text-lg">
                    No available dates at the moment
                  </p>
                  <p className="text-slate-500 text-base mt-1">
                    Please check back later or contact reception at 705-242-5090
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Step 2: Time Selection */}
      {step === 2 && (
        <div className="step-enter max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
          <div className="bg-white border border-slate-200/80 rounded-2xl overflow-hidden shadow-xs">
            <div className="p-6 sm:p-8">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 pb-4 border-b border-slate-100 gap-3">
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-[#12304A]">
                    Walk-In Booking Slots — Select Time
                  </h3>
                  <p className="text-sm text-slate-500 mt-0.5">
                    Selected Date:{" "}
                    <span className="font-semibold text-slate-800">
                      {selectedDate && formatDateDisplay(selectedDate)}
                    </span>
                  </p>
                </div>
                <div className="flex items-center gap-3 self-start sm:self-auto">
                  <span className="inline-flex items-center px-3 py-1 rounded-lg text-sm font-semibold bg-cyan-50 text-cyan-700 border border-cyan-100">
                    Step 2 of 3: Select Time
                  </span>
                  <button
                    onClick={() => setStep(1)}
                    className="text-sm sm:text-base text-cyan-600 hover:text-cyan-700 font-semibold transition-colors"
                  >
                    ← Change Date
                  </button>
                </div>
              </div>

              {loading ? (
                <div className="flex flex-col items-center justify-center py-16">
                  <div className="w-10 h-10 border-2 border-slate-200 border-t-cyan-600 rounded-full animate-spin"></div>
                  <p className="mt-4 text-slate-500 text-base">
                    Loading time slots...
                  </p>
                </div>
              ) : availableSlots.length > 0 ? (
                <>
                  <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                    {availableSlots.map((slot, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleTimeSelect(slot.time)}
                        disabled={!slot.available}
                        className={`py-3 rounded-xl text-center text-base font-semibold transition-all duration-200 border ${
                          selectedTime === slot.time
                            ? "bg-cyan-600 text-white border-cyan-600 shadow-xs"
                            : slot.available
                              ? "bg-white border-slate-200/80 text-slate-800 hover:border-cyan-400 hover:bg-cyan-50/50"
                              : "bg-[#12304A]-50 border-slate-200/60 text-slate-400 cursor-not-allowed line-through"
                        }`}
                      >
                        {slot.time}
                      </button>
                    ))}
                  </div>
                  {selectedTime && (
                    <div className="mt-8 pt-4 border-t border-slate-100 flex justify-end">
                      <button
                        onClick={() => setStep(3)}
                        className="px-6 py-2.5 bg-cyan-600 text-white rounded-xl hover:bg-cyan-700 transition-colors font-semibold text-base shadow-2xs"
                      >
                        Continue
                        <svg
                          className="w-4 h-4 ml-2 inline"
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
                      </button>
                    </div>
                  )}
                </>
              ) : (
                <div className="text-center py-16">
                  <div className="w-16 h-16 bg-cyan-50 border border-cyan-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <svg
                      className="w-8 h-8 text-cyan-600"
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
                  <p className="text-slate-800 font-semibold text-lg">
                    No available time slots for this date
                  </p>
                  <button
                    onClick={() => setStep(1)}
                    className="mt-4 text-cyan-600 hover:text-cyan-700 font-semibold text-base"
                  >
                    ← Choose another date
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Step 3: Personal Details */}
      {step === 3 && (
        <div className="step-enter max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Side - Appointment Summary */}
            <div className="lg:col-span-1">
              <div className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-xs sticky top-24">
                <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100">
                  <h3 className="font-bold text-[#12304A] text-lg">
                    Appointment Summary
                  </h3>
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="text-sm font-semibold text-cyan-600 hover:text-cyan-700"
                  >
                    Edit
                  </button>
                </div>
                <div className="space-y-3 text-base">
                  <div className="flex justify-between gap-2">
                    <span className="font-medium text-slate-500">Date</span>
                    <span className="font-semibold text-[#12304A] text-right">
                      {selectedDate && formatDateDisplay(selectedDate)}
                    </span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="font-medium text-slate-500">Time</span>
                    <span className="font-semibold text-cyan-700">
                      {selectedTime}
                    </span>
                  </div>
                  <div className="pt-3 border-t border-slate-100">
                    <p className="text-slate-500 text-sm font-medium">
                      Location
                    </p>
                    <p className="text-slate-800 text-base font-semibold mt-1">
                      Trim Medical Centre
                      <br />
                      <span className="font-normal text-slate-600">
                        1282 Trim Rd, Unit B, Orléans, ON
                      </span>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Side - Form */}
            <div className="lg:col-span-2">
              <div className="bg-white border border-slate-200/80 rounded-2xl overflow-hidden shadow-xs">
                <div className="p-6 sm:p-8">
                  <h2 className="text-xl sm:text-2xl font-bold text-[#12304A] mb-1">
                    Your Information
                  </h2>
                  <p className="text-base text-slate-500 mb-6">
                    Please fill out all required fields to complete your booking
                  </p>

                  <form onSubmit={handleSubmit}>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-base font-semibold text-slate-800 mb-1.5">
                          First Name <span className="text-cyan-600">*</span>
                        </label>
                        <input
                          type="text"
                          name="firstName"
                          value={formData.firstName}
                          onChange={handleInputChange}
                          required
                          className={inputClass}
                          placeholder="John"
                        />
                      </div>
                      <div>
                        <label className="block text-base font-semibold text-slate-800 mb-1.5">
                          Last Name <span className="text-cyan-600">*</span>
                        </label>
                        <input
                          type="text"
                          name="lastName"
                          value={formData.lastName}
                          onChange={handleInputChange}
                          required
                          className={inputClass}
                          placeholder="Doe"
                        />
                      </div>
                      <div>
                        <label className="block text-base font-semibold text-slate-800 mb-1.5">
                          Email <span className="text-cyan-600">*</span>
                        </label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          required
                          className={inputClass}
                          placeholder="john@example.com"
                        />
                      </div>
                      <div>
                        <label className="block text-base font-semibold text-slate-800 mb-1.5">
                          Phone <span className="text-cyan-600">*</span>
                        </label>
                        <input
                          type="tel"
                          name="cellPhone"
                          value={formData.cellPhone}
                          onChange={handleInputChange}
                          required
                          className={inputClass}
                          placeholder="(123) 456-7890"
                        />
                      </div>
                      <div>
                        <label className="block text-base font-semibold text-slate-800 mb-1.5">
                          Date of Birth <span className="text-cyan-600">*</span>
                        </label>
                        <input
                          type="date"
                          name="dateOfBirth"
                          value={formData.dateOfBirth}
                          onChange={handleInputChange}
                          required
                          max={new Date().toISOString().split("T")[0]}
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label className="block text-base font-semibold text-slate-800 mb-1.5">
                          Gender <span className="text-cyan-600">*</span>
                        </label>
                        <select
                          name="gender"
                          value={formData.gender}
                          onChange={handleInputChange}
                          required
                          className={inputClass}
                        >
                          <option value="">Select</option>
                          <option value="Male">Male</option>
                          <option value="Female">Female</option>
                          <option value="Other">Other</option>
                        </select>
                      </div>
                      <div className="sm:col-span-2">
                        <label className="block text-base font-semibold text-slate-800 mb-1.5">
                          Street Address <span className="text-cyan-600">*</span>
                        </label>
                        <input
                          type="text"
                          name="address"
                          value={formData.address}
                          onChange={handleInputChange}
                          required
                          className={inputClass}
                          placeholder="123 Main Street"
                        />
                      </div>
                      <div>
                        <label className="block text-base font-semibold text-slate-800 mb-1.5">
                          Postal Code <span className="text-cyan-600">*</span>
                        </label>
                        <input
                          type="text"
                          name="postalCode"
                          value={formData.postalCode}
                          onChange={handleInputChange}
                          required
                          className={inputClass}
                          placeholder="A1B 2C3"
                        />
                      </div>
                      <div>
                        <label className="block text-base font-semibold text-slate-800 mb-1.5">
                          Healthcare Number{" "}
                          <span className="text-cyan-600">*</span>
                        </label>
                        <input
                          type="text"
                          name="healthcareNumber"
                          value={formData.healthcareNumber}
                          onChange={handleInputChange}
                          required
                          className={inputClass}
                          placeholder="123456789"
                        />
                      </div>
                      <div>
                        <label className="block text-base font-semibold text-slate-800 mb-1.5">
                          Healthcare Province{" "}
                          <span className="text-cyan-600">*</span>
                        </label>
                        <select
                          name="healthcareProvince"
                          value={formData.healthcareProvince}
                          onChange={handleHealthcareProvinceChange}
                          required
                          className={inputClass}
                        >
                          <option value="">Select Province</option>
                          {canadianProvinces.map((province) => (
                            <option key={province} value={province}>
                              {province}
                            </option>
                          ))}
                          <option value="Other">Other</option>
                        </select>
                      </div>
                      {formData.healthcareProvince === "Other" && (
                        <div className="sm:col-span-2">
                          <input
                            type="text"
                            value={otherProvince}
                            onChange={handleOtherProvinceChange}
                            required
                            className={inputClass}
                            placeholder="Please specify your province"
                          />
                        </div>
                      )}
                      <div className="sm:col-span-2">
                        <label className="block text-base font-semibold text-slate-800 mb-1.5">
                          Reason for Appointment{" "}
                          <span className="text-cyan-600">*</span>
                        </label>
                        <textarea
                          name="reason"
                          value={formData.reason}
                          onChange={handleInputChange}
                          required
                          rows={3}
                          className={`${inputClass} resize-none`}
                          placeholder="Please describe the reason for your visit..."
                        />
                      </div>
                      <div className="sm:col-span-2">
                        <label className="block text-base font-semibold text-slate-800 mb-1.5">
                          How did you hear about Trim Medical Centre?{" "}
                          <span className="text-cyan-600">*</span>
                        </label>
                        <select
                          name="howDidYouHearAboutUs"
                          value={formData.howDidYouHearAboutUs}
                          onChange={handleInputChange}
                          required
                          className={inputClass}
                        >
                          <option value="">Select an option</option>
                          <option value="Canada Post flyer">
                            Flyer delivered by Canada Post
                          </option>
                          <option value="Door-delivered flyer">
                            Flyer delivered to my door
                          </option>
                          <option value="Google">Google</option>
                          <option value="Instagram/Facebook">
                            Instagram/Facebook
                          </option>
                          <option value="Friend or family">
                            Friend or family
                          </option>
                          <option value="Referred">Referred</option>
                          <option value="Other">Other</option>
                        </select>
                      </div>
                      {formData.howDidYouHearAboutUs === "Other" && (
                        <div className="sm:col-span-2">
                          <label className="block text-base font-semibold text-slate-800 mb-1.5">
                            Please specify{" "}
                            <span className="text-cyan-600">*</span>
                          </label>
                          <input
                            type="text"
                            name="howDidYouHearAboutUsOther"
                            value={formData.howDidYouHearAboutUsOther}
                            onChange={handleInputChange}
                            required
                            className={inputClass}
                            placeholder="Please tell us how you heard about us"
                          />
                        </div>
                      )}
                    </div>

                    <div className="flex flex-col sm:flex-row justify-end gap-3 mt-6 pt-5 border-t border-slate-100">
                      <button
                        type="button"
                        onClick={resetForm}
                        className="px-6 py-2.5 text-slate-700 bg-[#12304A]-100 rounded-xl hover:bg-[#12304A]-200 transition-colors font-semibold text-base"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        disabled={loading}
                        className="px-8 py-2.5 bg-cyan-600 text-white rounded-xl hover:bg-cyan-700 transition-all font-semibold text-base shadow-2xs disabled:opacity-50 flex items-center justify-center gap-2"
                      >
                        {loading ? (
                          <>
                            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                            Processing...
                          </>
                        ) : (
                          "Confirm Booking"
                        )}
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Step 4: Confirmation */}
      {step === 4 && (
        <div className="step-enter max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
          <div className="bg-white border border-slate-200/80 rounded-2xl overflow-hidden text-center shadow-xs">
            <div className="p-8 sm:p-10">
              <div className="w-16 h-16 bg-cyan-50 border border-cyan-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <svg
                  className="w-8 h-8 text-cyan-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2.2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </div>
              <h2 className="text-3xl font-bold text-[#12304A] mb-1.5">
                Appointment Confirmed
              </h2>
              <p className="text-slate-500 text-base mb-6">
                A confirmation email has been sent with your appointment details.
              </p>

              <div className="bg-[#12304A]-50 border border-slate-200/80 rounded-xl p-5 text-left mb-5">
                <h3 className="font-bold text-[#12304A] text-base mb-3">
                  Appointment Details
                </h3>
                <div className="space-y-2.5 text-base">
                  {confirmedDetails?.date && (
                    <div className="flex justify-between">
                      <span className="text-slate-500">Date &amp; Time</span>
                      <span className="font-semibold text-[#12304A]">
                        {formatDateDisplay(confirmedDetails.date)} at{" "}
                        {confirmedDetails.time}
                      </span>
                    </div>
                  )}
                  {confirmedDetails?.firstName && (
                    <div className="flex justify-between">
                      <span className="text-slate-500">Patient</span>
                      <span className="font-semibold text-[#12304A]">
                        {confirmedDetails.firstName} {confirmedDetails.lastName}
                      </span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span className="text-slate-500">Location</span>
                    <span className="font-semibold text-[#12304A]">
                      1282 Trim Rd, Unit B, Orléans
                    </span>
                  </div>
                </div>
              </div>

              <div className="bg-cyan-50/60 border border-cyan-100 rounded-xl p-4 mb-6 text-left">
                <div className="flex items-start gap-3">
                  <svg
                    className="w-5 h-5 text-cyan-600 mt-0.5 flex-shrink-0"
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
                  <div className="text-base text-slate-700">
                    <p className="font-bold text-[#12304A] mb-1">
                      What to bring:
                    </p>
                    <ul className="space-y-0.5 text-slate-600 text-sm">
                      <li>• Valid Ontario health card (OHIP)</li>
                      <li>• Photo ID</li>
                      <li>• List of current medications</li>
                    </ul>
                  </div>
                </div>
              </div>

              <button
                onClick={resetForm}
                className="px-6 py-2.5 bg-cyan-600 text-white rounded-xl hover:bg-cyan-700 transition-all font-semibold text-base shadow-2xs"
              >
                Book Another Appointment
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Error Message */}
      {error && step !== 4 && (
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pb-8 -mt-8">
          <div className="bg-red-50 border border-red-200 rounded-xl p-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0">
                <svg
                  className="w-4 h-4 text-red-600"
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
              </div>
              <p className="text-red-700 text-sm font-medium">{error}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
