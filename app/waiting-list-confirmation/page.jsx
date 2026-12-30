import Link from "next/link";

export default function WaitingListConfirmation() {
  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-2xl shadow-xs border border-slate-200/80 p-8 text-center">
          {/* Icon Header */}
          <div className="w-14 h-14 bg-cyan-50 border border-cyan-100 rounded-2xl flex items-center justify-center mx-auto mb-5">
            <svg
              className="w-7 h-7 text-cyan-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2.2}
                d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>

          {/* Content */}
          <h1 className="text-xl sm:text-2xl font-bold text-[#12304A] mb-2">
            Waitlist Registration Received
          </h1>
          <div className="space-y-3 mb-6 text-sm text-slate-600 leading-relaxed">
            <p>Thank you for joining the Trim Medical Centre waiting list.</p>
            <p>
              Our team will contact you directly to schedule an introductory
              meet-and-greet appointment as capacity becomes available.
            </p>
          </div>

          {/* Home Button */}
          <Link
            href="/"
            className="w-full bg-cyan-600 text-white py-3 px-4 rounded-xl text-sm font-semibold hover:bg-cyan-700 focus:outline-none focus:ring-2 focus:ring-cyan-600/20 transition-colors block text-center shadow-2xs"
          >
            Back to Home
          </Link>

          {/* Footer */}
          <div className="mt-6 pt-4 border-t border-slate-100">
            <p className="text-xs text-slate-400 font-medium">
              Trim Medical Centre • 1282 Trim Road, Unit B, Orléans
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
