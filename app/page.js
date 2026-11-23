// // page.js - Completely redesigned with Clean Centered Layout
// "use client";

// import Link from "next/link";
// import { useState, useEffect } from "react";
// import Announcements from "@/components/Announcements";

// export default function Home() {
//   const [currentServiceIndex, setCurrentServiceIndex] = useState(0);

//   const services = [
//     {
//       title: "Family Medicine",
//       description: "Primary care for all ages from infants to seniors",
//     },
//     {
//       title: "Chronic Care",
//       description: "Diabetes, hypertension and heart condition management",
//     },
//     {
//       title: "Preventive Health",
//       description: "Regular check-ups, vaccinations and health screenings",
//     },
//     {
//       title: "Sick Notes",
//       description: "Same-day school, university and work sick notes",
//     },
//     {
//       title: "STI Screening",
//       description: "Confidential and accurate testing",
//     },
//     {
//       title: "WSIB Forms",
//       description: "WSIB medical assessments and form 8 completion",
//     },
//     {
//       title: "Driver's Medicals",
//       description: "Same-day MTO drivers medical exam",
//     },
//     {
//       title: "Counselling",
//       description: "Professional health counselling services",
//     },
//     { title: "Treatments", description: "Comprehensive medical treatments" },
//   ];

//   const values = [
//     {
//       title: "Patient-Centered Care",
//       description:
//         "Every treatment plan is tailored to your unique health needs and lifestyle",
//     },
//     {
//       title: "Continuity of Care",
//       description:
//         "Build a long-term relationship with your dedicated family physician",
//     },
//     {
//       title: "Evidence-Based Medicine",
//       description:
//         "Treatment decisions based on the latest medical research and guidelines",
//     },
//     {
//       title: "Compassionate Approach",
//       description:
//         "Healthcare delivered with empathy, respect, and understanding",
//     },
//   ];

//   const practiceFeatures = [
//     {
//       title: "Same-Day Appointments",
//       description: "Urgent care needs addressed promptly",
//     },
//     {
//       title: "OHIP Billed Services",
//       description: "Most medical services covered by Ontario Health Insurance",
//     },
//     {
//       title: "Comprehensive Care",
//       description: "Full-spectrum family medicine for all ages",
//     },
//     {
//       title: "Welcoming Environment",
//       description: "Comfortable clinic designed for patient relaxation",
//     },
//   ];

//   const credentials = [
//     {
//       title: "Medical Degree",
//       value: "MD - Doctor of Medicine",
//     },
//     {
//       title: "Canadian Certification",
//       value: "CCFP - Canadian College of Family Physicians",
//     },
//     {
//       title: "UK Certification",
//       value: "MRCGP - Member of Royal College of General Practitioners",
//     },
//   ];

//   // Auto-rotate services
//   useEffect(() => {
//     const interval = setInterval(() => {
//       setCurrentServiceIndex((prev) => (prev + 1) % services.length);
//     }, 4000);
//     return () => clearInterval(interval);
//   }, [services.length]);

//   const nextService = () => {
//     setCurrentServiceIndex((prev) => (prev + 1) % services.length);
//   };

//   const prevService = () => {
//     setCurrentServiceIndex(
//       (prev) => (prev - 1 + services.length) % services.length,
//     );
//   };

//   return (
//     <div className="min-h-screen bg-white">
//       {/* Announcements */}
//       <div className="relative z-20 max-w-6xl mx-auto px-4 sm:px-6 lg:px-12 pt-3 sm:pt-6">
//         <Announcements />
//       </div>

//       {/* Hero Section with Background Image - reduced padding on mobile */}
//       <section
//         className="relative bg-cover bg-center bg-no-repeat py-10 sm:py-14 lg:py-20"
//         style={{
//           backgroundImage:
//             "url('https://res.cloudinary.com/dveill0ji/image/upload/v1777532146/Trim3_sc7fb7.jpg')",
//         }}
//       >
//         {/* Dark Overlay */}
//         <div className="absolute inset-0 bg-black/50"></div>

//         <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-12 text-center text-white">
//           {/* Badge */}
//           <div className="inline-flex items-center px-3 py-1 rounded-full bg-white/10 backdrop-blur-sm text-white text-xs sm:text-sm font-medium mb-4 sm:mb-6">
//             <svg
//               className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2"
//               fill="none"
//               stroke="currentColor"
//               viewBox="0 0 24 24"
//             >
//               <path
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 strokeWidth={2}
//                 d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
//               />
//             </svg>
//             Accepting New Patients
//           </div>

//           {/* Title */}
//           <h1 className="text-xl sm:text-3xl lg:text-4xl xl:text-4xl font-bold leading-tight tracking-tight mb-3 sm:mb-6">
//             Comprehensive Medical Care
//             <br />
//             <span className="text-white/90 text-base  sm:text-xl lg:text-2xl block mt-1">
//               Accessible. Reliable. Patient-focused.
//             </span>
//           </h1>

//           {/* BUTTON ROWS - MOBILE STACKED, DESKTOP ROW */}
//           <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-center sm:gap-4 mb-4 sm:mb-6">
//             {/* ROSTERED - SMALLEST */}
//             <Link
//               href=""
//               className="inline-flex w-40 sm:w-auto items-center justify-center px-4 sm:px-6 py-2 sm:py-3 rounded-xl bg-white text-gray-700 font-semibold text-sm sm:text-base border border-cyan-400 hover:bg-cyan-50 transition-all duration-200"
//             >
//               Rostered Patients
//               <svg
//                 className="w-3 h-3 sm:w-4 sm:h-4 ml-1 sm:ml-2"
//                 fill="none"
//                 stroke="currentColor"
//                 viewBox="0 0 24 24"
//               >
//                 <path
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                   strokeWidth={2}
//                   d="M9 5l7 7-7 7"
//                 />
//               </svg>
//             </Link>

//             {/* WAITLIST - MEDIUM */}
//             <Link
//               href="/waitlist"
//               className="inline-flex w-48 sm:w-auto items-center justify-center px-5 sm:px-8 py-2 sm:py-3 rounded-xl bg-transparent border border-cyan-400 text-white font-semibold text-sm sm:text-base hover:bg-cyan-500/10 transition-all duration-200"
//             >
//               <svg
//                 className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2"
//                 fill="none"
//                 stroke="currentColor"
//                 viewBox="0 0 24 24"
//               >
//                 <path
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                   strokeWidth={2}
//                   d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13-5.197a6 6 0 00-9 5.197"
//                 />
//               </svg>
//               Join Waitlist
//             </Link>
//           </div>

//           {/* SECOND ROW - ALSO RESPONSIVE */}
//           <div className="flex justify-center">
//             <Link
//               href="/book-appointment"
//               className="inline-flex w-56 sm:w-auto items-center justify-center px-6 sm:px-10 py-2 sm:py-3 rounded-xl bg-transparent border border-cyan-400 text-white font-semibold text-sm sm:text-base hover:bg-cyan-500/10 transition-all duration-200"
//             >
//               <svg
//                 className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2"
//                 fill="none"
//                 stroke="currentColor"
//                 viewBox="0 0 24 24"
//               >
//                 <path
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                   strokeWidth={2}
//                   d="M13 10V3L4 14h7v7l9-11h-7z"
//                 />
//               </svg>
//               Book Walk-In Care
//             </Link>
//           </div>
//         </div>
//       </section>

