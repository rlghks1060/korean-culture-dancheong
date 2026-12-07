import React from 'react';
import type { StoryCardId } from '../data/dancheongContent';

interface IllustrationProps {
  className?: string;
}

/** Start screen hero storybook illustration: Sweeping Dancheong palace eaves framed by Korean red pine */
export function HeroPalaceIllustration({ className = 'w-full h-auto' }: IllustrationProps) {
  return (
    <svg
      viewBox="0 0 560 400"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Storybook illustration of curved Korean palace eaves painted in jade green and vermilion red framed by a pine branch"
    >
      {/* Warm hanji backdrop */}
      <rect width="560" height="400" rx="18" fill="#F3ECE0" />
      <rect
        x="14"
        y="14"
        width="532"
        height="372"
        rx="12"
        fill="#FAF6EE"
        stroke="#DFD5C5"
        strokeWidth="1.5"
      />

      {/* Soft morning sun */}
      <circle cx="428" cy="108" r="46" fill="#C23B2B" fillOpacity="0.14" />
      <circle cx="428" cy="108" r="31" fill="#C23B2B" fillOpacity="0.88" />

      {/* Traditional drifting clouds */}
      <path
        d="M72 96C80 84 98 84 106 94C114 88 128 90 132 100H66C66 98 69 96 72 96Z"
        fill="#FFFDF9"
        stroke="#D4C7B2"
        strokeWidth="1.5"
      />
      <path
        d="M276 74C284 64 300 64 308 73C316 68 330 70 334 79H270C271 76 273 75 276 74Z"
        fill="#FFFDF9"
        stroke="#D4C7B2"
        strokeWidth="1.5"
      />

      {/* Distant misty mountain ridge */}
      <path
        d="M15 292C90 250 154 252 224 282C296 244 378 242 460 278C496 262 524 264 545 274V385H15V292Z"
        fill="#1F6B57"
        fillOpacity="0.09"
      />

      {/* Sweeping Palace Eaves (Upper Tier) */}
      <path
        d="M54 198C136 184 218 148 286 100C352 148 432 184 510 198L482 214C414 202 344 176 286 138C228 176 158 202 84 214L54 198Z"
        fill="#27312D"
      />
      {/* Curved roof tile ribs */}
      <path
        d="M142 184C196 164 244 138 286 108M212 162C242 146 268 128 286 112M426 184C372 164 326 138 286 108M358 162C328 146 304 128 286 112"
        stroke="#FAF6EE"
        strokeOpacity="0.28"
        strokeWidth="1.5"
        strokeLinecap="round"
      />

      {/* Underside of eaves painted in Dancheong jade green */}
      <path
        d="M92 213C164 201 232 178 286 144C340 178 408 201 474 213V234H92V213Z"
        fill="#1F6B57"
      />
      {/* Rafter ends (seokkarae) rhythmically spaced */}
      {[112, 140, 168, 196, 224, 252, 280, 308, 336, 364, 392, 420, 448].map((x) => (
        <g key={x}>
          <circle cx={x} cy="222" r="7.5" fill="#FAF6EE" stroke="#154E3F" strokeWidth="1.4" />
          <circle cx={x} cy="222" r="4.2" fill="#C23B2B" />
          <circle cx={x} cy="222" r="1.6" fill="#E5BE67" />
        </g>
      ))}

      {/* Main Painted Beam (Changbang) */}
      <rect x="108" y="234" width="352" height="24" fill="#154E3F" />
      {/* Decorative end bands (Moro Dancheong) */}
      <rect x="108" y="234" width="64" height="24" fill="#C23B2B" />
      <rect x="396" y="234" width="64" height="24" fill="#C23B2B" />
      <rect x="172" y="234" width="12" height="24" fill="#E5BE67" />
      <rect x="384" y="234" width="12" height="24" fill="#E5BE67" />
      <rect x="184" y="234" width="6" height="24" fill="#FAF6EE" />
      <rect x="378" y="234" width="6" height="24" fill="#FAF6EE" />

      {/* Center Lotus Medallion on Beam */}
      <circle cx="284" cy="246" r="9" fill="#C23B2B" stroke="#FAF6EE" strokeWidth="1.4" />
      <circle cx="284" cy="246" r="4" fill="#E5BE67" />

      {/* Vermilion Red Timber Pillars */}
      <rect x="136" y="258" width="22" height="114" fill="#C23B2B" />
      <rect x="142" y="258" width="5" height="114" fill="#DF5845" fillOpacity="0.45" />
      <rect x="410" y="258" width="22" height="114" fill="#C23B2B" />
      <rect x="416" y="258" width="5" height="114" fill="#DF5845" fillOpacity="0.45" />

      {/* Traditional Lattice Door Panel in Background */}
      <rect x="196" y="264" width="176" height="108" fill="#FAF6EE" stroke="#DFD5C5" strokeWidth="1.5" />
      <g stroke="#B58328" strokeOpacity="0.45" strokeWidth="1.2">
        <line x1="240" y1="264" x2="240" y2="372" />
        <line x1="284" y1="264" x2="284" y2="372" />
        <line x1="328" y1="264" x2="328" y2="372" />
        <line x1="196" y1="296" x2="372" y2="296" />
        <line x1="196" y1="330" x2="372" y2="330" />
      </g>

      {/* Stone Palace Terrace */}
      <rect x="86" y="366" width="396" height="19" rx="3" fill="#DED4C4" />
      <line x1="86" y1="372" x2="482" y2="372" stroke="#C5B9A5" strokeWidth="1.4" />

      {/* Foreground Arching Korean Red Pine Branch (Left) */}
      <path
        d="M15 352C48 312 66 266 56 220C48 184 72 154 114 148"
        stroke="#7D4227"
        strokeWidth="7"
        strokeLinecap="round"
      />
      <path
        d="M54 252C82 246 104 252 124 264"
        stroke="#7D4227"
        strokeWidth="4.5"
        strokeLinecap="round"
      />
      {/* Pine Needle Clusters */}
      <path
        d="M84 144C96 122 136 122 152 144C132 152 102 152 84 144Z"
        fill="#1F6B57"
      />
      <path
        d="M28 190C40 168 78 168 92 188C74 197 44 198 28 190Z"
        fill="#154E3F"
      />
      <path
        d="M96 266C108 248 140 248 154 265C136 274 110 274 96 266Z"
        fill="#1F6B57"
      />

      {/* Foreground Pine Sprig (Bottom Right) */}
      <path
        d="M545 344C516 326 492 316 462 320"
        stroke="#7D4227"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <path
        d="M442 320C454 302 486 302 498 320C480 328 456 328 442 320Z"
        fill="#1F6B57"
      />
    </svg>
  );
}

