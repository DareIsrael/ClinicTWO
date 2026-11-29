"use client";

export default function DoctorAvatar({
  variant = "bayaa",
  className = "w-36 h-36 sm:w-44 sm:h-44",
}) {
  if (variant === "upcoming") {
    return (
      <div
        className={`relative rounded-2xl bg-cyan-50/80 border border-cyan-100 flex items-center justify-center overflow-hidden ${className}`}
      >
        <svg
          viewBox="0 0 200 220"
          className="w-full h-full"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label="Upcoming Family Physician Illustration"
        >
          <circle cx="100" cy="110" r="82" fill="#ffffff" fillOpacity="0.8" />
          {/* Shoulders & White Coat */}
          <path
            d="M36 220C36 176 62 156 100 156C138 156 164 176 164 220H36Z"
            fill="#ffffff"
            stroke="#0891b2"
            strokeWidth="2.5"
          />
          <path d="M84 156L100 196L116 156" fill="#0891b2" fillOpacity="0.18" />
          {/* Head silhouette */}
          <circle
            cx="100"
            cy="96"
            r="34"
            fill="#cffafe"
            stroke="#0891b2"
            strokeWidth="2.5"
          />
          {/* Stethoscope */}
          <path
            d="M72 162C72 184 85 196 100 196C115 196 128 184 128 162"
            stroke="#12304A"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <circle cx="128" cy="186" r="6" fill="#0891b2" />
          {/* Plus badge */}
          <circle cx="145" cy="60" r="15" fill="#0891b2" />
          <path
            d="M145 53V67M138 60H152"
            stroke="#ffffff"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
        </svg>
      </div>
    );
  }

  return (
    <div
      className={`relative rounded-2xl bg-cyan-50/80 border border-cyan-100 flex items-end justify-center overflow-hidden ${className}`}
    >
      <svg
        viewBox="0 0 240 260"
        className="w-full h-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Illustrated portrait of Dr. Ahmad Bayaa"
      >
        {/* Soft circular halo behind physician */}
        <circle cx="120" cy="126" r="92" fill="#ffffff" fillOpacity="0.85" />
        <circle
          cx="120"
          cy="126"
          r="92"
          stroke="#0891b2"
          strokeOpacity="0.15"
          strokeWidth="2"
        />

        {/* Subtle medical cross watermark in upper right */}
        <g opacity="0.2">
          <rect x="178" y="36" width="8" height="24" rx="3" fill="#0891b2" />
          <rect x="170" y="44" width="24" height="8" rx="3" fill="#0891b2" />
        </g>

        {/* Neck */}
        <rect x="103" y="138" width="34" height="34" rx="12" fill="#e5b58f" />
        {/* Neck shadow */}
        <path
          d="M103 145C108 153 132 153 137 145V156H103V145Z"
          fill="#d19d75"
        />

        {/* Dress Shirt & Tie */}
        <path d="M92 162L120 212L148 162H92Z" fill="#ecfeff" />
        {/* Shirt collar */}
        <path
          d="M102 158L120 177L110 187L95 166L102 158Z"
          fill="#ffffff"
          stroke="#cbd5e1"
          strokeWidth="1.5"
        />
        <path
          d="M138 158L120 177L130 187L145 166L138 158Z"
          fill="#ffffff"
          stroke="#cbd5e1"
          strokeWidth="1.5"
        />
        {/* Cyan/Navy Tie */}
        <path d="M115 174H125L128 228L120 238L112 228L115 174Z" fill="#0891b2" />
        <path d="M116 172H124L122 181H118L116 172Z" fill="#12304A" />

        {/* Physician White Lab Coat */}
        <path
          d="M34 260C36 202 64 168 96 162L114 236H126L144 162C176 168 204 202 206 260H34Z"
          fill="#ffffff"
          stroke="#cbd5e1"
          strokeWidth="2.2"
        />
        {/* Coat Lapels */}
        <path
          d="M96 162L82 196L97 204L90 260H115L96 162Z"
          fill="#f8fafc"
          stroke="#cbd5e1"
          strokeWidth="1.5"
        />
        <path
          d="M144 162L158 196L143 204L150 260H125L144 162Z"
          fill="#f8fafc"
          stroke="#cbd5e1"
          strokeWidth="1.5"
        />

        {/* Coat Breast Pocket & Pen/Badge */}
        <rect
          x="148"
          y="214"
          width="28"
          height="26"
          rx="4"
          fill="#f8fafc"
          stroke="#cbd5e1"
          strokeWidth="1.8"
        />
        <rect x="154" y="206" width="4" height="10" rx="2" fill="#0891b2" />
        <rect x="161" y="208" width="4" height="8" rx="2" fill="#12304A" />

        {/* Stethoscope */}
        <path
          d="M85 164C76 192 80 218 96 228"
          stroke="#12304A"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <path
          d="M155 164C164 192 160 218 144 228"
          stroke="#12304A"
          strokeWidth="5"
          strokeLinecap="round"
        />
        {/* Stethoscope Y-tubing left side */}
        <path
          d="M84 196C74 206 72 222 82 232C92 242 104 234 102 222"
          stroke="#0891b2"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        {/* Stethoscope chestpiece */}
        <circle
          cx="144"
          cy="228"
          r="10"
          fill="#12304A"
          stroke="#ffffff"
          strokeWidth="2"
        />
        <circle cx="144" cy="228" r="5" fill="#0891b2" />

        {/* Ears */}
        <circle cx="77" cy="102" r="10" fill="#e5b58f" />
        <circle cx="78" cy="102" r="5" fill="#d19d75" />
        <circle cx="163" cy="102" r="10" fill="#e5b58f" />
        <circle cx="162" cy="102" r="5" fill="#d19d75" />

        {/* Head / Face */}
        <rect x="80" y="54" width="80" height="94" rx="38" fill="#ecc09c" />

        {/* Hair */}
        <path
          d="M78 88C76 58 92 42 120 42C148 42 164 58 162 88C160 72 152 62 138 59C126 56 106 57 94 62C84 66 80 76 78 88Z"
          fill="#1e293b"
        />
        <path
          d="M78 84C77 72 80 60 88 53C96 45 110 41 124 42C142 43 156 52 160 66C152 57 137 54 120 55C102 56 85 64 78 84Z"
          fill="#12304A"
        />

        {/* Eyebrows */}
        <path
          d="M94 86C99 83 107 83 111 86"
          stroke="#1e293b"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <path
          d="M129 86C133 83 141 83 146 86"
          stroke="#1e293b"
          strokeWidth="3.2"
          strokeLinecap="round"
        />

        {/* Eyes */}
        <circle cx="103" cy="96" r="4.5" fill="#12304A" />
        <circle cx="104.5" cy="94.5" r="1.4" fill="#ffffff" />
        <circle cx="137" cy="96" r="4.5" fill="#12304A" />
        <circle cx="138.5" cy="94.5" r="1.4" fill="#ffffff" />

        {/* Nose */}
        <path
          d="M120 96V111C120 113 117 115 115 114"
          stroke="#c9936b"
          strokeWidth="2.6"
          strokeLinecap="round"
        />

        {/* Neatly trimmed short beard & mustache */}
        <path
          d="M82 110C83 131 97 148 120 148C143 148 157 131 158 110C155 123 146 135 135 138C126 140 114 140 105 138C94 135 85 123 82 110Z"
          fill="#1e293b"
          fillOpacity="0.88"
        />
        <path
          d="M104 121C110 117 130 117 136 121"
          stroke="#1e293b"
          strokeWidth="3.5"
          strokeLinecap="round"
        />

        {/* Warm Welcoming Smile */}
        <path d="M108 123C112 130 128 130 132 123Z" fill="#ffffff" />
        <path
          d="M107 123C112 130 128 130 133 123"
          stroke="#b87b56"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}