//       {/* Stats Section - reduced padding on mobile */}
//       {/* Practice Features Section - reduced padding on mobile */}
//       <section className="bg-white py-12 sm:py-20">
//         <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-12">
//           <div className="text-center mb-4 sm:mb-6">
//             <h2 className="text-2xl sm:text-3xl font-bold text-gray-700 mb-3 sm:mb-4">
//               Practice Features
//             </h2>
//             <div className="w-10 h-0.5 bg-cyan-30-300 rounded-full mx-auto mb-4 sm:mb-6"></div>
//             <p className="text-sm sm:text-base text-gray-600 max-w-2xl mx-auto">
//               Designed with your comfort and convenience in mind
//             </p>
//           </div>

//           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
//             {practiceFeatures.map((feature, index) => (
//               <div
//                 key={index}
//                 className="bg-cyan-30 rounded-xl p-5 sm:p-6 text-center transition-all duration-300 border border-gray-100 hover:shadow-md"
//               >
//                 <div className="w-10 h-10 sm:w-14 sm:h-14 bg-cyan-30-200 rounded-xl flex items-center justify-center mx-auto mb-3 sm:mb-4">
//                   <svg
//                     className="w-5 h-5 sm:w-7 sm:h-7 text-cyan-600"
//                     fill="none"
//                     stroke="currentColor"
//                     viewBox="0 0 24 24"
//                   >
//                     <path
//                       strokeLinecap="round"
//                       strokeLinejoin="round"
//                       strokeWidth={1.5}
//                       d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
//                     />
//                   </svg>
//                 </div>
//                 <h3 className="text-base sm:text-lg font-semibold text-gray-700 mb-2">
//                   {feature.title}
//                 </h3>
//                 <p className="text-xs sm:text-sm text-gray-600">
//                   {feature.description}
//                 </p>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Services Section - Sliding Carousel */}
//       <section className="bg-cyan-30 py-10 sm:py-10">
//         <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-12 text-center">
//           <h2 className="text-2xl sm:text-3xl font-bold text-gray-700 mb-3 sm:mb-4">
//             Our Services
//           </h2>
//           <div className="w-10 h-0.5 bg-cyan-30-300 rounded-full mx-auto mb-4 sm:mb-6"></div>
//           <p className="text-sm sm:text-base text-gray-600 mb-4 sm:mb-6 max-w-2xl mx-auto">
//             Comprehensive family medicine services to keep you and your family
//             healthy
//           </p>

//           {/* Sliding Carousel */}
//           <div className="relative">
//             <div className="overflow-hidden">
//               <div
//                 className="transition-transform duration-500 ease-in-out flex"
//                 style={{
//                   transform: `translateX(-${currentServiceIndex * 100}%)`,
//                 }}
//               >
//                 {services.map((service, index) => (
//                   <div
//                     key={index}
//                     className="w-full flex-shrink-0 px-2 sm:px-4"
//                   >
//                     <div className="bg-white rounded-2xl p-6 sm:p-10 text-center shadow-sm border border-gray-100">
//                       <div className="w-12 h-12 sm:w-16 sm:h-16 bg-cyan-30-100 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-5">
//                         <svg
//                           className="w-6 h-6 sm:w-8 sm:h-8 text-cyan-600"
//                           fill="none"
//                           stroke="currentColor"
//                           viewBox="0 0 24 24"
//                         >
//                           <path
//                             strokeLinecap="round"
//                             strokeLinejoin="round"
//                             strokeWidth={1.5}
//                             d="M19 21l-7-5-7 5V5a2 2 0 012-2h10a2 2 0 012 2v16z"
//                           />
//                         </svg>
//                       </div>
//                       <h3 className="text-lg sm:text-xl font-semibold text-gray-700 mb-2 sm:mb-3">
//                         {service.title}
//                       </h3>
//                       <p className="text-xs sm:text-sm text-gray-600">
//                         {service.description}
//                       </p>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             </div>

//             {/* Navigation Buttons - Smaller on mobile */}
//             <button
//               onClick={prevService}
//               className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-2 sm:-translate-x-4 lg:-translate-x-6 w-8 h-8 sm:w-10 sm:h-10 bg-white border border-gray-200 rounded-full shadow-md hover:bg-cyan-30 transition-all flex items-center justify-center"
//             >
//               <svg
//                 className="w-4 h-4 sm:w-5 sm:h-5 text-gray-600"
//                 fill="none"
//                 stroke="currentColor"
//                 viewBox="0 0 24 24"
//               >
//                 <path
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                   strokeWidth={2}
//                   d="M15 19l-7-7 7-7"
//                 />
//               </svg>
//             </button>
//             <button
//               onClick={nextService}
//               className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-2 sm:translate-x-4 lg:translate-x-6 w-8 h-8 sm:w-10 sm:h-10 bg-white border border-gray-200 rounded-full shadow-md hover:bg-cyan-30 transition-all flex items-center justify-center"
//             >
//               <svg
//                 className="w-4 h-4 sm:w-5 sm:h-5 text-gray-600"
//                 fill="none"
//                 stroke="currentColor"
//                 viewBox="0 0 24 24"
//               >
//                 <path
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                   strokeWidth={2}
//                   d="M9 5l7 7-7 7"
//                 />
//               </svg>
//             </button>

//             {/* Dots Indicator */}
//             <div className="flex justify-center space-x-1 sm:space-x-2 mt-6 sm:mt-8">
//               {services.map((_, index) => (
//                 <button
//                   key={index}
//                   onClick={() => setCurrentServiceIndex(index)}
//                   className={`transition-all duration-200 rounded-full ${index === currentServiceIndex ? "w-6 sm:w-8 h-1 bg-cyan-30-700" : "w-1 h-1 sm:w-1.5 sm:h-1.5 bg-cyan-30-300 hover:bg-cyan-30-400"}`}
//                 />
//               ))}
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Practice Philosophy Section - reduced padding on mobile */}
//       <section className="bg-white py-12 sm:py-20">
//         <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-12">
//           <div className="text-center mb-4 sm:mb-6">
//             <h2 className="text-2xl sm:text-3xl font-bold text-gray-700 mb-3 sm:mb-4">
//               Our Practice Philosophy
//             </h2>
//             <div className="w-10 h-0.5 bg-cyan-30-300 rounded-full mx-auto mb-4 sm:mb-6"></div>
//             <p className="text-sm sm:text-base text-gray-600 max-w-2xl mx-auto">
//               Guided by principles that put your health and well-being first
//             </p>
//           </div>
//           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
//             {values.map((value, index) => (
//               <div key={index} className="text-center">
//                 <div className="w-12 h-12 sm:w-16 sm:h-16 bg-cyan-30-100 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
//                   <svg
//                     className="w-6 h-6 sm:w-8 sm:h-8 text-cyan-600"
//                     fill="none"
//                     stroke="currentColor"
//                     viewBox="0 0 24 24"
//                   >
//                     <path
//                       strokeLinecap="round"
//                       strokeLinejoin="round"
//                       strokeWidth={1.5}
//                       d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
//                     />
//                   </svg>
//                 </div>
//                 <h3 className="text-base sm:text-lg font-semibold text-gray-700 mb-2">
//                   {value.title}
//                 </h3>
//                 <p className="text-xs sm:text-sm text-gray-600">
//                   {value.description}
//                 </p>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Meet Our Physician Section - reduced padding */}
//       {/* <section className="bg-cyan-30 py-12 sm:py-20">
//         <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-12">
//           <div className="text-center mb-4 sm:mb-6">
//             <h2 className="text-2xl sm:text-3xl font-bold text-gray-700 mb-3 sm:mb-4">
//               Meet Our Physician
//             </h2>
//             <div className="w-10 h-0.5 bg-cyan-30-300 rounded-full mx-auto mb-4 sm:mb-6"></div>
//             <p className="text-sm sm:text-base text-gray-600 max-w-2xl mx-auto">
//               Experienced, compassionate, and dedicated to your family's health
//             </p>
//           </div>

