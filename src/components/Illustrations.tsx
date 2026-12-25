import React from 'react';

/**
 * Editorial vector illustrations designed for institutional banking presentations.
 * Crisp at 1920x1080 and 4K, instant render with zero network dependency.
 */

export const IndianFamilyIllustration: React.FC<{ className?: string; showTimeline?: boolean }> = ({
  className = 'w-full h-auto',
  showTimeline = true,
}) => (
  <svg
    viewBox="0 0 640 360"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    role="img"
    aria-label="Illustration of an Indian family with a financial horizon timeline"
  >
    <rect width="640" height="360" rx="12" fill="#F5F7FA" />
    {/* Subtle architectural grid */}
    <path d="M0 280H640" stroke="#C6D1DB" strokeWidth="1" />
    <path d="M0 220H640" stroke="#EEF1F4" strokeWidth="1" />
    <path d="M0 160H640" stroke="#EEF1F4" strokeWidth="1" />
    <path d="M0 100H640" stroke="#EEF1F4" strokeWidth="1" />
    <path d="M120 0V280M240 0V280M360 0V280M480 0V280" stroke="#EEF1F4" strokeWidth="1" />

    {/* Protective geometric arch behind family */}
    <path
      d="M140 280C140 156 221 76 320 76C419 76 500 156 500 280"
      fill="#014C90"
      fillOpacity="0.06"
      stroke="#014C90"
      strokeOpacity="0.22"
      strokeWidth="1.5"
      strokeDasharray="6 5"
    />
    <path
      d="M185 280C185 186 245 120 320 120C395 120 455 186 455 280"
      fill="#00A9E0"
      fillOpacity="0.07"
    />

    {/* Subtle cityscape silhouette (Mumbai / Delhi financial skyline) */}
    <rect x="42" y="212" width="34" height="68" fill="#E3E9F0" />
    <rect x="82" y="186" width="28" height="94" fill="#DCE4EC" />
    <rect x="520" y="198" width="38" height="82" fill="#E3E9F0" />
    <rect x="564" y="176" width="30" height="104" fill="#DCE4EC" />

    {/* Grandmother (left) */}
    <g transform="translate(178, 128)">
      <ellipse cx="26" cy="24" rx="14" ry="15" fill="#C99678" />
      <path d="M12 22C12 12 19 8 26 8C34 8 40 13 40 22C36 16 17 16 12 22Z" fill="#CBD5E1" />
      <circle cx="40" cy="21" r="6" fill="#B0BAC7" />
      <circle cx="26" cy="21" r="1.4" fill="#B00061" />
      <path d="M8 152L14 52C14 44 20 39 26 39C32 39 38 44 38 52L44 152H8Z" fill="#771065" />
      <path d="M14 50L39 98L42 152H26L14 50Z" fill="#B00061" fillOpacity="0.28" />
    </g>

    {/* Father (Ramesh, center-left) */}
    <g transform="translate(242, 92)">
      <ellipse cx="32" cy="26" rx="16" ry="18" fill="#C68E6E" />
      <path d="M16 24C16 11 23 6 32 6C42 6 48 12 48 24C44 16 22 15 16 24Z" fill="#162135" />
      <path d="M12 188L16 62C16 51 23 46 32 46C41 46 48 51 48 62L52 188H12Z" fill="#08275E" />
      <path d="M26 46H38L35 90H29L26 46Z" fill="#FFFFFF" />
      <path d="M31 50H33L35 84L32 90L29 84L31 50Z" fill="#00A9E0" />
      <rect x="20" y="130" width="24" height="58" fill="#051B42" />
    </g>

    {/* Mother (Ananya, center-right) */}
    <g transform="translate(324, 108)">
      <ellipse cx="29" cy="25" rx="15" ry="16" fill="#CF9879" />
      <path d="M14 23C14 11 21 7 29 7C38 7 44 13 44 23C39 16 19 15 14 23Z" fill="#162135" />
      <circle cx="29" cy="22" r="1.4" fill="#B00061" />
      <path d="M8 172L13 55C13 46 20 42 29 42C38 42 45 46 45 55L50 172H8Z" fill="#014C90" />
      <path d="M12 52C24 66 36 80 48 118V172H32L12 52Z" fill="#00A9E0" fillOpacity="0.35" />
    </g>

    {/* Child 1 (Son) */}
    <g transform="translate(292, 174)">
      <ellipse cx="18" cy="18" rx="11" ry="12" fill="#CE9777" />
      <path d="M7 16C7 9 12 6 18 6C24 6 29 10 29 16C25 11 11 11 7 16Z" fill="#162135" />
      <path d="M6 106L8 42C8 35 12 31 18 31C24 31 28 35 28 42L30 106H6Z" fill="#00A9E0" />
      <rect x="8" y="72" width="20" height="34" fill="#08275E" />
    </g>

    {/* Child 2 (Daughter) */}
    <g transform="translate(384, 184)">
      <ellipse cx="17" cy="17" rx="10" ry="11" fill="#D29E7F" />
      <path d="M7 15C7 8 11 5 17 5C23 5 27 8 27 15C24 10 10 10 7 15Z" fill="#162135" />
      <path d="M4 96L10 38C10 32 13 29 17 29C21 29 24 32 24 38L30 96H4Z" fill="#B00061" />
      <path d="M7 72H27L29 96H5L7 72Z" fill="#771065" />
    </g>

    {/* Grandfather (right) */}
    <g transform="translate(420, 118)">
      <ellipse cx="26" cy="24" rx="14" ry="16" fill="#C48B6B" />
      <path d="M13 20C14 11 19 8 26 8C33 8 38 11 39 20C34 15 18 15 13 20Z" fill="#CBD5E1" />
      <rect x="12" y="162" width="28" height="0" fill="none" />
      <path d="M8 162L12 52C12 44 18 40 26 40C34 40 40 44 40 52L44 162H8Z" fill="#DCE4EC" />
      <path d="M22 40H30V96H22V40Z" fill="#014C90" fillOpacity="0.18" />
    </g>

    {/* Ground shadow */}
    <ellipse cx="320" cy="280" rx="166" ry="6" fill="#08275E" fillOpacity="0.08" />

    {showTimeline && (
      <g transform="translate(56, 304)">
        <line x1="0" y1="14" x2="528" y2="14" stroke="#C6D1DB" strokeWidth="2" />
        <line x1="0" y1="14" x2="318" y2="14" stroke="#014C90" strokeWidth="2.5" />
        <line x1="318" y1="14" x2="528" y2="14" stroke="#B00061" strokeWidth="2.5" strokeDasharray="5 4" />
        {[
          { x: 0, label: 'Age 21', sub: 'First Salary', color: '#014C90' },
          { x: 132, label: 'Age 28', sub: 'Marriage', color: '#014C90' },
          { x: 264, label: 'Age 35', sub: 'Home & Kids', color: '#014C90' },
          { x: 396, label: 'Year 15', sub: 'Education', color: '#B00061' },
          { x: 528, label: 'Year 20', sub: 'Retirement', color: '#771065' },
        ].map((pt) => (
          <g key={pt.label} transform={`translate(${pt.x}, 0)`}>
            <circle cx="0" cy="14" r="5" fill="#FFFFFF" stroke={pt.color} strokeWidth="2.5" />
            <text
              x={pt.x === 0 ? 0 : pt.x === 528 ? -42 : -18}
              y="32"
              fill="#08275E"
              fontSize="10.5"
              fontWeight="700"
            >
              {pt.label}
            </text>
            <text
              x={pt.x === 0 ? 0 : pt.x === 528 ? -50 : -26}
              y="44"
              fill="#64748B"
              fontSize="9.5"
              fontWeight="500"
            >
              {pt.sub}
            </text>
          </g>
        ))}
      </g>
    )}
  </svg>
);

