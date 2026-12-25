import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  RotateCcw,
  ShieldCheck,
  AlertTriangle,
  Info,
  ChevronRight,
} from 'lucide-react';
import { CUSTOMER_SCENARIOS, type ScenarioKey } from '../data/demoData';
import { useAppStore } from '../store/useAppStore';
import { computeDynamicPVLakhs, formatINRFromLakhs, formatINRRupees } from '../utils/format';
import { CustomerPortrait } from './Illustrations';
import { WaffleChart } from './WaffleChart';
import { IcebergVisual } from './IcebergVisual';
import { soundEngine } from '../utils/audio';

type RowBreakdownKey =
  | 'totalAssets'
  | 'eligibleAssets'
  | 'liabilities'
  | 'pvIncome'
  | 'futureGoals'
  | 'emergencyReserve'
  | 'existingCover'
  | null;

export const LifeBalanceSheet: React.FC = () => {
  const {
    language,
    selectedScenario,
    selectScenario,
    bsInputs,
    updateBsInputs,
    resetBsInputs,
    coverSimulationActive,
    setCoverSimulationActive,
  } = useAppStore();

  const [hoveredRow, setHoveredRow] = useState<RowBreakdownKey>(null);

  const scenario = CUSTOMER_SCENARIOS[selectedScenario];

  const metrics = useMemo(() => {
    const pvIncomeLakhs = bsInputs.modified
      ? computeDynamicPVLakhs(
          bsInputs.monthlyExpenses,
          bsInputs.replacementYears,
          bsInputs.discountRatePct,
          bsInputs.inflationRatePct
        )
      : scenario.pvIncomeReplacementLakhs;

    const liabilities = scenario.liabilitiesLakhs;
    const futureGoals = bsInputs.futureGoalsLakhs;
    const emergencyReserve = scenario.emergencyReserveLakhs;
    const totalRequirementLakhs = liabilities + pvIncomeLakhs + futureGoals + emergencyReserve;
    const eligibleAssets = bsInputs.eligibleAssetsLakhs;
    const requiredLifeCoverLakhs = Math.max(0, totalRequirementLakhs - eligibleAssets);

    const baseExistingCoverLakhs = bsInputs.existingCoverLakhs;
    const effectiveCoverLakhs = coverSimulationActive
      ? Math.max(baseExistingCoverLakhs, requiredLifeCoverLakhs)
      : baseExistingCoverLakhs;

    const totalAvailableLakhs = eligibleAssets + effectiveCoverLakhs;
    const protectionGapLakhs = Math.max(0, requiredLifeCoverLakhs - effectiveCoverLakhs);
    const baseGapLakhs = Math.max(0, requiredLifeCoverLakhs - baseExistingCoverLakhs);

    const adequacyPct =
      totalRequirementLakhs > 0
        ? Math.min(100, Math.round((totalAvailableLakhs / totalRequirementLakhs) * 100))
        : 100;
    const gapPct = Math.max(0, 100 - adequacyPct);

    return {
      pvIncomeLakhs,
      liabilities,
      futureGoals,
      emergencyReserve,
      totalRequirementLakhs,
      eligibleAssets,
      requiredLifeCoverLakhs,
      baseExistingCoverLakhs,
      effectiveCoverLakhs,
      totalAvailableLakhs,
      protectionGapLakhs,
      baseGapLakhs,
      adequacyPct,
      gapPct,
    };
  }, [bsInputs, scenario, coverSimulationActive]);

  // Illustrative sub-divisions revealed cleanly on row hover!
  const getBreakdown = (key: RowBreakdownKey): { title: string; parts: { label: string; value: number }[]; note: string } | null => {
    if (!key) return null;
    if (key === 'totalAssets') {
      return {
        title: 'Total Financial Assets Breakdown',
        parts: [
          { label: 'Eligible liquid / investable assets', value: metrics.eligibleAssets },
          { label: 'Illiquid / earmarked holdings', value: Math.max(0, scenario.totalAssetsLakhs - metrics.eligibleAssets) },
        ],
        note: 'Only liquid, earmarkable assets count toward immediate family protection.',
      };
    }
    if (key === 'eligibleAssets') {
      return {
        title: 'Eligible Assets Division',
        parts: [
          { label: 'Equity / Mutual funds (50%)', value: Math.round(metrics.eligibleAssets * 0.5) },
          { label: 'Fixed deposits & debt (30%)', value: Math.round(metrics.eligibleAssets * 0.3) },
          { label: 'EPF / PPF / Cash (20%)', value: Math.round(metrics.eligibleAssets * 0.2) },
        ],
        note: 'Subtracted once to prevent double-counting against required cover.',
      };
    }
    if (key === 'liabilities') {
      return {
        title: 'Outstanding Liabilities Division',
        parts: [
          { label: 'Housing loan principal', value: Math.round(metrics.liabilities * 0.85) },
          { label: 'Auto / personal loans', value: Math.round(metrics.liabilities * 0.15) },
        ],
        note: 'Clearing debt prevents lenders from claiming the family home or assets.',
      };
    }
    if (key === 'pvIncome') {
      return {
        title: 'PV of Income Replacement',
        parts: [
          { label: 'Annual household need (Yr 1)', value: Math.round((bsInputs.monthlyExpenses * 12) / 10000) / 10 },
          { label: 'Essential living (65% share)', value: Math.round(metrics.pvIncomeLakhs * 0.65) },
          { label: 'Utilities, health & support (35%)', value: Math.round(metrics.pvIncomeLakhs * 0.35) },
        ],
        note: `Discounted over ${bsInputs.replacementYears} years at ${bsInputs.discountRatePct}% discount, ${bsInputs.inflationRatePct}% inflation.`,
      };
    }
    if (key === 'futureGoals') {
      return {
        title: 'Future Family Goals Division',
        parts: [
          { label: 'Children’s higher education (67%)', value: Math.round(metrics.futureGoals * 0.67) },
          { label: 'Major family milestones (33%)', value: Math.round(metrics.futureGoals * 0.33) },
        ],
        note: 'Dedicated future outlays separated from routine monthly expenses.',
      };
    }
    if (key === 'emergencyReserve') {
      return {
        title: 'Emergency Liquidity Buffer',
        parts: [
          { label: 'Medical contingency cushion (60%)', value: Math.round(metrics.emergencyReserve * 0.6) },
          { label: 'Immediate 6-month transition fund (40%)', value: Math.round(metrics.emergencyReserve * 0.4) },
        ],
        note: 'Prevents distressed selling of long-term investments during crisis.',
      };
    }
    if (key === 'existingCover') {
      return {
        title: 'Life Insurance Cover',
        parts: [
          { label: 'Base existing term policy', value: metrics.baseExistingCoverLakhs },
          { label: 'Simulated additional cover', value: Math.max(0, metrics.effectiveCoverLakhs - metrics.baseExistingCoverLakhs) },
        ],
        note: 'Hypothetical simulation only — no real policy has been purchased.',
      };
    }
    return null;
  };

  const activeBreakdown = getBreakdown(hoveredRow);

  const statementRows: {
    key: RowBreakdownKey;
    label: string;
    value: number;
    section: string;
    accent?: string;
    subtext?: string;
  }[] = [
    { key: 'totalAssets', label: 'Total financial assets', value: scenario.totalAssetsLakhs, section: 'Assets', subtext: 'Memo reference' },
    { key: 'eligibleAssets', label: 'Eligible financial assets', value: metrics.eligibleAssets, section: 'Assets', accent: '#014C90', subtext: 'Liquid & earmarkable' },
    { key: 'liabilities', label: 'Outstanding liabilities', value: metrics.liabilities, section: 'Obligations' },
    { key: 'pvIncome', label: 'PV of income replacement', value: metrics.pvIncomeLakhs, section: 'Obligations', subtext: bsInputs.modified ? 'Dynamic formula' : 'Illustrative baseline' },
    { key: 'futureGoals', label: 'Future family goals', value: metrics.futureGoals, section: 'Obligations' },
    { key: 'emergencyReserve', label: 'Emergency reserve', value: metrics.emergencyReserve, section: 'Obligations' },
    { key: 'existingCover', label: coverSimulationActive ? 'Simulated total life cover' : 'Existing life insurance cover', value: metrics.effectiveCoverLakhs, section: 'Protection', accent: '#014C90' },
  ];

  const coverQuickOptions = [50, 100, 150, 200, 250];

  return (
    <div className="space-y-6">
      {/* Bold Header + Scenario Switcher */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl sm:text-[36px] font-bold text-[#08275E] tracking-tight leading-tight">
            {language === 'hi' ? 'लाइफ़ बैलेंस शीट' : 'Life Balance Sheet'}
          </h1>
          <p className="text-[15px] text-[#64748B] mt-1">
            {language === 'hi'
              ? 'यदि कल आय रुक जाए, तो आपके परिवार की वास्तविक आर्थिक स्थिति।'
              : 'Hover any row to expand its detailed breakdown — adjust assumptions live.'}
          </p>
        </div>

        {/* Sleek Segmented Profile Switcher */}
        <div className="flex items-center p-1.5 rounded-2xl bg-white shadow-xs border border-[#E6EDF3] gap-1">
          {(Object.keys(CUSTOMER_SCENARIOS) as ScenarioKey[]).map((key) => {
            const s = CUSTOMER_SCENARIOS[key];
            const active = selectedScenario === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => {
                  soundEngine.buttonConfirm();
                  selectScenario(key);
                }}
                className={`px-4 py-2 rounded-xl text-[13px] font-bold transition-all cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-[#014C90] text-white shadow-xs'
                    : 'text-[#475569] hover:bg-[#F5F8FB] hover:text-[#08275E]'
                }`}
              >
                {s.shortLabel}
              </button>
            );
          })}
        </div>
      </div>

      {/* Animated Scenario Profile Hero Strip */}
      <motion.div
        key={scenario.id}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        className="fintech-card p-5 flex flex-wrap items-center justify-between gap-4"
      >
        <div className="flex items-center gap-4">
          <CustomerPortrait variant={scenario.id} size={62} />
          <div>
            <h2 className="text-[20px] font-bold text-[#08275E]">
              {language === 'hi' ? scenario.nameHi : scenario.name}, Age {scenario.age}
            </h2>
            <p className="text-[13.5px] text-[#64748B]">
              {scenario.occupation} · {scenario.dependantsNote} · Income{' '}
              <strong className="text-[#08275E] tabular-nums">{formatINRRupees(scenario.monthlyIncome)}/mo</strong>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-6">
          <div>
            <p className="text-[11.5px] font-semibold text-[#64748B] uppercase tracking-wider">Required</p>
            <p className="text-[22px] font-extrabold text-[#08275E] tabular-nums">
              {formatINRFromLakhs(metrics.totalRequirementLakhs)}
            </p>
          </div>
          <div className="h-9 w-[1px] bg-[#E2E8F0]" />
          <div>
            <p className="text-[11.5px] font-semibold text-[#64748B] uppercase tracking-wider">Protection Gap</p>
            <p
              className="text-[22px] font-extrabold tabular-nums"
              style={{ color: metrics.protectionGapLakhs === 0 ? '#168453' : '#B00061' }}
            >
              {formatINRFromLakhs(metrics.protectionGapLakhs)}
            </p>
          </div>
        </div>
      </motion.div>

      {/* Main Layout: Left Balance Sheet + Iceberg + Waffle | Right Sleek Controls Panel */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
        {/* Main Canvas (8 cols) */}
        <div className="xl:col-span-8 space-y-5">
          {/* Interactive Hover-Expandable Balance Sheet Card */}
          <div className="fintech-card p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[#EEF2F6]">
              <div>
                <h3 className="text-[18px] font-bold text-[#08275E]">Financial Position Statement</h3>
                <p className="text-[12.5px] text-[#64748B]">
                  Move your cursor over any line item below to see its inner division
                </p>
              </div>
              <span
                className={`text-[13px] font-extrabold tabular-nums ${
                  metrics.protectionGapLakhs === 0 ? 'text-[#168453]' : 'text-[#B00061]'
                }`}
              >
                {metrics.adequacyPct}% Funded · {metrics.gapPct}% Gap
              </span>
            </div>

            <div className="space-y-1.5">
              {statementRows.map((row) => {
                const isHovered = hoveredRow === row.key;
                return (
                  <div
                    key={row.key}
                    onMouseEnter={() => setHoveredRow(row.key)}
                    onMouseLeave={() => setHoveredRow(null)}
                    className={`rounded-2xl transition-all duration-200 cursor-pointer border ${
                      isHovered
                        ? 'bg-[#F0F6FC] border-[#014C90]/35 px-5 py-3.5 shadow-xs'
                        : 'bg-[#F8FAFC] border-transparent px-4 py-3 hover:bg-[#F0F6FC]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <ChevronRight
                          className={`w-4 h-4 shrink-0 transition-transform ${
                            isHovered ? 'rotate-90 text-[#014C90]' : 'text-[#94A3B8]'
                          }`}
                        />
                        <div className="min-w-0">
                          <p className="text-[14.5px] font-semibold text-[#08275E] truncate">
                            {row.label}
                          </p>
                          <p className="text-[11.5px] text-[#64748B]">
                            {row.section}
                            {row.subtext ? ` · ${row.subtext}` : ''}
                          </p>
                        </div>
                      </div>
                      <span
                        className={`text-[17px] font-extrabold tabular-nums shrink-0 transition-transform ${
                          isHovered ? 'scale-105' : ''
                        }`}
                        style={{ color: row.accent ?? '#08275E' }}
                      >
                        {formatINRFromLakhs(row.value)}
                      </span>
                    </div>

                    {/* Smooth Expanded Division on Hover */}
                    <AnimatePresence>
                      {isHovered && activeBreakdown && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.2 }}
                          className="overflow-hidden"
                        >
                          <div className="pt-3 mt-3 border-t border-[#D6E4F0] space-y-2">
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                              {activeBreakdown.parts.map((p) => (
                                <div key={p.label} className="bg-white rounded-xl p-3 border border-[#E2E8F0]">
                                  <p className="text-[11px] font-medium text-[#64748B]">{p.label}</p>
                                  <p className="text-[15px] font-bold text-[#014C90] tabular-nums mt-0.5">
                                    {formatINRFromLakhs(p.value)}
                                  </p>
                                </div>
                              ))}
                            </div>
                            <p className="text-[11.5px] text-[#475569]">{activeBreakdown.note}</p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}

              {/* Highlighted Final Gap Row */}
              <div
                className="mt-3 rounded-2xl px-5 py-4 flex items-center justify-between gap-4 transition-colors"
                style={{
                  backgroundColor: metrics.protectionGapLakhs === 0 ? '#ECFDF5' : '#FDF2F7',
                }}
              >
                <div>
                  <p
                    className="text-[12px] font-bold uppercase tracking-wider"
                    style={{ color: metrics.protectionGapLakhs === 0 ? '#168453' : '#B00061' }}
                  >
                    {metrics.protectionGapLakhs === 0 ? 'Hypothetical Coverage Achieved' : 'Estimated Protection Gap'}
                  </p>
                  <p className="text-[13px] text-[#475569]">
                    Total Need {formatINRFromLakhs(metrics.totalRequirementLakhs)} − Available Protection {formatINRFromLakhs(metrics.totalAvailableLakhs)}
                  </p>
                </div>
                <span
                  className="text-[28px] sm:text-[32px] font-extrabold tabular-nums"
                  style={{ color: metrics.protectionGapLakhs === 0 ? '#168453' : '#B00061' }}
                >
                  {formatINRFromLakhs(metrics.protectionGapLakhs)}
                </span>
              </div>
            </div>
          </div>

          {/* THE PROTECTION ICEBERG (User Request!) */}
          <IcebergVisual
            eligibleAssetsLakhs={metrics.eligibleAssets}
            existingCoverLakhs={metrics.effectiveCoverLakhs}
            liabilitiesLakhs={metrics.liabilities}
            pvIncomeLakhs={metrics.pvIncomeLakhs}
            futureGoalsLakhs={metrics.futureGoals}
            emergencyReserveLakhs={metrics.emergencyReserve}
            protectionGapLakhs={metrics.protectionGapLakhs}
          />

          {/* Upgraded Rounded-Tile 10x10 Waffle Chart */}
          <div className="fintech-card p-6">
            <WaffleChart
              totalRequirementLakhs={metrics.totalRequirementLakhs}
              fundedPct={metrics.adequacyPct}
            />
          </div>

          {/* Clean Proper Formulas Card (Times New Roman) */}
          <div className="fintech-card p-6 space-y-5">
            <div>
              <h3 className="text-[18px] font-bold text-[#08275E]">The Math Behind Your Number</h3>
              <p className="text-[13px] text-[#64748B]">
                Standard actuarial balance-sheet approach — zero double-counting of assets.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-math text-[#08275E]">
              <div className="rounded-2xl bg-[#F5F8FB] p-5 space-y-2 border border-[#E6EDF3]">
                <p className="font-sans text-[11px] font-bold uppercase tracking-wider text-[#014C90]">
                  Required Life Cover
                </p>
                <p className="text-[16px] leading-relaxed">
                  <em>Cover</em><sub>req</sub> = Liabilities + Goals + PV<sub>income</sub> + Reserve − Assets<sub>elig</sub>
                </p>
                <p className="text-[15px] tabular-nums pt-2 border-t border-[#E2E8F0]">
                  = {metrics.liabilities}L + {metrics.futureGoals}L + {metrics.pvIncomeLakhs}L + {metrics.emergencyReserve}L − {metrics.eligibleAssets}L ={' '}
                  <strong>{formatINRFromLakhs(metrics.requiredLifeCoverLakhs)}</strong>
                </p>
              </div>

              <div className="rounded-2xl bg-[#F5F8FB] p-5 space-y-2 border border-[#E6EDF3]">
                <p className="font-sans text-[11px] font-bold uppercase tracking-wider text-[#B00061]">
                  Income Replacement PV
                </p>
                <p className="text-[16px] leading-relaxed">
                  <em>PV</em> = Σ<sup>{bsInputs.replacementYears || 'T'}</sup><sub>t=1</sub>{' '}
                  [ Expense<sub>t</sub> / (1 + {bsInputs.discountRatePct / 100})<sup>t</sup> ]
                </p>
                <p className="text-[15px] tabular-nums pt-2 border-t border-[#E2E8F0]">
                  Gap = max(0, {formatINRFromLakhs(metrics.requiredLifeCoverLakhs)} − {formatINRFromLakhs(metrics.effectiveCoverLakhs)}) ={' '}
                  <strong className="text-[#B00061]">{formatINRFromLakhs(metrics.protectionGapLakhs)}</strong>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Interactive Inspector Panel (4 cols — echoing sleek right-hand card in reference!) */}
        <div className="xl:col-span-4 space-y-5 xl:sticky xl:top-6">
          {/* Before vs After Perception Card */}
          <div className="fintech-card p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-[17px] font-bold text-[#08275E]">Reality Check</h3>
              {metrics.protectionGapLakhs === 0 ? (
                <ShieldCheck className="w-5 h-5 text-[#168453]" />
              ) : (
                <AlertTriangle className="w-5 h-5 text-[#D58A18]" />
              )}
            </div>

            <div className="rounded-2xl bg-[#FDF2F7] p-4 space-y-1">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#B00061]">Before Balance Sheet</p>
              <p className="text-[14.5px] font-bold text-[#08275E]">
                “{language === 'hi' ? scenario.beforeQuoteHi : scenario.beforeQuote}”
              </p>
            </div>

            <div className="rounded-2xl bg-[#EBF4FB] p-4 space-y-1.5">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#014C90]">After Balance Sheet</p>
              <p className="text-[13.5px] text-[#162135] leading-relaxed">
                {language === 'hi' ? scenario.afterSummaryHi : scenario.afterSummary}
              </p>
            </div>

            {scenario.advisoryNote && (
              <div className="flex items-start gap-2 text-[12px] text-[#475569] bg-[#F5F8FB] p-3 rounded-xl">
                <Info className="w-4 h-4 text-[#014C90] shrink-0 mt-0.5" />
                <span>{scenario.advisoryNote}</span>
              </div>
            )}
          </div>

          {/* Interactive Assumptions & Quick Cover Buttons */}
          <div className="fintech-card p-6 space-y-5">
            <div className="flex items-center justify-between">
              <h3 className="text-[17px] font-bold text-[#08275E]">Adjust Assumptions</h3>
              {(bsInputs.modified || coverSimulationActive) && (
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.buttonConfirm();
                    resetBsInputs();
                  }}
                  className="text-[12px] font-bold text-[#014C90] flex items-center gap-1 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Reset
                </button>
              )}
            </div>

            <div className="space-y-4">
              <div className="space-y-1.5">
                <div className="flex justify-between text-[13px] font-semibold">
                  <span className="text-[#475569]">Monthly Expenses</span>
                  <span className="text-[#08275E] tabular-nums">{formatINRRupees(bsInputs.monthlyExpenses)}</span>
                </div>
                <input
                  type="range"
                  min={15000}
                  max={250000}
                  step={5000}
                  value={bsInputs.monthlyExpenses}
                  onChange={(e) => updateBsInputs({ monthlyExpenses: Number(e.target.value) })}
                  className="sbi-slider"
                />
              </div>

              <div className="space-y-1.5">
                <div className="flex justify-between text-[13px] font-semibold">
                  <span className="text-[#475569]">Eligible Assets</span>
                  <span className="text-[#08275E] tabular-nums">{formatINRFromLakhs(bsInputs.eligibleAssetsLakhs)}</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={150}
                  step={2}
                  value={bsInputs.eligibleAssetsLakhs}
                  onChange={(e) => updateBsInputs({ eligibleAssetsLakhs: Number(e.target.value) })}
                  className="sbi-slider"
                />
              </div>

              <div className="space-y-1.5">
                <div className="flex justify-between text-[13px] font-semibold">
                  <span className="text-[#475569]">Replacement Period</span>
                  <span className="text-[#08275E] tabular-nums">{bsInputs.replacementYears} yrs</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={30}
                  step={1}
                  value={bsInputs.replacementYears}
                  onChange={(e) => updateBsInputs({ replacementYears: Number(e.target.value) })}
                  className="sbi-slider"
                />
              </div>

              <div className="space-y-1.5">
                <div className="flex justify-between text-[13px] font-semibold">
                  <span className="text-[#475569]">Future Goals</span>
                  <span className="text-[#08275E] tabular-nums">{formatINRFromLakhs(bsInputs.futureGoalsLakhs)}</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={150}
                  step={5}
                  value={bsInputs.futureGoalsLakhs}
                  onChange={(e) => updateBsInputs({ futureGoalsLakhs: Number(e.target.value) })}
                  className="sbi-slider"
                />
              </div>

              <div className="grid grid-cols-2 gap-3 pt-1">
                <div className="space-y-1">
                  <div className="flex justify-between text-[11.5px] font-semibold text-[#64748B]">
                    <span>Discount</span>
                    <span className="text-[#08275E] tabular-nums">{bsInputs.discountRatePct}%</span>
                  </div>
                  <input
                    type="range"
                    min={4}
                    max={12}
                    step={0.5}
                    value={bsInputs.discountRatePct}
                    onChange={(e) => updateBsInputs({ discountRatePct: Number(e.target.value) })}
                    className="sbi-slider"
                  />
                </div>
                <div className="space-y-1">
                  <div className="flex justify-between text-[11.5px] font-semibold text-[#64748B]">
                    <span>Inflation</span>
                    <span className="text-[#08275E] tabular-nums">{bsInputs.inflationRatePct}%</span>
                  </div>
                  <input
                    type="range"
                    min={2}
                    max={10}
                    step={0.5}
                    value={bsInputs.inflationRatePct}
                    onChange={(e) => updateBsInputs({ inflationRatePct: Number(e.target.value) })}
                    className="sbi-slider"
                  />
                </div>
              </div>
            </div>

            {/* Quick Cover Presets (Directly inspired by reference bottom-right amount pills!) */}
            <div className="pt-4 border-t border-[#EEF2F6] space-y-3">
              <p className="text-[12.5px] font-bold text-[#08275E]">
                Quick Cover Preset (Simulated)
              </p>
              <div className="grid grid-cols-3 gap-2">
                {coverQuickOptions.map((amt) => {
                  const active = !coverSimulationActive && bsInputs.existingCoverLakhs === amt;
                  return (
                    <button
                      key={amt}
                      type="button"
                      onClick={() => {
                        soundEngine.buttonConfirm();
                        setCoverSimulationActive(false);
                        updateBsInputs({ existingCoverLakhs: amt, modified: bsInputs.modified });
                      }}
                      className={`h-9 rounded-xl text-[12px] font-bold transition-all cursor-pointer tabular-nums ${
                        active
                          ? 'bg-[#08275E] text-white'
                          : 'bg-[#F0F6FC] text-[#014C90] hover:bg-[#DCEAF7]'
                      }`}
                    >
                      {formatINRFromLakhs(amt)}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => {
                  soundEngine.successChime();
                  setCoverSimulationActive(!coverSimulationActive);
                }}
                className={`w-full h-11 rounded-xl text-[14px] font-bold transition-colors cursor-pointer ${
                  coverSimulationActive
                    ? 'bg-[#168453] text-white hover:bg-[#116941]'
                    : 'bg-[#B00061] text-white hover:bg-[#8E004E]'
                }`}
              >
                {coverSimulationActive ? 'Reset Cover Simulation' : 'Close 100% Gap (Simulate)'}
              </button>
              <p className="text-[11px] text-[#94A3B8] text-center">
                Hypothetical scenario only · Not a policy purchase
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
