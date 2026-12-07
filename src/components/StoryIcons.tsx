import React from 'react';

interface IconProps {
  className?: string;
}

/** Simple hand-drawn Korean palace eaves (cheoma) icon */
export function PalaceEavesIcon({ className = 'w-6 h-6' }: IconProps) {
  return (
    <svg
      viewBox="0 0 36 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Sweeping tiled roof curve */}
      <path
        d="M3 14.5C9.5 13 14.5 9.2 18 4.5C21.5 9.2 26.5 13 33 14.5"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Secondary eaves ridge */}
      <path
        d="M6.5 17.5C11.5 16.4 15.2 14.8 18 12.6C20.8 14.8 24.5 16.4 29.5 17.5"
        stroke="#C23B2B"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Painted timber beam & pillars */}
      <path
        d="M9 17.5V23.5M27 17.5V23.5M7 23.5H29"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      {/* Jade Dancheong lintel */}
      <path
        d="M10.5 19.8H25.5"
        stroke="#1F6B57"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** Simple hand-drawn Korean red pine tree icon */
export function PineTreeIcon({ className = 'w-6 h-6' }: IconProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Curved pine trunk */}
      <path
        d="M16.5 27.5C16.2 22.5 14.2 19.2 15.8 14.8C16.6 12.6 17.8 10.5 17.2 8.2"
        stroke="#8B4A2B"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M15.4 18.2C12.8 17.4 10.5 17.4 8.5 18.4"
        stroke="#8B4A2B"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M16.4 14.5C19.5 13.6 22 13.8 24.2 15"
        stroke="#8B4A2B"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      {/* Layered jade pine needle canopies */}
      <path
        d="M11 9.5C12.5 6.4 19.5 6 22.5 9.2C19.8 10.2 13.5 10.6 11 9.5Z"
        fill="#1F6B57"
        fillOpacity="0.22"
        stroke="#1F6B57"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M5.5 18C7.2 14.8 13.2 14.5 15.5 17.6C12.6 18.7 8.2 18.9 5.5 18Z"
        fill="#1F6B57"
        fillOpacity="0.22"
        stroke="#1F6B57"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M18.2 14.8C20.2 11.8 25.5 11.8 27.5 14.8C24.8 15.8 20.6 15.9 18.2 14.8Z"
        fill="#1F6B57"
        fillOpacity="0.22"
        stroke="#1F6B57"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      {/* Ground line */}
      <path
        d="M11.5 27.5H21.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** Minimal hand-drawn Dancheong floral rosette ornament */
export function DancheongRosetteIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9.5" stroke="#1F6B57" strokeWidth="1.5" />
      <circle cx="12" cy="12" r="5.5" stroke="#C23B2B" strokeWidth="1.4" />
      <circle cx="12" cy="12" r="2.2" fill="#B58328" />
      <path
        d="M12 2.5V6.5M12 17.5V21.5M2.5 12H6.5M17.5 12H21.5"
        stroke="#1F6B57"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** Traditional Korean-inspired Palace Insider completion emblem */
export function PalaceSealBadge({ className = 'w-32 h-32' }: IconProps) {
  return (
    <svg
      viewBox="0 0 160 160"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Palace Insider emblem featuring traditional palace eaves and pine boughs"
    >
      {/* Outer hanji seal ring */}
      <circle cx="80" cy="80" r="74" fill="#FAF6EE" stroke="#C23B2B" strokeWidth="3.5" />
      <circle
        cx="80"
        cy="80"
        r="66"
        fill="#FFFDF9"
        stroke="#1F6B57"
        strokeWidth="1.8"
        strokeDasharray="4 3"
      />
      {/* Subtle sun behind roof */}
      <circle cx="80" cy="64" r="24" fill="#F7EFE0" stroke="#B58328" strokeWidth="1.4" />

      {/* Traditional palace roofline */}
      <path
        d="M34 78C52 74 67 62 80 48C93 62 108 74 126 78"
        stroke="#1F2421"
        strokeWidth="3.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M44 85C58 82 70 74 80 65C90 74 102 82 116 85"
        stroke="#C23B2B"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Jade Dancheong beam */}
      <rect x="52" y="88" width="56" height="8" rx="2" fill="#1F6B57" />
      <circle cx="64" cy="92" r="2.2" fill="#FAF6EE" />
      <circle cx="80" cy="92" r="2.2" fill="#E5BE67" />
      <circle cx="96" cy="92" r="2.2" fill="#FAF6EE" />
      {/* Vermilion pillars */}
      <path
        d="M58 96V111M102 96V111M48 111H112"
        stroke="#C23B2B"
        strokeWidth="3.2"
        strokeLinecap="round"
      />

      {/* Pine tufts flanking the roof */}
      <path
        d="M35 104C39 97 48 97 52 103C46 105 40 106 35 104Z"
        fill="#1F6B57"
        fillOpacity="0.28"
        stroke="#1F6B57"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M108 103C112 97 121 97 125 104C120 106 114 105 108 103Z"
        fill="#1F6B57"
        fillOpacity="0.28"
        stroke="#1F6B57"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />

      {/* Top & bottom seal dots */}
      <circle cx="80" cy="24" r="3" fill="#C23B2B" />
      <circle cx="68" cy="26" r="1.8" fill="#1F6B57" />
      <circle cx="92" cy="26" r="1.8" fill="#1F6B57" />

      <text
        x="80"
        y="132"
        textAnchor="middle"
        fill="#154E3F"
        fontSize="11"
        fontWeight="700"
        letterSpacing="1.6"
        fontFamily="Plus Jakarta Sans, sans-serif"
      >
        PALACE INSIDER
      </text>
    </svg>
  );
}
