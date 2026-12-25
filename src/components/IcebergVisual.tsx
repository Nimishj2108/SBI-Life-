import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { formatINRFromLakhs } from '../utils/format';

interface IcebergVisualProps {
  eligibleAssetsLakhs: number;
  existingCoverLakhs: number;
  liabilitiesLakhs: number;
  pvIncomeLakhs: number;
  futureGoalsLakhs: number;
  emergencyReserveLakhs: number;
  protectionGapLakhs: number;
  compact?: boolean;
}

/**
 * High-clarity Iceberg metaphor showing the visible protection above the waterline
 * vs the massive hidden family obligations below the waterline.
 */
export const IcebergVisual: React.FC<IcebergVisualProps> = ({
  eligibleAssetsLakhs,
  existingCoverLakhs,
  liabilitiesLakhs,
  pvIncomeLakhs,
  futureGoalsLakhs,
  emergencyReserveLakhs,
  protectionGapLakhs,
  compact = false,
}) => {
  const [hoverZone, setHoverZone] = useState<'visible' | 'liabilities' | 'income' | 'goals' | 'gap' | null>(null);

  const visibleTotal = eligibleAssetsLakhs + existingCoverLakhs;
  const totalReq = liabilitiesLakhs + pvIncomeLakhs + futureGoalsLakhs + emergencyReserveLakhs;
  const fundedRatio = totalReq > 0 ? Math.min(100, Math.round((visibleTotal / totalReq) * 100)) : 100;

  return (
    <div className="fintech-card p-6 space-y-4 overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-lg font-bold text-[#08275E]">The Protection Iceberg</h3>
          <p className="text-[13px] text-[#64748B]">
            What feels visible above water vs. total obligations hidden below
          </p>
        </div>
        <div className="flex items-center gap-3 text-xs font-semibold">
          <span className="flex items-center gap-1.5 text-[#014C90]">
            <span className="w-2.5 h-2.5 rounded-full bg-[#00A9E0]" />
            Visible ({fundedRatio}%)
          </span>
          <span className="flex items-center gap-1.5 text-[#B00061]">
            <span className="w-2.5 h-2.5 rounded-full bg-[#B00061]" />
            Gap ({100 - fundedRatio}%)
          </span>
        </div>
      </div>

      <div className="relative rounded-2xl overflow-hidden border border-[#E2E8F0]">
        <svg
          viewBox="0 0 640 330"
          className={`w-full ${compact ? 'h-[235px]' : 'h-[300px] sm:h-[320px]'} block`}
          role="img"
          aria-label="Iceberg diagram comparing visible protection above water and hidden obligations below water"
        >
          <defs>
            <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="100%" stopColor="#EEF6FC" />
            </linearGradient>
            <linearGradient id="waterGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#014C90" stopOpacity="0.14" />
              <stop offset="55%" stopColor="#08275E" stopOpacity="0.90" />
              <stop offset="100%" stopColor="#08275E" stopOpacity="0.98" />
            </linearGradient>
          </defs>

          {/* Sky region */}
          <rect x="0" y="0" width="640" height="118" fill="url(#skyGrad)" />

          {/* Underwater region */}
          <rect x="0" y="118" width="640" height="212" fill="url(#waterGrad)" />

          {/* Iceberg TIP (Above water — Visible protection) */}
          <motion.polygon
            initial={false}
            animate={{ scale: hoverZone === 'visible' ? 1.03 : 1 }}
            style={{ transformOrigin: '260px 118px' }}
            points="178,118 228,44 268,26 306,56 340,118"
            fill="#FFFFFF"
            stroke="#00A9E0"
            strokeWidth="2.5"
            className="cursor-pointer"
            onMouseEnter={() => setHoverZone('visible')}
            onMouseLeave={() => setHoverZone(null)}
          />
          <polygon points="268,26 306,56 340,118 272,118" fill="#DCEEFB" />

          {/* Submerged MASS (Below water — Hidden obligations) */}
          <polygon
            points="176,118 118,176 144,254 252,306 374,278 418,196 342,118"
            fill="#B00061"
            fillOpacity={protectionGapLakhs === 0 ? 0.28 : 0.85}
            stroke={protectionGapLakhs === 0 ? '#168453' : '#FFFFFF'}
            strokeOpacity="0.35"
            strokeWidth="1.5"
            className="cursor-pointer transition-all duration-500"
            onMouseEnter={() => setHoverZone('gap')}
            onMouseLeave={() => setHoverZone(null)}
          />
          {/* Subtle crystalline facets on submerged iceberg */}
          <polygon
            points="176,118 258,118 252,306 144,254"
            fill="#771065"
            fillOpacity={protectionGapLakhs === 0 ? 0.2 : 0.55}
            className="pointer-events-none"
          />
          <polygon
            points="258,118 342,118 374,278 252,306"
            fill="#014C90"
            fillOpacity={protectionGapLakhs === 0 ? 0.55 : 0.16}
            className="pointer-events-none"
          />

          {/* Shimmering Waterline */}
          <path
            className="animate-wave"
            d="M-30 118 Q 20 110, 70 118 T 170 118 T 270 118 T 370 118 T 470 118 T 570 118 T 670 118"
            stroke="#00A9E0"
            strokeWidth="3"
            fill="none"
          />

          {/* Right Callout — Above Waterline */}
          <g transform="translate(362, 34)">
            <line x1="-28" y1="34" x2="0" y2="34" stroke="#014C90" strokeWidth="1.8" strokeDasharray="4 3" />
            <rect
              x="0"
              y="0"
              width="256"
              height="68"
              rx="12"
              fill="#FFFFFF"
              stroke={hoverZone === 'visible' ? '#014C90' : '#DCE4EC'}
              strokeWidth="1.5"
            />
            <text x="16" y="23" fill="#014C90" fontSize="11" fontWeight="700">ABOVE WATER · WHAT YOU SEE</text>
            <text x="16" y="45" fill="#08275E" fontSize="20" fontWeight="800">
              {formatINRFromLakhs(visibleTotal)}
            </text>
            <text x="16" y="60" fill="#64748B" fontSize="10.5">
              Cover {formatINRFromLakhs(existingCoverLakhs)} + Assets {formatINRFromLakhs(eligibleAssetsLakhs)}
            </text>
          </g>

          {/* Left Callout inside submerged area — Breakdown labels */}
          <g transform="translate(22, 144)" className="cursor-pointer" onMouseEnter={() => setHoverZone('liabilities')} onMouseLeave={() => setHoverZone(null)}>
            <text x="0" y="0" fill="#E2E8F0" fontSize="10.5" fontWeight="700">Liabilities</text>
            <text x="0" y="18" fill="#FFFFFF" fontSize="15" fontWeight="800">{formatINRFromLakhs(liabilitiesLakhs)}</text>
          </g>

          <g transform="translate(22, 204)" className="cursor-pointer" onMouseEnter={() => setHoverZone('income')} onMouseLeave={() => setHoverZone(null)}>
            <text x="0" y="0" fill="#E2E8F0" fontSize="10.5" fontWeight="700">Income PV</text>
            <text x="0" y="18" fill="#FFFFFF" fontSize="15" fontWeight="800">{formatINRFromLakhs(pvIncomeLakhs)}</text>
          </g>

          <g transform="translate(22, 264)" className="cursor-pointer" onMouseEnter={() => setHoverZone('goals')} onMouseLeave={() => setHoverZone(null)}>
            <text x="0" y="0" fill="#E2E8F0" fontSize="10.5" fontWeight="700">Goals + Reserve</text>
            <text x="0" y="18" fill="#FFFFFF" fontSize="15" fontWeight="800">{formatINRFromLakhs(futureGoalsLakhs + emergencyReserveLakhs)}</text>
          </g>

          {/* Right Callout — Below Waterline */}
          <g transform="translate(422, 168)">
            <line x1="-22" y1="54" x2="0" y2="54" stroke="#FFFFFF" strokeWidth="1.5" strokeDasharray="4 3" />
            <rect
              x="0"
              y="0"
              width="196"
              height="108"
              rx="14"
              fill={protectionGapLakhs === 0 ? '#168453' : '#FFFFFF'}
              fillOpacity={protectionGapLakhs === 0 ? 0.95 : 0.12}
              stroke="#FFFFFF"
              strokeOpacity="0.28"
            />
            <text x="16" y="26" fill="#E2E8F0" fontSize="10.5" fontWeight="700">BELOW WATER · REAL NEED</text>
            <text x="16" y="54" fill="#FFFFFF" fontSize="22" fontWeight="800">
              {formatINRFromLakhs(totalReq)}
            </text>
            <line x1="16" y1="68" x2="180" y2="68" stroke="#FFFFFF" strokeOpacity="0.2" />
            <text x="16" y="86" fill={protectionGapLakhs === 0 ? '#FFFFFF' : '#FBCFE8'} fontSize="11" fontWeight="700">
              {protectionGapLakhs === 0 ? 'Gap Fully Covered ✓' : `Hidden Gap: ${formatINRFromLakhs(protectionGapLakhs)}`}
            </text>
          </g>

          {/* Center Tip text */}
          <text x="260" y="102" textAnchor="middle" fill="#08275E" fontSize="12" fontWeight="800">
            {fundedRatio}%
          </text>
          <text x="260" y="218" textAnchor="middle" fill="#FFFFFF" fontSize="26" fontWeight="800">
            {protectionGapLakhs === 0 ? '100%' : `${100 - fundedRatio}%`}
          </text>
          <text x="260" y="236" textAnchor="middle" fill="#FBCFE8" fontSize="11" fontWeight="700">
            {protectionGapLakhs === 0 ? 'PROTECTED' : 'UNFUNDED MASS'}
          </text>
        </svg>
      </div>

      <p className="text-[12.5px] text-[#475569] min-h-[20px]">
        {hoverZone === 'visible' && `Above water: ${formatINRFromLakhs(existingCoverLakhs)} existing insurance plus ${formatINRFromLakhs(eligibleAssetsLakhs)} eligible liquid assets.`}
        {hoverZone === 'liabilities' && `Outstanding debts (${formatINRFromLakhs(liabilitiesLakhs)}) become immediately due if income stops.`}
        {hoverZone === 'income' && `Inflation-adjusted present value of household income replacement (${formatINRFromLakhs(pvIncomeLakhs)}).`}
        {hoverZone === 'goals' && `Future family goals (${formatINRFromLakhs(futureGoalsLakhs)}) plus emergency reserve (${formatINRFromLakhs(emergencyReserveLakhs)}).`}
        {hoverZone === 'gap' && `Submerged protection shortfall: ${formatINRFromLakhs(protectionGapLakhs)} hidden beneath surface assumptions.`}
        {!hoverZone && 'Hover over the iceberg layers above or below the waterline to inspect what sits beneath typical insurance assumptions.'}
      </p>
    </div>
  );
};