/** 6 bespoke woodblock-storybook illustrations, one per story card */
export function StoryCardIllustration({
  cardId,
  className = 'w-full h-auto',
}: {
  cardId: StoryCardId;
  className?: string;
}) {
  switch (cardId) {
    case 'hidden-in-plain-sight':
      return (
        <svg
          viewBox="0 0 480 310"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          role="img"
          aria-label="Illustration of Dancheong palace eaves with a close-up revealing natural pine wood grain protected beneath the paint"
        >
          <rect width="480" height="310" rx="14" fill="#F3ECE0" />
          <rect x="12" y="12" width="456" height="286" rx="10" fill="#FAF6EE" stroke="#DFD5C5" strokeWidth="1.2" />

          {/* Sweeping eaves silhouette */}
          <path
            d="M30 132C118 118 192 84 244 46C296 84 368 118 450 132L426 148C358 136 296 112 244 78C192 112 130 136 58 148L30 132Z"
            fill="#27312D"
          />
          {/* Jade eaves underside */}
          <path d="M68 146H416V178H68V146Z" fill="#1F6B57" />
          {/* Rafter medallions */}
          {[96, 134, 172, 210, 248, 286, 324, 362, 396].map((x) => (
            <g key={x}>
              <circle cx={x} cy="162" r="10" fill="#FAF6EE" />
              <circle cx={x} cy="162" r="6" fill="#C23B2B" />
              <circle cx={x} cy="162" r="2.2" fill="#E5BE67" />
            </g>
          ))}
          {/* Vermilion beam below */}
          <rect x="86" y="178" width="312" height="26" fill="#C23B2B" />
          <rect x="164" y="178" width="156" height="26" fill="#154E3F" />
          <rect x="156" y="178" width="8" height="26" fill="#E5BE67" />
          <rect x="320" y="178" width="8" height="26" fill="#E5BE67" />

          {/* Close-up inspection circle revealing raw pine grain inside painted beam */}
          <circle cx="332" cy="212" r="56" fill="#FFFDF9" stroke="#1F2421" strokeWidth="2.5" />
          <clipPath id="pineZoomClip">
            <circle cx="332" cy="212" r="52" />
          </clipPath>
          <g clipPath="url(#pineZoomClip)">
            {/* Left half painted Dancheong */}
            <rect x="278" y="158" width="52" height="108" fill="#1F6B57" />
            <rect x="278" y="198" width="52" height="24" fill="#C23B2B" />
            {/* Right half natural pine timber rings */}
            <rect x="330" y="158" width="58" height="108" fill="#DFBA86" />
            <path
              d="M338 164C348 182 346 210 338 258M352 162C364 186 362 214 352 262M368 166C378 194 376 226 368 260"
              stroke="#A3723A"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <line x1="330" y1="158" x2="330" y2="266" stroke="#FAF6EE" strokeWidth="2.5" />
          </g>
          <text
            x="166"
            y="246"
            textAnchor="middle"
            fill="#525B55"
            fontSize="12"
            fontWeight="600"
            fontFamily="Plus Jakarta Sans, sans-serif"
          >
            Painted shield over red pine
          </text>
          <path
            d="M242 241H268"
            stroke="#1F6B57"
            strokeWidth="1.8"
            strokeDasharray="3 3"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'wood-preserving-science':
      return (
        <svg
          viewBox="0 0 480 310"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          role="img"
          aria-label="Diagram showing Dancheong mineral paint layers shielding Korean pine wood from rain, sunlight, and insects"
        >
          <rect width="480" height="310" rx="14" fill="#F3ECE0" />
          <rect x="12" y="12" width="456" height="286" rx="10" fill="#FAF6EE" stroke="#DFD5C5" strokeWidth="1.2" />

          {/* Weather & Threat Icons along Top */}
          {/* UV Sun */}
          <circle cx="104" cy="76" r="20" fill="#E5BE67" stroke="#B58328" strokeWidth="2" />
          <path
            d="M104 46V52M104 100V106M74 76H80M128 76H134M83 55L87 59M121 93L125 97M125 55L121 59M87 93L83 97"
            stroke="#B58328"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <text x="104" y="122" textAnchor="middle" fill="#525B55" fontSize="11.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
            UV Sunlight
          </text>

          {/* Monsoon Rain */}
          <path
            d="M214 78C214 68 223 61 233 62C238 54 252 54 257 63C266 64 271 71 270 79C269 85 264 89 258 89H224C218 89 214 84 214 78Z"
            fill="#E5F0EC"
            stroke="#1F6B57"
            strokeWidth="2"
          />
          <path
            d="M228 96L224 106M242 96L238 106M256 96L252 106"
            stroke="#1F6B57"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <text x="242" y="122" textAnchor="middle" fill="#525B55" fontSize="11.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
            Monsoon Rain
          </text>

          {/* Wood-Boring Insect */}
          <ellipse cx="378" cy="78" rx="13" ry="9" fill="#525B55" />
          <circle cx="393" cy="78" r="5" fill="#1F2421" />
          <path
            d="M370 69L366 62M378 68L378 60M386 69L390 62M370 87L366 94M378 88L378 96M386 87L390 94"
            stroke="#1F2421"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <text x="378" y="122" textAnchor="middle" fill="#525B55" fontSize="11.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
            Wood Pests
          </text>

          {/* Deflection bounce arrows */}
          <path d="M104 134V152M98 146L104 152L110 146" stroke="#C23B2B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M242 134V152M236 146L242 152L248 146" stroke="#1F6B57" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M378 134V152M372 146L378 152L384 146" stroke="#C23B2B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />

          {/* Protective Layered Shield Bar */}
          {/* Layer 1: Jade Mineral Topcoat */}
          <rect x="52" y="164" width="376" height="22" rx="4" fill="#1F6B57" />
          <text x="240" y="179" textAnchor="middle" fill="#FAF6EE" fontSize="11" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
            1. Mineral Pigment Topcoat (Jade Green &amp; Vermilion)
          </text>

          {/* Layer 2: Primer & Natural Glue Seal */}
          <rect x="52" y="190" width="376" height="20" rx="4" fill="#C23B2B" />
          <text x="240" y="204" textAnchor="middle" fill="#FAF6EE" fontSize="11" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
            2. Ground Earth Primer &amp; Hide-Glue Sealant
          </text>

          {/* Layer 3: Protected Korean Pine Timber Core */}
          <rect x="52" y="214" width="376" height="58" rx="6" fill="#E3C18D" stroke="#B58328" strokeWidth="1.5" />
          <path
            d="M72 228C144 222 224 236 312 226C358 221 390 228 412 226"
            stroke="#B58328"
            strokeOpacity="0.45"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M72 256C150 262 240 248 334 258C370 261 396 254 412 256"
            stroke="#B58328"
            strokeOpacity="0.45"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <text x="240" y="247" textAnchor="middle" fill="#4A3215" fontSize="13" fontWeight="700" fontFamily="Fraunces, serif">
            Protected Korean Red Pine Core — Dry &amp; Intact
          </text>
        </svg>
      );

    case 'natural-mineral-pigments':
      return (
        <svg
          viewBox="0 0 480 310"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          role="img"
          aria-label="Illustration of traditional Korean mineral pigment bowls made from malachite, cinnabar, ochre, clam shell, and pine soot"
        >
          <rect width="480" height="310" rx="14" fill="#F3ECE0" />
          <rect x="12" y="12" width="456" height="286" rx="10" fill="#FAF6EE" stroke="#DFD5C5" strokeWidth="1.2" />

          {/* Wooden workbench surface */}
          <rect x="28" y="216" width="424" height="60" rx="6" fill="#EADFCB" />
          <line x1="28" y1="216" x2="452" y2="216" stroke="#D2C4AB" strokeWidth="1.5" />

          {/* Mortar & Pestle on left */}
          <path
            d="M66 176H132L122 216H76L66 176Z"
            fill="#7D7A72"
            stroke="#3C3B37"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M108 176L134 134"
            stroke="#5D5B55"
            strokeWidth="9"
            strokeLinecap="round"
          />
          {/* Raw mineral chunks near mortar */}
          <polygon points="52,208 62,196 74,206 68,216 54,216" fill="#1F6B57" />
          <polygon points="136,210 146,198 156,208 150,216 138,216" fill="#C23B2B" />

          {/* Five Pigment Bowls */}
          {[
            { cx: 196, color: '#1F6B57', label: 'Celadonite', sub: 'Jade Green' },
            { cx: 256, color: '#C23B2B', label: 'Cinnabar', sub: 'Vermilion' },
            { cx: 316, color: '#D49A2A', label: 'Ochre', sub: 'Earth Gold' },
            { cx: 376, color: '#F7F4EE', label: 'Clam Shell', sub: 'Pure White' },
            { cx: 428, color: '#242926', label: 'Pine Soot', sub: 'Ink Black' },
          ].map((bowl, idx) => (
            <g key={bowl.label} transform={idx % 2 === 0 ? 'translate(0, -44)' : 'translate(0, 6)'}>
              {/* Pigment mound */}
              <path
                d={`M${bowl.cx - 22} 178 Q${bowl.cx} 152 ${bowl.cx + 22} 178 Z`}
                fill={bowl.color}
                stroke={bowl.color === '#F7F4EE' ? '#CFC5B4' : 'none'}
                strokeWidth="1.2"
              />
              {/* Ceramic bowl */}
              <path
                d={`M${bowl.cx - 26} 178 H${bowl.cx + 26} C${bowl.cx + 24} 196 ${bowl.cx + 14} 202 ${bowl.cx} 202 C${bowl.cx - 14} 202 ${bowl.cx - 24} 196 ${bowl.cx - 26} 178 Z`}
                fill="#FFFDF9"
                stroke="#8F826E"
                strokeWidth="1.6"
              />
              <text
                x={bowl.cx}
                y={idx % 2 === 0 ? 148 : 220}
                textAnchor="middle"
                fill="#1F2421"
                fontSize="10.5"
                fontWeight="700"
                fontFamily="Plus Jakarta Sans, sans-serif"
              >
                {bowl.label}
              </text>
            </g>
          ))}

          {/* Caption inside workbench */}
          <text
            x="240"
            y="252"
            textAnchor="middle"
            fill="#525B55"
            fontSize="12"
            fontWeight="600"
            fontFamily="Plus Jakarta Sans, sans-serif"
          >
            Crushed minerals + natural glue = insect-resistant coat
          </text>

          {/* Pine branch accent top left */}
          <path d="M32 56C66 56 96 64 126 78" stroke="#7D4227" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M98 70C106 54 134 52 146 66C130 74 110 75 98 70Z" fill="#1F6B57" />
        </svg>
      );

    case 'five-color-symbolism':
      return (
        <svg
          viewBox="0 0 480 310"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          role="img"
          aria-label="Obangsaek five-color symbolism diagram showing East Blue-Green, South Red, Center Yellow, West White, and North Black"
        >
          <rect width="480" height="310" rx="14" fill="#F3ECE0" />
          <rect x="12" y="12" width="456" height="286" rx="10" fill="#FAF6EE" stroke="#DFD5C5" strokeWidth="1.2" />

          {/* Connecting cardinal compass rings */}
          <circle cx="240" cy="155" r="88" stroke="#D5C9B6" strokeWidth="1.5" strokeDasharray="4 4" />
          <line x1="240" y1="67" x2="240" y2="243" stroke="#D5C9B6" strokeWidth="1.4" />
          <line x1="152" y1="155" x2="328" y2="155" stroke="#D5C9B6" strokeWidth="1.4" />

          {/* Center: Yellow / Earth */}
          <circle cx="240" cy="155" r="30" fill="#D49A2A" stroke="#FAF6EE" strokeWidth="3" />
          <text x="240" y="152" textAnchor="middle" fill="#1F2421" fontSize="11" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
            Center
          </text>
          <text x="240" y="166" textAnchor="middle" fill="#1F2421" fontSize="10" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
            Earth
          </text>

          {/* Top: South / Fire / Vermilion (traditional Korean maps place South at top or intuitive compass — use North top for exchange students!) */}
          {/* North: Black / Water */}
          <circle cx="240" cy="67" r="24" fill="#232926" stroke="#FAF6EE" strokeWidth="3" />
          <text x="240" y="65" textAnchor="middle" fill="#FAF6EE" fontSize="10.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
            North
          </text>
          <text x="240" y="77" textAnchor="middle" fill="#D5DDD8" fontSize="9.5" fontFamily="Plus Jakarta Sans, sans-serif">
            Water
          </text>

          {/* South: Vermilion Red / Fire */}
          <circle cx="240" cy="243" r="24" fill="#C23B2B" stroke="#FAF6EE" strokeWidth="3" />
          <text x="240" y="241" textAnchor="middle" fill="#FAF6EE" fontSize="10.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
            South
          </text>
          <text x="240" y="253" textAnchor="middle" fill="#FAEBE8" fontSize="9.5" fontFamily="Plus Jakarta Sans, sans-serif">
            Fire
          </text>

          {/* East (Right): Jade Blue-Green / Wood */}
          <circle cx="328" cy="155" r="25" fill="#1F6B57" stroke="#FAF6EE" strokeWidth="3" />
          <text x="328" y="153" textAnchor="middle" fill="#FAF6EE" fontSize="10.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
            East
          </text>
          <text x="328" y="165" textAnchor="middle" fill="#E5F0EC" fontSize="9.5" fontFamily="Plus Jakarta Sans, sans-serif">
            Wood
          </text>

          {/* West (Left): White / Metal */}
          <circle cx="152" cy="155" r="25" fill="#FFFDF9" stroke="#9B9284" strokeWidth="2.5" />
          <text x="152" y="153" textAnchor="middle" fill="#1F2421" fontSize="10.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
            West
          </text>
          <text x="152" y="165" textAnchor="middle" fill="#525B55" fontSize="9.5" fontFamily="Plus Jakarta Sans, sans-serif">
            Metal
          </text>

          {/* Side annotations */}
          <text x="72" y="152" textAnchor="middle" fill="#525B55" fontSize="11" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
            Autumn
          </text>
          <text x="408" y="152" textAnchor="middle" fill="#154E3F" fontSize="11" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
            Spring
          </text>
          <text x="318" y="246" textAnchor="start" fill="#9E2B1E" fontSize="11" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
            Summer
          </text>
          <text x="318" y="70" textAnchor="start" fill="#525B55" fontSize="11" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
            Winter
          </text>
        </svg>
      );

    case 'architectural-history':
      return (
        <svg
          viewBox="0 0 480 310"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          role="img"
          aria-label="Architectural comparison between a richly painted royal Joseon palace pavilion and an unpainted village wooden home"
        >
          <rect width="480" height="310" rx="14" fill="#F3ECE0" />
          <rect x="12" y="12" width="456" height="286" rx="10" fill="#FAF6EE" stroke="#DFD5C5" strokeWidth="1.2" />

          {/* Center divider */}
          <line x1="252" y1="36" x2="252" y2="274" stroke="#DFD5C5" strokeWidth="1.4" strokeDasharray="4 4" />

          {/* Left: Grand Royal Palace Hall */}
          {/* Upper tier roof */}
          <path
            d="M52 114C86 104 114 86 136 62C158 86 186 104 220 114L206 124H66L52 114Z"
            fill="#27312D"
          />
          <rect x="78" y="124" width="116" height="12" fill="#1F6B57" />
          {/* Lower tier roof */}
          <path
            d="M36 164C76 154 110 144 136 134C162 144 196 154 236 164L222 174H50L36 164Z"
            fill="#27312D"
          />
          {/* Rich Dancheong beams */}
          <rect x="64" y="174" width="144" height="14" fill="#1F6B57" />
          <rect x="64" y="174" width="28" height="14" fill="#C23B2B" />
          <rect x="180" y="174" width="28" height="14" fill="#C23B2B" />
          <circle cx="136" cy="181" r="4" fill="#E5BE67" />
          {/* Vermilion pillars */}
          <rect x="74" y="188" width="10" height="50" fill="#C23B2B" />
          <rect x="114" y="188" width="10" height="50" fill="#C23B2B" />
          <rect x="148" y="188" width="10" height="50" fill="#C23B2B" />
          <rect x="188" y="188" width="10" height="50" fill="#C23B2B" />
          {/* Stone podium */}
          <rect x="52" y="238" width="168" height="14" rx="2" fill="#D9CFC0" />
          <text x="136" y="274" textAnchor="middle" fill="#154E3F" fontSize="12" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
            Royal Hall · Full Dancheong
          </text>

          {/* Right: Modest Unpainted Family Hanok */}
          <path
            d="M286 176C316 166 340 150 362 134C384 150 408 166 438 176L424 184H300L286 176Z"
            fill="#5F635F"
          />
          {/* Natural unpainted timber beams & walls */}
          <rect x="308" y="184" width="108" height="10" fill="#C59B6D" />
          <rect x="312" y="194" width="100" height="44" fill="#F2E9D8" stroke="#B68B5B" strokeWidth="1.5" />
          <rect x="312" y="194" width="8" height="44" fill="#A67C52" />
          <rect x="404" y="194" width="8" height="44" fill="#A67C52" />
          <rect x="348" y="206" width="28" height="32" fill="#FAF6EE" stroke="#A67C52" strokeWidth="1.4" />
          <rect x="298" y="238" width="128" height="12" rx="2" fill="#D9CFC0" />

          {/* Small pine tree next to cottage */}
          <path d="M432 248V212" stroke="#7D4227" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M416 214C422 198 442 198 448 214C438 219 426 219 416 214Z" fill="#1F6B57" />

          <text x="362" y="274" textAnchor="middle" fill="#525B55" fontSize="12" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
            Everyday Home · Natural Wood
          </text>
        </svg>
      );

    case 'living-craftsmanship':
      return (
        <svg
          viewBox="0 0 480 310"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          role="img"
          aria-label="Illustration of a master artisan brush painting traditional lotus motifs onto a jade-green palace beam"
        >
          <rect width="480" height="310" rx="14" fill="#F3ECE0" />
          <rect x="12" y="12" width="456" height="286" rx="10" fill="#FAF6EE" stroke="#DFD5C5" strokeWidth="1.2" />

          {/* Timber beam being painted horizontally */}
          <rect x="40" y="114" width="400" height="84" rx="6" fill="#1F6B57" />
          <rect x="40" y="114" width="400" height="10" fill="#154E3F" />
          <rect x="40" y="188" width="400" height="10" fill="#154E3F" />

          {/* Left side: Completed vibrant lotus motif */}
          <g transform="translate(132, 156)">
            <circle r="28" fill="#154E3F" stroke="#FAF6EE" strokeWidth="1.5" />
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
              <ellipse
                key={deg}
                cx="0"
                cy="-14"
                rx="6"
                ry="11"
                fill="#C23B2B"
                stroke="#FAF6EE"
                strokeWidth="1.2"
                transform={`rotate(${deg})`}
              />
            ))}
            <circle r="8" fill="#E5BE67" stroke="#FAF6EE" strokeWidth="1.2" />
          </g>

          {/* Vertical decorative bands */}
          <rect x="206" y="124" width="12" height="64" fill="#FAF6EE" />
          <rect x="218" y="124" width="14" height="64" fill="#C23B2B" />
          <rect x="232" y="124" width="8" height="64" fill="#E5BE67" />

          {/* Right side: Chalk stencil dotted outline (tacho) being painted */}
          <g transform="translate(324, 156)">
            <circle r="28" stroke="#FAF6EE" strokeOpacity="0.65" strokeWidth="1.5" strokeDasharray="3 4" />
            {[0, 60, 120, 180, 240, 300].map((deg) => (
              <ellipse
                key={deg}
                cx="0"
                cy="-14"
                rx="6"
                ry="11"
                stroke="#FAF6EE"
                strokeOpacity="0.8"
                strokeWidth="1.3"
                strokeDasharray="2.5 3"
                transform={`rotate(${deg})`}
              />
            ))}
            {/* One freshly painted vermilion petal */}
            <ellipse cx="0" cy="-14" rx="6" ry="11" fill="#C23B2B" stroke="#FAF6EE" strokeWidth="1.2" />
            <circle r="7" fill="#E5BE67" />
          </g>

          {/* Master Artisan's Bamboo Brush sweeping diagonally onto the freshly painted petal */}
          <g transform="translate(324, 140) rotate(-32)">
            {/* Brush tip with vermilion pigment */}
            <path d="M0 0C4 -10 14 -14 22 -12C20 -4 12 4 0 0Z" fill="#C23B2B" />
            {/* Ferrule */}
            <rect x="20" y="-13" width="12" height="12" rx="1.5" fill="#27312D" />
            {/* Bamboo handle */}
            <rect x="32" y="-11.5" width="110" height="9" rx="4" fill="#C89E5E" stroke="#8C6429" strokeWidth="1.4" />
            <line x1="68" y1="-11.5" x2="68" y2="-2.5" stroke="#8C6429" strokeWidth="1.6" />
            <line x1="106" y1="-11.5" x2="106" y2="-2.5" stroke="#8C6429" strokeWidth="1.6" />
          </g>

          {/* Bottom labels */}
          <text x="132" y="232" textAnchor="middle" fill="#154E3F" fontSize="11.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
            Finished mineral lotus
          </text>
          <text x="324" y="232" textAnchor="middle" fill="#525B55" fontSize="11.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
            Chalk stencil &amp; hand brushwork
          </text>
        </svg>
      );
  }
}
