import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { formatINRFromLakhs } from '../utils/format';

interface WaffleChartProps {
  totalRequirementLakhs: number;
  fundedPct: number;
  compact?: boolean;
}

/**
 * Elevated rounded-tile 10 × 10 interactive waffle chart with animated wave sweep.
 */
export const WaffleChart: React.FC<WaffleChartProps> = ({
  totalRequirementLakhs,
  fundedPct,
  compact = false,
}) => {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const clampedPct = Math.max(0, Math.min(100, fundedPct));
  const filledCount = Math.round(clampedPct);
  const perSquareLakhs = totalRequirementLakhs > 0 ? totalRequirementLakhs / 100 : 0;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-[16px] font-bold text-[#08275E]">Coverage Unit Grid (100 Squares)</h3>
          <p className="text-[12.5px] text-[#64748B] tabular-nums">
            Each rounded tile = <strong className="text-[#08275E]">{formatINRFromLakhs(perSquareLakhs)}</strong> of family need
          </p>
        </div>

        <div className="flex items-center gap-4 text-xs font-bold">
          <span className="flex items-center gap-2 text-[#014C90]">
            <span className="inline-block w-3.5 h-3.5 rounded-[5px] bg-[#014C90]" />
            Protected {filledCount}%
          </span>
          <span className="flex items-center gap-2 text-[#B00061]">
            <span className="inline-block w-3.5 h-3.5 rounded-[5px] bg-[#B00061]" />
            Gap {100 - filledCount}%
          </span>
        </div>
      </div>

      <div
        className={`grid grid-cols-10 ${compact ? 'gap-1.5 p-3' : 'gap-2 p-4'} bg-[#F5F8FB] rounded-2xl border border-[#E2E8F0]`}
        role="img"
        aria-label={`Waffle chart showing ${filledCount} percent funded obligations and ${100 - filledCount} percent gap`}
      >
        {Array.from({ length: 100 }, (_, i) => {
          const isFunded = i < filledCount;
          const isHovered = hoveredIdx === i;
          return (
            <motion.button
              key={i}
              type="button"
              initial={false}
              animate={{
                backgroundColor: isFunded ? '#014C90' : '#B00061',
                scale: isHovered ? 1.18 : 1,
                opacity: hoveredIdx !== null && !isHovered ? (i <= hoveredIdx ? 0.92 : 0.45) : 1,
              }}
              transition={{
                backgroundColor: { duration: 0.35, delay: (i % 10) * 0.015 },
                scale: { duration: 0.14 },
              }}
              onMouseEnter={() => setHoveredIdx(i)}
              onMouseLeave={() => setHoveredIdx(null)}
              onFocus={() => setHoveredIdx(i)}
              onBlur={() => setHoveredIdx(null)}
              className={`${compact ? 'h-4' : 'h-6 sm:h-7'} w-full rounded-[6px] cursor-crosshair focus-visible:ring-2 focus-visible:ring-[#08275E]`}
              aria-label={`Tile ${i + 1}: ${isFunded ? 'Protected' : 'Gap'}, ${formatINRFromLakhs(perSquareLakhs)}`}
            />
          );
        })}
      </div>

      <div className="rounded-xl bg-[#F5F8FB] px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-[12.5px] min-h-[42px]">
        {hoveredIdx !== null ? (
          <>
            <span className="font-semibold text-[#08275E]">
              Tile #{hoveredIdx + 1} ·{' '}
              <span className={hoveredIdx < filledCount ? 'text-[#014C90]' : 'text-[#B00061]'}>
                {hoveredIdx < filledCount ? 'Funded Protection' : 'Unfunded Gap'}
              </span>
            </span>
            <span className="font-bold text-[#08275E] tabular-nums">
              {formatINRFromLakhs(perSquareLakhs * (hoveredIdx + 1))} of {formatINRFromLakhs(totalRequirementLakhs)}
            </span>
          </>
        ) : (
          <span className="text-[#64748B]">
            Hover over any square to highlight cumulative coverage up to that point.
          </span>
        )}
      </div>
    </div>
  );
};
