"use client";

// Vibrant Real Christmas Red, Real Green & Bright Gold corner decorations
function TopCornerGarland({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 180 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Lush Real Green Pine Swag */}
      <path
        d="M0 10 C42 16, 86 24, 138 10 M10 0 C16 42, 24 86, 10 138 M14 14 C48 36, 74 58, 92 86"
        stroke="#007A2F"
        strokeWidth="10"
        strokeLinecap="round"
      />
      <path
        d="M12 12 C46 22, 84 26, 132 14 M12 12 C22 46, 26 84, 14 132"
        stroke="#00C846"
        strokeWidth="5"
        strokeLinecap="round"
      />
      {/* Vibrant Real Red Ribbon Bow */}
      <path
        d="M28 28 C12 14, 14 4, 30 14 C46 4, 54 16, 36 30 Z"
        fill="#E60023"
        stroke="#FFD700"
        strokeWidth="1.4"
      />
      <path
        d="M32 30 C16 46, 6 44, 16 28 C6 12, 18 6, 32 24 Z"
        fill="#FF1A2B"
        stroke="#FFD700"
        strokeWidth="1.4"
      />
      {/* Hanging Bright Red Christmas Bauble 1 */}
      <line x1="92" y1="18" x2="92" y2="54" stroke="#FFD700" strokeWidth="1.8" />
      <rect x="87" y="52" width="10" height="5" rx="1.5" fill="#FFD700" />
      <circle cx="92" cy="70" r="14.5" fill="#E60023" stroke="#FFD700" strokeWidth="1.6" />
      <circle cx="87" cy="65" r="4" fill="#FF8594" opacity="0.85" />
      {/* Hanging Bright Green & Gold Bauble 2 */}
      <line x1="48" y1="36" x2="48" y2="86" stroke="#FFD700" strokeWidth="1.8" />
      <rect x="44" y="84" width="8" height="4" rx="1" fill="#E60023" />
      <circle cx="48" cy="99" r="11.5" fill="#00B843" stroke="#FFD700" strokeWidth="1.5" />
      <circle cx="44" cy="95" r="3" fill="#86EFAC" opacity="0.85" />
      {/* Bright Holly Red Berries */}
      <circle cx="24" cy="24" r="5.5" fill="#FF1A2B" />
      <circle cx="34" cy="20" r="4.5" fill="#E60023" />
      <circle cx="20" cy="34" r="4.5" fill="#FF3347" />
      {/* Radiant Gold Stars */}
      <path
        d="M148 24 L150.5 31 L157.5 33.5 L150.5 36 L148 43 L145.5 36 L138.5 33.5 L145.5 31 Z"
        fill="#FFD700"
      />
      <path
        d="M30 144 L32 149 L37 151 L32 153 L30 158 L28 153 L23 151 L28 149 Z"
        fill="#FFD700"
      />
    </svg>
  );
}

export function ScreenCornerDecorations() {
  return (
    <div className="pointer-events-none fixed inset-0 z-10 overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#E60023] via-[#00B843] to-[#E60023] sm:h-1.5" />
      <TopCornerGarland className="absolute left-0 top-0 h-16 w-16 opacity-85 sm:h-44 sm:w-44 sm:opacity-100" />
      <TopCornerGarland className="absolute right-0 top-0 h-16 w-16 -scale-x-100 opacity-85 sm:h-44 sm:w-44 sm:opacity-100" />
      {/* Hide bottom corner sprigs on small phone screens to keep footer & controls completely uncluttered */}
      <TopCornerGarland className="absolute bottom-0 left-0 hidden h-32 w-32 -scale-y-100 opacity-85 sm:block" />
      <TopCornerGarland className="absolute bottom-0 right-0 hidden h-32 w-32 -scale-x-100 -scale-y-100 opacity-85 sm:block" />
    </div>
  );
}

export function CardCornerAccents() {
  return (
    <>
      <span className="pointer-events-none absolute left-3 top-3 h-5 w-5 rounded-tl-xl border-l-2 border-t-2 border-[#E60023]" />
      <span className="pointer-events-none absolute right-3 top-3 h-5 w-5 rounded-tr-xl border-r-2 border-t-2 border-[#E60023]" />
      <span className="pointer-events-none absolute bottom-3 left-3 h-5 w-5 rounded-bl-xl border-b-2 border-l-2 border-[#00B843]" />
      <span className="pointer-events-none absolute bottom-3 right-3 h-5 w-5 rounded-br-xl border-b-2 border-r-2 border-[#00B843]" />
    </>
  );
}