//           <div className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-100 max-w-4xl mx-auto">
//             <div className="text-center mb-5 sm:mb-6">
//               <div className="w-16 h-16 sm:w-20 sm:h-20 bg-cyan-30-100 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
//                 <svg
//                   className="w-8 h-8 sm:w-10 sm:h-10 text-cyan-600"
//                   fill="none"
//                   stroke="currentColor"
//                   viewBox="0 0 24 24"
//                 >
//                   <path
//                     strokeLinecap="round"
//                     strokeLinejoin="round"
//                     strokeWidth={1.5}
//                     d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
//                   />
//                 </svg>
//               </div>
//               <h3 className="text-xl sm:text-2xl font-bold text-gray-700 mb-1">
//                 Dr. Oluwaseun Fagbolagun
//               </h3>
//               <p className="text-gray-500 font-medium mb-3 sm:mb-4 text-sm sm:text-base">
//                 Family Physician
//               </p>
//               <p className="text-sm sm:text-base text-gray-600 leading-relaxed max-w-2xl mx-auto px-2">
//                 Dr. Fagbolagun brings over a decade experience of medical
//                 practice. He is certified in family medicine by both Canadian
//                 and UK medical boards. With a commitment to excellence and a
//                 compassionate approach to patient care.
//               </p>
//             </div>

//             <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 mt-5 sm:mt-6 pt-5 sm:pt-6 border-t border-gray-200">
//               {credentials.map((credential, index) => (
//                 <div key={index} className="text-center">
//                   <div className="w-10 h-10 sm:w-12 sm:h-12 bg-cyan-30-100 rounded-xl flex items-center justify-center mx-auto mb-2 sm:mb-3">
//                     <svg
//                       className="w-5 h-5 sm:w-6 sm:h-6 text-gray-500"
//                       fill="none"
//                       stroke="currentColor"
//                       viewBox="0 0 24 24"
//                     >
//                       <path
//                         strokeLinecap="round"
//                         strokeLinejoin="round"
//                         strokeWidth={1.5}
//                         d="M12 14l9-5-9-5-9 5 9 5z"
//                       />
//                     </svg>
//                   </div>
//                   <h4 className="font-semibold text-gray-700 text-xs sm:text-sm uppercase tracking-wide">
//                     {credential.title}
//                   </h4>
//                   <p className="text-gray-500 text-xs">{credential.value}</p>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>
//       </section> */}

//       {/* Hours and Quick Contact Section - 2 columns */}
//       <section className="bg-cyan-30 py-12 sm:py-20">
//         <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-12">
//           <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
//             {/* Hours of Operation */}
//             <div className="text-center lg:text-left">
//               <h2 className="text-xl sm:text-2xl font-bold text-gray-700 mb-4 sm:mb-6">
//                 Hours of Operation
//               </h2>
//               <div className="bg-white rounded-2xl p-5 sm:p-6 shadow-sm border border-gray-100 max-w-md mx-auto lg:mx-0">
//                 <div className="space-y-2 sm:space-y-3">
//                   {[
//                     { day: "Monday", hours: "10:00 AM - 7:00 PM" },
//                     { day: "Tuesday", hours: "10:00 AM - 7:00 PM" },
//                     { day: "Wednesday", hours: "10:00 AM - 7:00 PM" },
//                     { day: "Thursday", hours: "10:00 AM - 7:00 PM" },
//                     { day: "Friday", hours: "10:00 AM - 5:00 PM" },
//                     { day: "Saturday", hours: "10:00 AM - 3:00 PM" },
//                     { day: "Sunday", hours: "Closed" },
//                   ].map((schedule, index) => (
//                     <div
//                       key={index}
//                       className="flex justify-between items-center py-1.5 sm:py-2 border-b border-gray-100 last:border-0"
//                     >
//                       <span className="font-medium text-gray-700 text-sm sm:text-base">
//                         {schedule.day}
//                       </span>
//                       <span className="text-gray-600 text-xs sm:text-sm">
//                         {schedule.hours}
//                       </span>
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             </div>

//             {/* Quick Contact */}
//             <div className="text-center lg:text-left">
//               <h2 className="text-xl sm:text-2xl font-bold text-gray-700 mb-4 sm:mb-6">
//                 Quick Contact
//               </h2>
//               <div className="bg-cyan-30-100 rounded-2xl p-5 sm:p-6 max-w-md mx-auto lg:mx-0">
//                 <div className="space-y-3 sm:space-y-4">
//                   {/* Address */}
//                   <div className="flex items-start space-x-3">
//                     <div className="w-8 h-8 sm:w-10 sm:h-10 bg-cyan-30-200 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
//                       <svg
//                         className="w-4 h-4 sm:w-5 sm:h-5 text-cyan-600"
//                         fill="none"
//                         stroke="currentColor"
//                         viewBox="0 0 24 24"
//                       >
//                         <path
//                           strokeLinecap="round"
//                           strokeLinejoin="round"
//                           strokeWidth={2}
//                           d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
//                         />
//                         <path
//                           strokeLinecap="round"
//                           strokeLinejoin="round"
//                           strokeWidth={2}
//                           d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
//                         />
//                       </svg>
//                     </div>
//                     <div>
//                       {/* <p className="text-xs text-gray-500">Address</p> */}
//                       <p className="text-gray-700 font-medium text-sm">
//                         1282 Trim Rd, Unit B
//                       </p>
//                       <p className="text-gray-700 text-sm">
//                         Orleans, ON K4A 3N3
//                       </p>
//                     </div>
//                   </div>