export const CustomerPortrait: React.FC<{ variant: 'ramesh21' | 'ramesh35' | 'priya42'; size?: number }> = ({
  variant,
  size = 56,
}) => {
  const palette =
    variant === 'ramesh21'
      ? { bg: '#EBF4FB', shirt: '#00A9E0', jacket: '#014C90', hair: '#162135', skin: '#CC9472' }
      : variant === 'ramesh35'
      ? { bg: '#EEF1F4', shirt: '#FFFFFF', jacket: '#08275E', hair: '#162135', skin: '#C68E6E' }
      : { bg: '#F7EEF3', shirt: '#FFFFFF', jacket: '#771065', hair: '#162135', skin: '#D0997A' };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      className="rounded-lg shrink-0 border border-[#C6D1DB]"
      aria-hidden="true"
    >
      <rect width="64" height="64" fill={palette.bg} />
      <circle cx="32" cy="24" r="10.5" fill={palette.skin} />
      {variant === 'priya42' ? (
        <>
          <path d="M21 24C21 15 26 11 32 11C38 11 43 15 43 24C43 29 41 33 38 35H26C23 33 21 29 21 24Z" fill={palette.hair} />
          <circle cx="32" cy="24" r="9.2" fill={palette.skin} />
          <path d="M22.5 22C24 15 39 14 41.5 22C38 17 26 17 22.5 22Z" fill={palette.hair} />
          <circle cx="32" cy="20.5" r="1" fill="#B00061" />
        </>
      ) : (
        <path d="M21.5 22C21.5 14.5 26 11 32 11C38 11 42.5 14.5 42.5 22C39 16.5 25 16.5 21.5 22Z" fill={palette.hair} />
      )}
      <path d="M12 64C12 48 20 39 32 39C44 39 52 48 52 64H12Z" fill={palette.jacket} />
      <path d="M27 39H37L34 52H30L27 39Z" fill={palette.shirt} />
      {variant === 'ramesh35' && <path d="M31.2 42H32.8L34 51L32 54L30 51L31.2 42Z" fill="#00A9E0" />}
    </svg>
  );
};

