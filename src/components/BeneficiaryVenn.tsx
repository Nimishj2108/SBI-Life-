import React from 'react';
import { motion } from 'framer-motion';

interface BeneficiaryVennProps {
  /** 0 = fully separated (paradox), 1 = overlapping (consent), 2 = deeply aligned (acknowledged) */
  stage: 0 | 1 | 2;
  compact?: boolean;
}

/**
 * Exact geometric SVG Venn diagram illustrating The Beneficiary Paradox.
 * Left circle: Policyholder Knowledge (light blue).
 * Right circle: Beneficiary Readiness (light pink).
 * Overlapping center: Shared Awareness (Royal Purple #771065).
 */
export const BeneficiaryVenn: React.FC<BeneficiaryVennProps> = ({ stage, compact = false }) => {
  const leftCx = stage === 0 ? 158 : stage === 1 ? 212 : 224;
  const rightCx = stage === 0 ? 402 : stage === 1 ? 348 : 336;
  const r = 104;
  const cy = 128;

  return (
    <div className="w-full bg-[#F5F7FA] border border-[#C6D1DB] rounded-xl p-4">
      <svg
        viewBox="0 0 560 256"
        className={`w-full ${compact ? 'max-h-[190px]' : 'max-h-[245px]'} mx-auto block`}
        role="img"
        aria-label="Venn diagram of policyholder knowledge and beneficiary readiness"
      >
        <defs>
          <clipPath id="leftCircleClip">
            <motion.circle
              initial={false}
              animate={{ cx: leftCx }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              cy={cy}
              r={r}
            />
          </clipPath>
        </defs>

        {/* Left Circle: Policyholder Knowledge */}
        <motion.circle
          initial={false}
          animate={{ cx: leftCx }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          cy={cy}
          r={r}
          fill="#DCEAF7"
          stroke="#014C90"
          strokeWidth="2"
        />

        {/* Right Circle: Beneficiary Readiness */}
        <motion.circle
          initial={false}
          animate={{ cx: rightCx }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          cy={cy}
          r={r}
          fill="#F9E0EC"
          stroke="#B00061"
          strokeWidth="2"
        />

        {/* Exact Intersection Lens in Royal Purple */}
        <motion.circle
          initial={false}
          animate={{ cx: rightCx }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          cy={cy}
          r={r}
          fill="#771065"
          fillOpacity={stage === 0 ? 0 : stage === 1 ? 0.92 : 0.98}
          clipPath="url(#leftCircleClip)"
        />

        {/* Gap Dashed Line (visible only when separated) */}
        {stage === 0 && (
          <g>
            <line x1="264" y1={cy} x2="296" y2={cy} stroke="#B00061" strokeWidth="2" strokeDasharray="4 4" />
            <text x="280" y={cy - 10} textAnchor="middle" fill="#B00061" fontSize="10" fontWeight="700">
              GAP
            </text>
          </g>
        )}

        {/* Left Label */}
        <motion.g
          initial={false}
          animate={{ x: stage === 0 ? 0 : -14 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Minimal Document Icon */}
          <g transform={`translate(${leftCx - 42}, ${cy - 34})`}>
            <rect x="0" y="0" width="16" height="20" rx="2" fill="none" stroke="#014C90" strokeWidth="1.6" />
            <line x1="4" y1="6" x2="12" y2="6" stroke="#014C90" strokeWidth="1.4" />
            <line x1="4" y1="10" x2="12" y2="10" stroke="#014C90" strokeWidth="1.4" />
            <line x1="4" y1="14" x2="9" y2="14" stroke="#014C90" strokeWidth="1.4" />
          </g>
          <text x={leftCx - 34} y={cy + 6} textAnchor="middle" fill="#08275E" fontSize="12" fontWeight="800">
            Policyholder
          </text>
          <text x={leftCx - 34} y={cy + 21} textAnchor="middle" fill="#014C90" fontSize="11" fontWeight="600">
            Knowledge
          </text>
        </motion.g>

        {/* Right Label */}
        <motion.g
          initial={false}
          animate={{ x: stage === 0 ? 0 : 14 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Minimal Family Icon */}
          <g transform={`translate(${rightCx + 22}, ${cy - 34})`}>
            <circle cx="6" cy="5" r="3.5" fill="none" stroke="#B00061" strokeWidth="1.5" />
            <path d="M1 16C1 12 3.5 10 6 10C8.5 10 11 12 11 16" fill="none" stroke="#B00061" strokeWidth="1.5" />
            <circle cx="15" cy="7" r="2.8" fill="none" stroke="#B00061" strokeWidth="1.5" />
            <path d="M11.5 16C11.5 13 13 11.5 15 11.5C17 11.5 18.5 13 18.5 16" fill="none" stroke="#B00061" strokeWidth="1.5" />
          </g>
          <text x={rightCx + 34} y={cy + 6} textAnchor="middle" fill="#08275E" fontSize="12" fontWeight="800">
            Beneficiary
          </text>
          <text x={rightCx + 34} y={cy + 21} textAnchor="middle" fill="#B00061" fontSize="11" fontWeight="600">
            Readiness
          </text>
        </motion.g>

        {/* Center Overlap Label */}
        {stage > 0 && (
          <motion.g
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, delay: 0.35 }}
          >
            <text x="280" y={cy - 4} textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="800">
              Shared
            </text>
            <text x="280" y={cy + 12} textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="800">
              Awareness
            </text>
            {stage === 2 && (
              <text x="280" y={cy + 29} textAnchor="middle" fill="#E9D5FF" fontSize="9.5" fontWeight="700">
                ✓ Confirmed
              </text>
            )}
          </motion.g>
        )}

        {/* Caption */}
        <text x="280" y="246" textAnchor="middle" fill="#475569" fontSize="11.5" fontWeight="600">
          {stage === 0
            ? 'Initially separated: The nominee remains unaware of policy existence and claim steps.'
            : stage === 1
            ? '“The Second Signature bridges the information gap.”'
            : 'Beneficiary awareness confirmed — shared readiness established.'}
        </text>
      </svg>
    </div>
  );
};