//                   {/* Phone */}
//                   <div className="flex items-center space-x-3">
//                     <div className="w-8 h-8 sm:w-10 sm:h-10 bg-cyan-30-200 rounded-lg flex items-center justify-center flex-shrink-0">
//                       <svg
//                         className="w-4 h-4 sm:w-5 sm:h-5 text-cyan-600"
//                         fill="none"
//                         stroke="currentColor"
//                         viewBox="0 0 24 24"
//                       >
//                         <path
//                           strokeLinecap="round"
//                           strokeLinejoin="round"
//                           strokeWidth={2}
//                           d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
//                         />
//                       </svg>
//                     </div>
//                     <div>
//                       {/* <p className="text-xs text-gray-500">Phone</p> */}
//                       <a
//                         href="tel:3438873470"
//                         className="text-gray-700 font-medium hover:text-gray-700 transition-colors text-sm"
//                       >
//                         (705) 242-5090
//                       </a>
//                     </div>
//                   </div>

//                   {/* Email */}
//                   <div className="flex items-center space-x-3">
//                     <div className="w-8 h-8 sm:w-10 sm:h-10 bg-cyan-30-200 rounded-lg flex items-center justify-center flex-shrink-0">
//                       <svg
//                         className="w-4 h-4 sm:w-5 sm:h-5 text-cyan-600"
//                         fill="none"
//                         stroke="currentColor"
//                         viewBox="0 0 24 24"
//                       >
//                         <path
//                           strokeLinecap="round"
//                           strokeLinejoin="round"
//                           strokeWidth={2}
//                           d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
//                         />
//                       </svg>
//                     </div>
//                     <div>
//                       {/* <p className="text-xs text-gray-500">Email</p> */}
//                       <a
//                         href="mailto:contact@trimmedicalcentre.ca"
//                         className="text-gray-700 font-medium hover:text-gray-700 transition-colors text-xs break-all"
//                       >
//                         contact@trimmedicalcentre.ca
//                       </a>
//                     </div>
//                   </div>

//                   {/* Fax */}
//                   <div className="flex items-center space-x-3">
//                     <div className="w-8 h-8 sm:w-10 sm:h-10 bg-cyan-30-200 rounded-lg flex items-center justify-center flex-shrink-0">
//                       <svg
//                         className="w-4 h-4 sm:w-5 sm:h-5 text-cyan-600"
//                         fill="none"
//                         stroke="currentColor"
//                         viewBox="0 0 24 24"
//                       >
//                         <path
//                           strokeLinecap="round"
//                           strokeLinejoin="round"
//                           strokeWidth={2}
//                           d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
//                         />
//                       </svg>
//                     </div>
//                     <div>
//                       <p className="text-xs text-gray-500">Fax</p>
//                       <p className="text-gray-700 font-medium text-sm">
//                         (705) 408-3177
//                       </p>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Our Location Section - Full Width with Bold Styling */}
//       <section className="bg-white py-12 sm:py-16">
//         <div className="w-full px-0">
//           <div className="text-center mb-6 sm:mb-8">
//             <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-700 mb-3">
//               Our Location
//             </h2>
//             <div className="w-12 h-0.5 bg-cyan-30-400 rounded-full mx-auto"></div>
//           </div>

//           <div className="w-full">
//             <div className="rounded-none overflow-hidden">
//               <iframe
//                 src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2796.9693144595276!2d-75.48229282372449!3d45.490562671074414!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4cce13bffd30622b%3A0x25df1a6495298a33!2s1282%20Trim%20Rd%2C%20Orl%C3%A9ans%2C%20ON%20K4A%203P7!5e0!3m2!1sen!2sca!4v1776962002053!5m2!1sen!2sca"
//                 width="100%"
//                 height="400"
//                 style={{ border: 0 }}
//                 allowFullScreen
//                 loading="lazy"
//                 referrerPolicy="no-referrer-when-downgrade"
//                 title="Trim Medical Centre Location"
//                 className="w-full"
//               ></iframe>
//             </div>
//             <div className="text-center py-4 sm:py-6 bg-cyan-30">
//               <p className="text-gray-700 font-medium text-base sm:text-lg mb-2">
//                 1282 Trim Rd, Unit B, Orleans, ON K4A 3N3
//               </p>
//               <a
//                 href="https://www.google.com/maps/dir/?api=1&destination=1282+Trim+Rd+Orl%C3%A9ans+ON+K4A+3P7"
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="inline-flex items-center text-cyan-700 hover:text-gray-700 font-semibold text-sm sm:text-base transition-colors border-b border-gray-400 hover:border-gray-700"
//               >
//                 Get Directions
//                 <svg
//                   className="w-4 h-4 ml-1"
//                   fill="none"
//                   stroke="currentColor"
//                   viewBox="0 0 24 24"
//                 >
//                   <path
//                     strokeLinecap="round"
//                     strokeLinejoin="round"
//                     strokeWidth={2}
//                     d="M9 5l7 7-7 7"
//                   />
//                 </svg>
//               </a>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Emergency Info - reduced padding */}
//       <section className="bg-cyan-30 py-6 sm:py-8">
//         <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-12">
//           <div className="bg-cyan-30-100 rounded-xl p-4 sm:p-5 text-center">
//             <div className="flex items-center justify-center space-x-2 sm:space-x-3">
//               <svg
//                 className="w-4 h-4 sm:w-5 sm:h-5 text-gray-500"
//                 fill="none"
//                 stroke="currentColor"
//                 viewBox="0 0 24 24"
//               >
//                 <path
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                   strokeWidth={2}
//                   d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.35 16.5c-.77.833.192 2.5 1.732 2.5z"
//                 />
//               </svg>
//               <div>
//                 <h4 className="font-semibold text-red-600 text-xs sm:text-sm">
//                   Emergency Care
//                 </h4>
//                 <p className="text-gray-600 text-xs">
//                   For emergencies, call 911 or visit your nearest hospital
//                   emergency department.
//                 </p>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>
//     </div>
//   );
// }

// page.js - Completely redesigned with Clean Centered Layout
"use client";

import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import Announcements from "@/components/Announcements";
import TeaserBanner from "@/components/TeaserBanner";
import { useLanguage } from "@/contexts/LanguageContext";