export const BeneficiaryGapScene: React.FC<{ bridged?: boolean; className?: string }> = ({
  bridged = false,
  className = 'w-full h-auto',
}) => (
  <svg viewBox="0 0 560 210" fill="none" className={className} role="img" aria-label="Policyholder to nominee information gap illustration">
    <rect width="560" height="210" rx="10" fill="#F5F7FA" />
    {/* Left side: Policyholder */}
    <g transform="translate(52, 42)">
      <rect x="0" y="0" width="136" height="126" rx="10" fill="#FFFFFF" stroke="#014C90" strokeWidth="1.5" />
      <circle cx="68" cy="40" r="16" fill="#014C90" fillOpacity="0.12" />
      <circle cx="68" cy="36" r="7" fill="#014C90" />
      <path d="M54 54C54 47 60 44 68 44C76 44 82 47 82 54" fill="#014C90" />
      <text x="68" y="80" textAnchor="middle" fill="#08275E" fontSize="12" fontWeight="700">Policyholder</text>
      <text x="68" y="96" textAnchor="middle" fill="#475569" fontSize="10">Knows policy, bank</text>
      <text x="68" y="109" textAnchor="middle" fill="#475569" fontSize="10">&amp; insurer details</text>
    </g>

    {/* Connecting Bridge */}
    <g>
      <line
        x1="194"
        y1="105"
        x2="366"
        y2="105"
        stroke={bridged ? '#168453' : '#B00061'}
        strokeWidth="2.5"
        strokeDasharray={bridged ? 'none' : '7 6'}
      />
      <rect
        x="224"
        y="76"
        width="112"
        height="58"
        rx="8"
        fill={bridged ? '#ECFDF5' : '#FDF2F7'}
        stroke={bridged ? '#168453' : '#B00061'}
        strokeWidth="1.2"
      />
      <text
        x="280"
        y="99"
        textAnchor="middle"
        fill={bridged ? '#168453' : '#B00061'}
        fontSize="10.5"
        fontWeight="700"
      >
        {bridged ? 'Shared Access Pass' : 'Information Gap'}
      </text>
      <text x="280" y="114" textAnchor="middle" fill="#475569" fontSize="9.5">
        {bridged ? 'Verified via QR Pass' : 'Zero nominee visibility'}
      </text>
    </g>

    {/* Right side: Nominee & Family */}
    <g transform="translate(372, 42)">
      <rect
        x="0"
        y="0"
        width="136"
        height="126"
        rx="10"
        fill="#FFFFFF"
        stroke={bridged ? '#168453' : '#B00061'}
        strokeWidth="1.5"
      />
      <circle cx="54" cy="40" r="14" fill="#B00061" fillOpacity="0.12" />
      <circle cx="54" cy="36" r="6" fill="#B00061" />
      <path d="M42 52C42 46 47 43 54 43C61 43 66 46 66 52" fill="#B00061" />
      <circle cx="82" cy="42" r="12" fill="#771065" fillOpacity="0.12" />
      <circle cx="82" cy="39" r="5" fill="#771065" />
      <path d="M72 52C72 47 76 45 82 45C88 45 92 47 92 52" fill="#771065" />
      <text x="68" y="80" textAnchor="middle" fill="#08275E" fontSize="12" fontWeight="700">Nominee / Family</text>
      <text x="68" y="96" textAnchor="middle" fill="#475569" fontSize="10">
        {bridged ? 'Can locate insurer' : 'Unaware of policy'}
      </text>
      <text x="68" y="109" textAnchor="middle" fill="#475569" fontSize="10">
        {bridged ? '& claim checklist' : 'or claim steps'}
      </text>
    </g>
  </svg>
);
