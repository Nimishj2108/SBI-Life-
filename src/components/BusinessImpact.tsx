import React, { useMemo } from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Cell,
  LabelList,
} from 'recharts';
import { TrendingUp, CheckCircle2, Building2, AlertCircle, ArrowRight } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { formatINRFromCrores } from '../utils/format';
import { soundEngine } from '../utils/audio';

export const BusinessImpact: React.FC<{ onOpenBalanceSheet?: () => void }> = ({
  onOpenBalanceSheet,
}) => {
  const {
    eligiblePortfolioCr,
    persistencyUpliftPp,
    setPortfolioCr,
    setPersistencyUpliftPp,
  } = useAppStore();

  const retainedCr = useMemo(
    () => eligiblePortfolioCr * (persistencyUpliftPp / 100),
    [eligiblePortfolioCr, persistencyUpliftPp]
  );

  const presets = [
    { key: 'conservative', label: 'Conservative', pp: 0.5, result: '₹50 L' },
    { key: 'base', label: 'Base Case', pp: 1.0, result: '₹1 Cr' },
    { key: 'optimistic', label: 'Optimistic', pp: 2.0, result: '₹2 Cr' },
  ];

  const chartData = useMemo(
    () =>
      [0.5, 1, 2, 3, 5].map((pp) => ({
        name: `+${pp} pp`,
        retained: Number(((eligiblePortfolioCr * pp) / 100).toFixed(2)),
        isSelected: Math.abs(pp - persistencyUpliftPp) < 0.01,
      })),
    [eligiblePortfolioCr, persistencyUpliftPp]
  );

  const valueCards = [
    { title: 'Coverage Adequacy', from: 'Life Balance Sheet', desc: 'Reframes purchase around real household obligations.' },
    { title: 'Qualified Conversion', from: 'Life Balance Sheet', desc: 'Transparent gap proof builds informed buyer trust.' },
    { title: 'Renewal Persistency', from: 'Policy X-Ray', desc: 'Plain-language status & opt-in alerts reduce lapses.' },
    { title: 'Lower Cost-to-Serve', from: 'Policy Compass', desc: 'Fewer routine servicing calls on dates & lien periods.' },
    { title: 'Nominee Readiness', from: 'Second Signature', desc: 'Consent-based awareness confirmed before claim.' },
    { title: 'Faster Claim Prep', from: 'Beneficiary Portal', desc: 'Pre-organised checklist reduces family friction.' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl sm:text-[36px] font-bold text-[#08275E] tracking-tight leading-tight">
            Impact &amp; Scale
          </h1>
          <p className="text-[15px] text-[#64748B] mt-1">
            How clearer protection and fewer silent lapses reinforce renewal persistency.
          </p>
        </div>

        {onOpenBalanceSheet && (
          <button
            type="button"
            onClick={() => {
              soundEngine.buttonConfirm();
              onOpenBalanceSheet();
            }}
            className="h-11 px-5 rounded-xl bg-[#014C90] hover:bg-[#08275E] text-white text-[13.5px] font-bold flex items-center gap-2 cursor-pointer"
          >
            See Ramesh’s Balance Sheet
            <ArrowRight className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Main Rounded KPI Sensitivity Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-stretch">
        <div className="xl:col-span-6 fintech-card p-6 flex flex-col justify-between gap-5">
          <div className="space-y-5">
            <div className="flex items-center justify-between">
              <h2 className="text-[19px] font-bold text-[#08275E]">Persistency Uplift Impact</h2>
              <TrendingUp className="w-5 h-5 text-[#168453]" />
            </div>

            <div className="grid grid-cols-3 gap-2.5">
              {presets.map((p) => {
                const active = eligiblePortfolioCr === 100 && Math.abs(persistencyUpliftPp - p.pp) < 0.01;
                return (
                  <button
                    key={p.key}
                    type="button"
                    onClick={() => {
                      soundEngine.buttonConfirm();
                      setPortfolioCr(100);
                      setPersistencyUpliftPp(p.pp);
                    }}
                    className={`p-3.5 rounded-2xl text-left transition-all cursor-pointer ${
                      active ? 'bg-[#08275E] text-white shadow-sm' : 'bg-[#F5F8FB] text-[#08275E] hover:bg-[#EBF4FB]'
                    }`}
                  >
                    <p className="text-[11.5px] font-bold opacity-80">{p.label}</p>
                    <p className={`text-[18px] font-extrabold mt-0.5 tabular-nums ${active ? 'text-[#00A9E0]' : 'text-[#014C90]'}`}>
                      {p.result}
                    </p>
                    <p className="text-[11px] opacity-70 tabular-nums">+{p.pp} pp</p>
                  </button>
                );
              })}
            </div>

            <div className="space-y-4">
              <div className="space-y-1.5">
                <div className="flex justify-between text-[13px] font-bold">
                  <span className="text-[#475569]">Eligible Renewal Portfolio</span>
                  <span className="text-[#014C90] tabular-nums">₹{eligiblePortfolioCr} Cr</span>
                </div>
                <input
                  type="range"
                  min={10}
                  max={1000}
                  step={10}
                  value={eligiblePortfolioCr}
                  onChange={(e) => setPortfolioCr(Number(e.target.value))}
                  className="sbi-slider"
                />
              </div>

              <div className="space-y-1.5">
                <div className="flex justify-between text-[13px] font-bold">
                  <span className="text-[#475569]">Absolute Persistency Uplift</span>
                  <span className="text-[#B00061] tabular-nums">+{persistencyUpliftPp.toFixed(1)} pp</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={5}
                  step={0.1}
                  value={persistencyUpliftPp}
                  onChange={(e) => setPersistencyUpliftPp(Number(e.target.value))}
                  className="sbi-slider magenta"
                />
              </div>
            </div>
          </div>

          <div className="rounded-2xl bg-[#08275E] text-white p-5 flex items-center justify-between gap-4">
            <div>
              <p className="text-[12px] font-semibold text-white/75">Incremental Retained Premium</p>
              <p className="text-[34px] font-extrabold tabular-nums leading-tight mt-0.5">
                {formatINRFromCrores(retainedCr)}
              </p>
            </div>
            <div className="text-right font-math text-[15px] text-[#00A9E0] tabular-nums">
              ₹{eligiblePortfolioCr} Cr × {(persistencyUpliftPp / 100).toFixed(3)}
            </div>
          </div>
        </div>

        {/* Rounded Pill Bar Chart Card */}
        <div className="xl:col-span-6 fintech-card p-6 flex flex-col justify-between gap-5">
          <div className="flex items-center justify-between">
            <h2 className="text-[19px] font-bold text-[#08275E]">Retained Premium (₹ Cr)</h2>
            <span className="text-[12.5px] font-semibold text-[#64748B] tabular-nums">
              Base: ₹{eligiblePortfolioCr} Cr
            </span>
          </div>

          <div className="h-[230px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 24, right: 12, left: 0, bottom: 8 }}>
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12.5, fill: '#475569', fontWeight: 600 }} />
                <YAxis hide />
                <Tooltip
                  formatter={(val) => [`₹${Number(val ?? 0)} Cr`, 'Retained']}
                  contentStyle={{ borderRadius: '14px', border: '1px solid #E2E8F0', fontSize: '12.5px' }}
                />
                <Bar dataKey="retained" radius={[999, 999, 999, 999]} maxBarSize={28}>
                  {chartData.map((d) => (
                    <Cell key={d.name} fill={d.isSelected ? '#B00061' : '#014C90'} />
                  ))}
                  <LabelList
                    dataKey="retained"
                    position="top"
                    formatter={(val) => `₹${val ?? 0}`}
                    style={{ fontSize: 12, fontWeight: 700, fill: '#08275E' }}
                  />
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="space-y-2.5">
            <div className="flex items-start gap-2.5 p-3.5 rounded-2xl bg-[#FFFBEB] text-[12px] text-[#92400E]">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <p>
                <strong>Illustrative sensitivity only.</strong> Retained premium is not profit; pilot costs and claims experience require live evaluation.
              </p>
            </div>
            <div className="flex items-start gap-2.5 p-3.5 rounded-2xl bg-[#F0F6FC] text-[12px] text-[#08275E]">
              <Building2 className="w-4 h-4 text-[#014C90] shrink-0 mt-0.5" />
              <p>
                <strong>Pilot Recommendation:</strong> Start with SBI Life bancassurance + digital servicing channels.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 6 Modern Value Cards (Replaces stiff government table) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {valueCards.map((c) => (
          <div key={c.title} className="fintech-card fintech-card-hover p-5 space-y-2">
            <div className="flex items-center justify-between">
              <CheckCircle2 className="w-5 h-5 text-[#168453]" />
              <span className="text-[11px] font-bold text-[#014C90]">{c.from}</span>
            </div>
            <h3 className="text-[16px] font-bold text-[#08275E]">{c.title}</h3>
            <p className="text-[13px] text-[#64748B] leading-relaxed">{c.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};