export default function Home() {
  const [currentServiceIndex, setCurrentServiceIndex] = useState(0);
  const [shouldLoadVideo, setShouldLoadVideo] = useState(false);
  const [isVideoVisible, setIsVideoVisible] = useState(false);
  const videoRef = useRef(null);
  const { t } = useLanguage();

  const services = [
    {
      title: t("service_family_med"),
      description: t("service_family_med_desc"),
      icon: (
        <svg className="w-6 h-6 sm:w-8 sm:h-8 text-cyan-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
    },
    {
      title: t("service_chronic_care"),
      description: t("service_chronic_care_desc"),
      icon: (
        <svg className="w-6 h-6 sm:w-8 sm:h-8 text-cyan-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
        </svg>
      ),
    },
    {
      title: t("service_preventive"),
      description: t("service_preventive_desc"),
      icon: (
        <svg className="w-6 h-6 sm:w-8 sm:h-8 text-cyan-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      ),
    },
    {
      title: t("service_sick_notes"),
      description: t("service_sick_notes_desc"),
      icon: (
        <svg className="w-6 h-6 sm:w-8 sm:h-8 text-cyan-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      ),
    },
    {
      title: t("service_sti"),
      description: t("service_sti_desc"),
      icon: (
        <svg className="w-6 h-6 sm:w-8 sm:h-8 text-cyan-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
        </svg>
      ),
    },
    {
      title: t("service_wsib"),
      description: t("service_wsib_desc"),
      icon: (
        <svg className="w-6 h-6 sm:w-8 sm:h-8 text-cyan-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
        </svg>
      ),
    },
    {
      title: t("service_drivers"),
      description: t("service_drivers_desc"),
      icon: (
        <svg className="w-6 h-6 sm:w-8 sm:h-8 text-cyan-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V5a2 2 0 114 0v1m-4 0a2 2 0 104 0m-5 8a2 2 0 100-4 2 2 0 000 4zm0 0c1.306 0 2.417.835 2.83 2M9 14a3.001 3.001 0 00-2.83 2M15 11h3m-3 4h2" />
        </svg>
      ),
    },
    {
      title: t("service_counselling"),
      description: t("service_counselling_desc"),
      icon: (
        <svg className="w-6 h-6 sm:w-8 sm:h-8 text-cyan-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
        </svg>
      ),
    },
    {
      title: t("service_treatments"),
      description: t("service_treatments_desc"),
      icon: (
        <svg className="w-6 h-6 sm:w-8 sm:h-8 text-cyan-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 9v3m0 0v3m0-3h3m-3 0H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
    },
  ];

  const values = [
    {
      title: t("val_patient_centered"),
      description: t("val_patient_centered_desc"),
      icon: (
        <svg className="w-6 h-6 sm:w-8 sm:h-8 text-cyan-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
        </svg>
      ),
    },
    {
      title: t("val_continuity"),
      description: t("val_continuity_desc"),
      icon: (
        <svg className="w-6 h-6 sm:w-8 sm:h-8 text-cyan-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
        </svg>
      ),
    },
    {
      title: t("val_evidence"),
      description: t("val_evidence_desc"),
      icon: (
        <svg className="w-6 h-6 sm:w-8 sm:h-8 text-cyan-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      ),
    },
    {
      title: t("val_compassionate"),
      description: t("val_compassionate_desc"),
      icon: (
        <svg className="w-6 h-6 sm:w-8 sm:h-8 text-cyan-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
        </svg>
      ),
    },
  ];

  const practiceFeatures = [
    {
      title: t("feat_ohip"),
      description: t("feat_ohip_desc"),
      icon: (
        <svg className="w-5 h-5 sm:w-7 sm:h-7 text-cyan-600 group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      ),
    },
    {
      title: t("feat_comprehensive"),
      description: t("feat_comprehensive_desc"),
      icon: (
        <svg className="w-5 h-5 sm:w-7 sm:h-7 text-cyan-600 group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
        </svg>
      ),
    },
    {
      title: t("feat_welcoming"),
      description: t("feat_welcoming_desc"),
      icon: (
        <svg className="w-5 h-5 sm:w-7 sm:h-7 text-cyan-600 group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
        </svg>
      ),
    },
    {
      title: t("feat_sameday"),
      description: t("feat_sameday_desc"),
      icon: (
        <svg className="w-5 h-5 sm:w-7 sm:h-7 text-cyan-600 group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
    },
  ];

  const credentials = [
    {
      title: "Medical Degree",
      value: "MD - Doctor of Medicine",
    },
    {
      title: "Canadian Certification",
      value: "CCFP - Canadian College of Family Physicians",
    },
    {
      title: "UK Certification",
      value: "MRCGP - Member of Royal College of General Practitioners",
    },
  ];

  // Defer background video download until after initial LCP hero image paint
  useEffect(() => {
    if (typeof window === "undefined") return;
    const conn =
      navigator.connection ||
      navigator.mozConnection ||
      navigator.webkitConnection;
    if (conn?.saveData) return;

    let timerId;
    const enableVideo = () => {
      timerId = setTimeout(() => {
        setShouldLoadVideo(true);
      }, 1500);
    };

    if (document.readyState === "complete") {
      enableVideo();
    } else {
      window.addEventListener("load", enableVideo, { once: true });
    }

    return () => {
      window.removeEventListener("load", enableVideo);
      if (timerId) clearTimeout(timerId);
    };
  }, []);

  // Scroll-triggered reveal observer (Zero CLS, disconnects after reveal)
  useEffect(() => {
    if (typeof window === "undefined" || !("IntersectionObserver" in window)) {
      document
        .querySelectorAll(".reveal-on-scroll")
        .forEach((el) => el.classList.add("reveal-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("reveal-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" },
    );

    const elements = document.querySelectorAll(".reveal-on-scroll");
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  // Auto-rotate services
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentServiceIndex((prev) => (prev + 1) % services.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [services.length]);

  const nextService = () => {
    setCurrentServiceIndex((prev) => (prev + 1) % services.length);
  };

  const prevService = () => {
    setCurrentServiceIndex(
      (prev) => (prev - 1 + services.length) % services.length,
    );
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Announcements */}
      <div className="relative z-20 max-w-6xl mx-auto px-4 sm:px-6 lg:px-12 pt-3 sm:pt-6">
        <Announcements />
        <TeaserBanner />
      </div>

      {/* Hero Section with Brand Cyan Loading State & Background Video */}
      <section className="relative min-h-[260px] sm:min-h-[320px] lg:min-h-[400px] flex items-center py-10 sm:py-14 lg:py-20 overflow-hidden bg-cyan-600">
        {/* Background Video & Prioritized Responsive LCP Image */}
        <div
          className={`absolute inset-0 w-full h-full transition-opacity duration-700 ${
            isVideoVisible ? "opacity-100" : "opacity-0"
          }`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://res.cloudinary.com/dveill0ji/image/upload/f_auto,q_auto,w_1280/v1777532146/Trim3_sc7fb7.jpg"
            srcSet="https://res.cloudinary.com/dveill0ji/image/upload/f_auto,q_auto,w_640/v1777532146/Trim3_sc7fb7.jpg 640w, https://res.cloudinary.com/dveill0ji/image/upload/f_auto,q_auto,w_960/v1777532146/Trim3_sc7fb7.jpg 960w, https://res.cloudinary.com/dveill0ji/image/upload/f_auto,q_auto,w_1280/v1777532146/Trim3_sc7fb7.jpg 1280w, https://res.cloudinary.com/dveill0ji/image/upload/f_auto,q_auto,w_1920/v1777532146/Trim3_sc7fb7.jpg 1920w"
            sizes="100vw"
            width={1600}
            height={900}
            alt="Trim Medical Centre"
            fetchPriority="high"
            decoding="async"
            className="absolute inset-0 w-full h-full object-cover object-[center_30%]"
          />

          {shouldLoadVideo && (
            <video
              ref={videoRef}
              className="absolute top-0 left-0 w-full h-full object-cover object-[center_30%]"
              autoPlay
              loop
              muted
              playsInline
              preload="metadata"
              onLoadedData={() => setIsVideoVisible(true)}
              onPlaying={() => setIsVideoVisible(true)}
            >
              <source
                src="/TrimV.mp4"
                type="video/mp4"
              />
            </video>
          )}
        </div>

        {/* Contrast Overlay - Only visible once background video is playing; before that, pure brand cyan is shown */}
        <div
          className={`absolute inset-0 bg-black/55 transition-opacity duration-700 pointer-events-none ${
            isVideoVisible ? "opacity-100" : "opacity-0"
          }`}
        ></div>

        <div className="relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-12 text-center text-white">
          {/* Badge */}
          <div className="hero-badge inline-flex items-center px-3.5 py-1.5 rounded-full bg-white/15 backdrop-blur-sm border border-white/25 text-white text-xs sm:text-sm font-medium mb-4 sm:mb-6 shadow-xs">
            {/* <span className="w-2 h-2 rounded-full bg-emerald-300 mr-2 animate-pulse"></span> */}
            <svg
              className="w-3.5 h-3.5 sm:w-4 sm:h-4 mr-1.5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
              />
            </svg>
            {t("hero_badge")}
          </div>

          {/* Title */}
          <h1 className="hero-heading text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold leading-tight tracking-tight mb-3 sm:mb-6">
            {t("hero_title")}
            <br />
            <span className="hero-sub text-white/95 text-base sm:text-xl lg:text-2xl font-medium block mt-2">
              {t("hero_subtitle")}
            </span>
          </h1>

          {/* BUTTON ROWS */}
          <div className="hero-cta flex flex-col items-center gap-3 sm:flex-row sm:justify-center sm:gap-4 mb-3 sm:mb-4">
            <Link
              href="/waitlist"
              className="group inline-flex w-auto items-center justify-center gap-2 px-6 sm:px-7 py-3 rounded-xl bg-white text-cyan-900 font-bold text-sm sm:text-base tracking-wide whitespace-nowrap border border-white hover:bg-cyan-50 transition-all duration-200 shadow-md hover:shadow-lg hover:-translate-y-0.5"
            >
              JOIN FAMILY PRACTICE WAITLIST
              <svg
                className="w-4 h-4 flex-shrink-0 group-hover:translate-x-1 transition-transform duration-200"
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
              href="/book-appointment"
              className="group inline-flex w-56 sm:w-auto items-center justify-center px-6 sm:px-8 py-3 rounded-xl bg-white/10 backdrop-blur-xs border border-white/70 text-white font-semibold text-sm sm:text-base hover:bg-white/20 hover:border-white transition-all duration-200 hover:-translate-y-0.5"
            >
              <svg
                className="w-4 h-4 mr-2 group-hover:scale-110 transition-transform duration-200"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 10V3L4 14h7v7l9-11h-7z"
                />
              </svg>
              Book Walk-In Care
            </Link>
          </div>
        </div>
      </section>

      {/* Genuine Clinic Key Highlights Bar */}
      <section className="bg-cyan-50/70 border-b border-cyan-100 py-5 sm:py-6">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
            <div className="bg-white rounded-xl p-3.5 sm:p-4 border border-cyan-100/80 shadow-xs flex items-center gap-3 clinical-card">
              <div className="w-10 h-10 rounded-lg bg-cyan-100 text-cyan-700 flex items-center justify-center flex-shrink-0">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <div className="min-w-0">
                <p className="text-xs sm:text-sm font-bold text-gray-800 truncate">OHIP Covered</p>
                <p className="text-[11px] sm:text-xs text-gray-500 truncate">Insured Primary Care</p>
              </div>
            </div>

            <div className="bg-white rounded-xl p-3.5 sm:p-4 border border-cyan-100/80 shadow-xs flex items-center gap-3 clinical-card">
              <div className="w-10 h-10 rounded-lg bg-cyan-100 text-cyan-700 flex items-center justify-center flex-shrink-0">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div className="min-w-0">
                <p className="text-xs sm:text-sm font-bold text-gray-800 truncate">Mon – Fri: 9–5</p>
                <p className="text-[11px] sm:text-xs text-gray-500 truncate">Weekday Clinic Hours</p>
              </div>
            </div>

            <div className="bg-white rounded-xl p-3.5 sm:p-4 border border-cyan-100/80 shadow-xs flex items-center gap-3 clinical-card">
              <div className="w-10 h-10 rounded-lg bg-cyan-100 text-cyan-700 flex items-center justify-center flex-shrink-0">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129" />
                </svg>
              </div>
              <div className="min-w-0">
                <p className="text-xs sm:text-sm font-bold text-gray-800 truncate">English & Arabic</p>
                <p className="text-[11px] sm:text-xs text-gray-500 truncate">Bilingual Care</p>
              </div>
            </div>

            <div className="bg-white rounded-xl p-3.5 sm:p-4 border border-cyan-100/80 shadow-xs flex items-center gap-3 clinical-card">
              <div className="w-10 h-10 rounded-lg bg-cyan-100 text-cyan-700 flex items-center justify-center flex-shrink-0">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <div className="min-w-0">
                <p className="text-xs sm:text-sm font-bold text-gray-800 truncate">Orleans, ON</p>
                <p className="text-[11px] sm:text-xs text-gray-500 truncate">1282 Trim Rd, Unit B</p>
              </div>
            </div>
          </div>
        </div>
      </section>



      {/* Practice Features Section */}
      <section className="bg-white py-12 sm:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="reveal-on-scroll text-center mb-6 sm:mb-10">
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-cyan-50 text-cyan-800 border border-cyan-100 uppercase tracking-wider mb-2.5">
              Why Choose Us
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-3">
              {t("features_title")}
            </h2>
            <div className="w-12 h-0.5 bg-cyan-500 rounded-full mx-auto mb-4"></div>
            <p className="text-sm sm:text-base text-gray-600 max-w-2xl mx-auto">
              {t("features_subtitle")}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {practiceFeatures.map((feature, index) => (
              <div
                key={index}
                className="reveal-on-scroll group bg-gray-50/80 hover:bg-white rounded-2xl p-6 text-center border border-gray-100 clinical-card"
              >
                <div className="w-12 h-12 sm:w-14 sm:h-14 bg-cyan-50 group-hover:bg-cyan-600 rounded-xl flex items-center justify-center mx-auto mb-4 transition-all duration-300 group-hover:scale-105 shadow-2xs">
                  {feature.icon}
                </div>
                <h3 className="text-base sm:text-lg font-bold text-gray-800 mb-2 group-hover:text-cyan-700 transition-colors">
                  {feature.title}
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="bg-gray-50 py-12 sm:py-16 border-y border-gray-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-12 text-center">
          <div className="reveal-on-scroll">
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-cyan-100 text-cyan-800 uppercase tracking-wider mb-2.5">
              Clinical Care
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-3">
              {t("services_title")}
            </h2>
            <div className="w-12 h-0.5 bg-cyan-500 rounded-full mx-auto mb-4"></div>
            <p className="text-sm sm:text-base text-gray-600 mb-6 max-w-2xl mx-auto">
              {t("services_subtitle")}
            </p>
          </div>

          {/* Interactive Service Quick-Select Pills */}
          <div className="reveal-on-scroll flex flex-wrap justify-center gap-2 mb-6">
            {services.map((service, index) => (
              <button
                key={index}
                onClick={() => setCurrentServiceIndex(index)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 ${
                  index === currentServiceIndex
                    ? "bg-cyan-600 text-white shadow-xs"
                    : "bg-white text-gray-600 border border-gray-200 hover:border-cyan-300 hover:text-cyan-700"
                }`}
              >
                {service.title}
              </button>
            ))}
          </div>

          {/* Sliding Carousel */}
          <div className="reveal-on-scroll relative">
            <div className="overflow-hidden rounded-2xl">
              <div
                className="transition-transform duration-500 ease-in-out flex"
                style={{
                  transform: `translateX(-${currentServiceIndex * 100}%)`,
                }}
              >
                {services.map((service, index) => (
                  <div
                    key={index}
                    className="w-full flex-shrink-0 px-2 sm:px-4"
                  >
                    <div className="bg-white rounded-2xl p-6 sm:p-10 text-center shadow-xs border border-cyan-100/80">
                      <div className="w-14 h-14 sm:w-16 sm:h-16 bg-cyan-50 border border-cyan-100 rounded-2xl flex items-center justify-center mx-auto mb-4 sm:mb-5">
                        {service.icon}
                      </div>
                      <h3 className="text-lg sm:text-xl font-bold text-gray-800 mb-2 sm:mb-3">
                        {service.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-gray-600 max-w-md mx-auto leading-relaxed">
                        {service.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Navigation Buttons */}
            <button
              onClick={prevService}
              aria-label="Previous service"
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-2 sm:-translate-x-4 lg:-translate-x-6 w-8 h-8 sm:w-10 sm:h-10 bg-white border border-gray-200 rounded-full shadow-md hover:bg-gray-50 transition-all flex items-center justify-center"
            >
              <svg
                className="w-4 h-4 sm:w-5 sm:h-5 text-gray-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </button>
            <button
              onClick={nextService}
              aria-label="Next service"
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-2 sm:translate-x-4 lg:translate-x-6 w-8 h-8 sm:w-10 sm:h-10 bg-white border border-gray-200 rounded-full shadow-md hover:bg-gray-50 transition-all flex items-center justify-center"
            >
              <svg
                className="w-4 h-4 sm:w-5 sm:h-5 text-gray-600"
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

            {/* Dots Indicator */}
            <div className="flex justify-center space-x-1 sm:space-x-2 mt-6 sm:mt-8">
              {services.map((service, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentServiceIndex(index)}
                  aria-label={`View ${service.title}`}
                  className={`transition-all duration-200 rounded-full ${index === currentServiceIndex ? "w-6 sm:w-8 h-1 bg-gray-700" : "w-1 h-1 sm:w-1.5 sm:h-1.5 bg-gray-300 hover:bg-gray-400"}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Practice Philosophy Section */}
      <section className="bg-white py-12 sm:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="reveal-on-scroll text-center mb-6 sm:mb-10">
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-cyan-50 text-cyan-800 border border-cyan-100 uppercase tracking-wider mb-2.5">
              Our Standards
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-3">
              {t("philosophy_title")}
            </h2>
            <div className="w-12 h-0.5 bg-cyan-500 rounded-full mx-auto mb-4"></div>
            <p className="text-sm sm:text-base text-gray-600 max-w-2xl mx-auto">
              {t("philosophy_subtitle")}
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {values.map((value, index) => (
              <div
                key={index}
                className="reveal-on-scroll group bg-white rounded-2xl p-6 text-center border border-gray-100 clinical-card"
              >
                <div className="w-14 h-14 bg-cyan-50 border border-cyan-100 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-105 transition-transform duration-300">
                  {value.icon}
                </div>
                <h3 className="text-base sm:text-lg font-bold text-gray-800 mb-2 group-hover:text-cyan-700 transition-colors">
                  {value.title}
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Hours and Quick Contact Section */}
      <section className="bg-gray-50 py-12 sm:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
            {/* Hours of Operation */}
            <div className="text-center lg:text-left">
              <h2 className="text-xl sm:text-2xl font-bold text-gray-700 mb-4 sm:mb-6">
                {t("hours_title")}
              </h2>
              <div className="bg-white rounded-2xl p-5 sm:p-6 shadow-sm border border-gray-100 max-w-md mx-auto lg:mx-0">
                <div className="space-y-2 sm:space-y-3">
                  {[
                    { day: t("day_monday"), hours: t("hours_mon_thu") },
                    { day: t("day_tuesday"), hours: t("hours_mon_thu") },
                    { day: t("day_wednesday"), hours: t("hours_mon_thu") },
                    { day: t("day_thursday"), hours: t("hours_mon_thu") },
                    { day: t("day_friday"), hours: t("hours_fri") },
                    { day: t("day_saturday"), hours: t("hours_sat") },
                    { day: t("day_sunday"), hours: t("hours_closed") },
                  ].map((schedule, index) => (
                    <div
                      key={index}
                      className="flex justify-between items-center py-1.5 sm:py-2 border-b border-gray-100 last:border-0"
                    >
                      <span className="font-medium text-gray-700 text-sm sm:text-base">
                        {schedule.day}
                      </span>
                      <span className="text-gray-600 text-xs sm:text-sm">
                        {schedule.hours}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Quick Contact */}
            <div className="text-center lg:text-left">
              <h2 className="text-xl sm:text-2xl font-bold text-gray-700 mb-4 sm:mb-6">
                {t("quick_contact")}
              </h2>
              <div className="bg-white rounded-2xl p-5 sm:p-6 max-w-md mx-auto lg:mx-0 border border-gray-100">
                <div className="space-y-3 sm:space-y-4">
                  {/* Address */}
                  <div className="flex items-start space-x-3">
                    <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                      <svg
                        className="w-4 h-4 sm:w-5 sm:h-5 text-cyan-600"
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
                    </div>
                    <div>
                      <p className="text-gray-700 font-medium text-sm">
                        {t("address")}
                      </p>
                    </div>
                  </div>

                  {/* Phone */}
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <svg
                        className="w-4 h-4 sm:w-5 sm:h-5 text-cyan-600"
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
                    </div>
                    <div>
                      <a
                        href="tel:3432244070"
                        className="text-gray-700 font-medium hover:text-cyan-600 transition-colors text-sm"
                      >
                        {t("phone")}
                      </a>
                    </div>
                  </div>

                  {/* Email */}
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <svg
                        className="w-4 h-4 sm:w-5 sm:h-5 text-cyan-600"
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
                    </div>
                    <div>
                      <a
                        href="mailto:contact@trimmedicalcentre.ca"
                        className="text-gray-700 font-medium hover:text-cyan-600 transition-colors text-sm break-all"
                      >
                        {t("email")}
                      </a>
                    </div>
                  </div>

                  {/* Fax */}
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <svg
                        className="w-4 h-4 sm:w-5 sm:h-5 text-cyan-600"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                        />
                      </svg>
                    </div>
                    <div>
                      <p className="text-gray-700 font-medium text-sm">
                        {t("fax")}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Location Section */}
      <section className="bg-white py-12 sm:py-16">
        <div className="w-full px-0">
          <div className="text-center mb-6 sm:mb-8">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-700 mb-3">
              {t("our_location")}
            </h2>
            <div className="w-12 h-0.5 bg-gray-300 rounded-full mx-auto"></div>
          </div>

          <div className="w-full">
            <div className="rounded-none overflow-hidden h-[400px] bg-gray-100">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2796.9693144595276!2d-75.48229282372449!3d45.490562671074414!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4cce13bffd30622b%3A0x25df1a6495298a33!2s1282%20Trim%20Rd%2C%20Orl%C3%A9ans%2C%20ON%20K4A%203P7!5e0!3m2!1sen!2sca!4v1776962002053!5m2!1sen!2sca"
                width="100%"
                height="400"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Trim Medical Centre Location"
                className="w-full h-[400px] block"
              ></iframe>
            </div>
            <div className="text-center py-4 sm:py-6 bg-gray-50">
              <p className="text-gray-700 font-medium text-base sm:text-lg mb-2">
                {t("address")}
              </p>
              <a
                href="https://www.google.com/maps/dir/?api=1&destination=1282+Trim+Rd+Orl%C3%A9ans+ON+K4A+3P7"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center text-cyan-600 hover:text-cyan-700 font-semibold text-sm sm:text-base transition-colors border-b border-gray-300 hover:border-cyan-600"
              >
                {t("get_directions")}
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
          </div>
        </div>
      </section>

      {/* Important Patient Notice: Use of AI */}
      <section className="bg-white py-8 sm:py-12 border-t border-gray-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-cyan-45 rounded-2xl p-5 sm:p-8 border border-cyan-100 shadow-xs">
            {/* Header Badge, Title, and Intro */}
            <div className="text-center max-w-3xl mx-auto mb-6 sm:mb-8">
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-cyan-50 text-cyan-800 uppercase tracking-wider mb-2.5">
                Important Patient Notice
              </span>
              <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-800 tracking-tight">
                Use of Artificial Intelligence (AI) During Consultations
              </h2>
              <div className="w-12 h-0.5 bg-cyan-500 rounded-full mx-auto mt-2.5 mb-3"></div>
              <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                We may use AI-assisted documentation during medical consultations to help our physicians prepare clinical notes.
              </p>
            </div>

            {/* 3-Column Balanced Layout (No blank spaces, equal height cards) */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 items-stretch mb-6">
              {/* Column 1: Why Do We Use AI? */}
              <div className="bg-white rounded-xl p-5 sm:p-6 border border-gray-100 shadow-xs flex flex-col justify-between">
                <div>
                  <div className="flex items-center space-x-3 mb-3">
                    <div className="w-9 h-9 rounded-lg bg-cyan-100 text-cyan-700 flex items-center justify-center flex-shrink-0">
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
                          d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                    </div>
                    <h3 className="text-base font-bold text-gray-800 uppercase tracking-wide">
                      Why Do We Use AI?
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed mb-3">
                    This technology helps reduce time spent typing notes so your physician can focus more fully on listening to you, understanding your concerns and providing care.
                  </p>
                </div>
                <div className="bg-cyan-50/70 border border-cyan-100 rounded-lg p-3 text-xs text-cyan-800">
                  <span className="font-semibold block mb-0.5">Focused Care:</span>
                  More face-to-face attention, less computer screen time during your visit.
                </div>
              </div>

              {/* Column 2: Your Choice Matters */}
              <div className="bg-white rounded-xl p-5 sm:p-6 border border-gray-100 shadow-xs flex flex-col justify-between">
                <div>
                  <div className="flex items-center space-x-3 mb-3">
                    <div className="w-9 h-9 rounded-lg bg-cyan-100 text-cyan-700 flex items-center justify-center flex-shrink-0">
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
                          d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                        />
                      </svg>
                    </div>
                    <h3 className="text-base font-bold text-gray-800 uppercase tracking-wide">
                      Your Choice Matters
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed mb-3">
                    Your participation is voluntary, and you have the right to decline the use of AI during your consultation.
                  </p>
                  <div className="bg-cyan-50 border-l-3 border-cyan-500 p-2.5 rounded-r-lg text-xs text-cyan-900 mb-3">
                    <strong>If you do not want AI used:</strong> please tell your physician before the consultation begins.
                  </div>
                </div>
                <p className="text-xs text-gray-500 leading-relaxed">
                  You may also withdraw consent at any time. Your decision will be respected and will not affect your care.
                </p>
              </div>

              {/* Column 3: Your Privacy and Care */}
              <div className="bg-white rounded-xl p-5 sm:p-6 border border-gray-100 shadow-xs flex flex-col justify-between">
                <div>
                  <div className="flex items-center space-x-3 mb-3">
                    <div className="w-9 h-9 rounded-lg bg-cyan-100 text-cyan-700 flex items-center justify-center flex-shrink-0">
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
                          d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                        />
                      </svg>
                    </div>
                    <h3 className="text-base font-bold text-gray-800 uppercase tracking-wide">
                      Your Privacy & Care
                    </h3>
                  </div>
                  <ul className="space-y-2 text-xs text-gray-600">
                    <li className="flex items-start">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-600 mt-1.5 mr-2 flex-shrink-0"></span>
                      <span>AI supports documentation; it does not replace your physician&apos;s professional judgment.</span>
                    </li>
                    <li className="flex items-start">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-600 mt-1.5 mr-2 flex-shrink-0"></span>
                      <span>Your physician reviews and verifies AI-generated notes and remains responsible for your care.</span>
                    </li>
                    <li className="flex items-start">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-600 mt-1.5 mr-2 flex-shrink-0"></span>
                      <span>Your health information is managed in accordance with Ontario&apos;s privacy law (PHIPA).</span>
                    </li>
                    <li className="flex items-start">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-600 mt-1.5 mr-2 flex-shrink-0"></span>
                      <span>You may ask how the AI tool processes, stores or shares information before consenting.</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Compact Bottom Bar: Thank You + Tagline */}
            <div className="border-t border-cyan-100/80 pt-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
              <p className="text-xs sm:text-sm text-gray-600 font-medium">
                Thank you for helping us provide thoughtful, efficient and patient-centred care.
              </p>
              <div className="inline-flex items-center gap-2 text-xs font-bold text-cyan-800 bg-cyan-100/80 px-3.5 py-1.5 rounded-full tracking-wider uppercase flex-shrink-0">
                <span>YOUR CARE</span>
                <span className="text-cyan-400">•</span>
                <span>YOUR CHOICE</span>
                <span className="text-cyan-400">•</span>
                <span>YOUR PRIVACY</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Emergency Info */}
      <section className="bg-gray-50 py-6 sm:py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="bg-white rounded-xl p-4 sm:p-5 text-center border border-gray-100">
            <div className="flex items-center justify-center space-x-2 sm:space-x-3">
              <svg
                className="w-4 h-4 sm:w-5 sm:h-5 text-red-500"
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
              <div>
                <h4 className="font-semibold text-red-600 text-xs sm:text-sm">
                  {t("emergency_title")}
                </h4>
                <p className="text-gray-600 text-xs">{t("emergency_text")}</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
