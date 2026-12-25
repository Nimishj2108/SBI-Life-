import React from 'react';

interface BrandMarkProps {
  compact?: boolean;
  dark?: boolean;
}

export const BrandMark: React.FC<BrandMarkProps> = ({ compact = false, dark = false }) => {
  return (
    <div className="flex items-center gap-2.5 whitespace-nowrap shrink-0 select-none">
      <div
        className={`flex items-center justify-center rounded-xl shrink-0 ${
          compact ? 'w-9 h-9' : 'w-10 h-10'
        } ${dark ? 'bg-white' : 'bg-[#014C90]'}`}
      >
        <svg
          width={compact ? 22 : 24}
          height={compact ? 22 : 24}
          viewBox="0 0 28 28"
          fill="none"
          aria-hidden="true"
        >
          {/* Modern compass needle inside protective ring */}
          <circle
            cx="14"
            cy="14"
            r="10.5"
            stroke={dark ? '#08275E' : '#FFFFFF'}
            strokeOpacity="0.9"
            strokeWidth="2.2"
          />
          <path
            d="M18.2 9.8L15.6 15.6L9.8 18.2L12.4 12.4L18.2 9.8Z"
            fill={dark ? '#B00061' : '#00A9E0'}
          />
          <circle cx="14" cy="14" r="1.8" fill={dark ? '#08275E' : '#FFFFFF'} />
        </svg>
      </div>
      <div className="flex flex-col leading-tight">
        <span
          className={`text-[16px] font-extrabold tracking-tight ${
            dark ? 'text-white' : 'text-[#08275E]'
          }`}
        >
          Protection Compass
        </span>
        <span
          className={`text-[11px] font-semibold tracking-tight ${
            dark ? 'text-white/75' : 'text-[#64748B]'
          }`}
        >
          SBI Life · Concept Prototype
        </span>
      </div>
    </div>
  );
};
