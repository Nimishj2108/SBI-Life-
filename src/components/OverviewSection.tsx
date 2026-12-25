import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Scale,
  ScanLine,
  ShieldCheck,
  ArrowRight,
  Plus,
  AlertTriangle,
  CheckCircle2,
  EyeOff,
  PlayCircle,
  Users,
  ShieldAlert,
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
} from 'recharts';
import { CUSTOMER_SCENARIOS, INDUSTRY_DATA } from '../data/demoData';
import { useAppStore, type ActiveTab } from '../store/useAppStore';
import { CustomerPortrait, IndianFamilyIllustration, BeneficiaryGapScene } from './Illustrations';
import { soundEngine } from '../utils/audio';

interface OverviewSectionProps {
  onNavigateTab: (tab: ActiveTab) => void;
  onOpenStoryMode: () => void;
}

export const OverviewSection: React.FC<OverviewSectionProps> = ({
  onNavigateTab,
  onOpenStoryMode,
}) => {
  const { selectedScenario, language, credentialIssued, nomineeAcknowledged } = useAppStore();
  const scenario = CUSTOMER_SCENARIOS[selectedScenario];

  // Interactive paradox states
  const [rameshAge, setRameshAge] = useState(35);
  const [blindnessScenario, setBlindnessScenario] = useState<'assumed' | 'reality'>('reality');
  const [gapBridged, setGapBridged] = useState(false);

  const ageRatio = (rameshAge - 21) / (35 - 21);
  const interpolatedObligation = Math.round((3.5 + Math.pow(ageRatio, 1.45) * (250 - 3.5)) * 10) / 10;

  // Dual-bar modern statistic chart inspired by reference screenshot
  const industryPillData = [
    { name: 'FY21', renewal: 51.2, newBiz: 48.8 },
    { name: 'FY22', renewal: 52.8, newBiz: 47.2 },
    { name: 'FY23', renewal: 53.6, newBiz: 46.4 },
    { name: 'FY24', renewal: 54.4, newBiz: 45.6 },
    { name: 'FY25', renewal: 55.09, newBiz: 44.91 },
  ];

  const persistencyData = [
    { label: '13th Month', pct: INDUSTRY_DATA.sbiPersistency13mPct, color: '#014C90' },
    { label: '61st Month', pct: INDUSTRY_DATA.sbiPersistency61mPct, color: '#B00061' },
  ];

  return (
    <div className="space-y-6">
      {/* Main Bold Dashboard Header */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl sm:text-[36px] font-bold text-[#08275E] tracking-tight leading-tight">
            {language === 'hi' ? 'सुरक्षा डैशबोर्ड' : 'Protection Dashboard'}
          </h1>
          <p className="text-[15px] text-[#64748B] mt-1">
            {language === 'hi'
              ? 'पॉलिसी ख़रीदने से वास्तविक पारिवारिक सुरक्षा तक की स्पष्ट तस्वीर।'
              : 'Track true family protection, spot silent policy lapses, and keep nominees ready.'}
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            soundEngine.welcomeChime();
            onOpenStoryMode();
          }}
          className="h-11 px-5 rounded-xl bg-[#B00061] hover:bg-[#8E004E] text-white text-[13.5px] font-bold flex items-center gap-2 transition-colors shadow-sm cursor-pointer"
        >
          <PlayCircle className="w-4 h-4" />
          Watch Story
        </button>
      </div>

      {/* 3 Iconic Pillar Cards (Echoing Reference "Your Insurances" row) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <button
          type="button"
          onClick={() => {
            soundEngine.buttonConfirm();
            onNavigateTab('balance-sheet');
          }}
          className="fintech-card fintech-card-hover p-5 text-left space-y-4 cursor-pointer"
        >
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-full bg-[#EBF4FB] flex items-center justify-center shrink-0">
              <Scale className="w-5 h-5 text-[#014C90]" />
            </div>
            <div>
              <p className="text-[15.5px] font-bold text-[#08275E] leading-snug">Life Balance</p>
              <p className="text-[12.5px] text-[#64748B]">Sheet &amp; Iceberg</p>
            </div>
          </div>
          <div className="h-1.5 w-full rounded-full bg-[#EEF2F6] overflow-hidden">
            <div className="h-full bg-[#014C90] rounded-full" style={{ width: '40%' }} />
          </div>
          <div className="flex items-center justify-between text-[13px]">
            <span className="font-bold text-[#B00061] tabular-nums">₹1.50 Cr gap</span>
            <span className="font-semibold text-[#014C90] flex items-center gap-1">
              Inspect <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </div>
        </button>

        <button
          type="button"
          onClick={() => {
            soundEngine.buttonConfirm();
            onNavigateTab('policy-xray');
          }}
          className="fintech-card fintech-card-hover p-5 text-left space-y-4 cursor-pointer"
        >
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-full bg-[#FDF2F7] flex items-center justify-center shrink-0">
              <ScanLine className="w-5 h-5 text-[#B00061]" />
            </div>
            <div>
              <p className="text-[15.5px] font-bold text-[#08275E] leading-snug">Policy X-Ray</p>
              <p className="text-[12.5px] text-[#64748B]">Clause Scanner</p>
            </div>
          </div>
          <div className="h-1.5 w-full rounded-full bg-[#EEF2F6] overflow-hidden">
            <div className="h-full bg-[#B00061] rounded-full" style={{ width: '65%' }} />
          </div>
          <div className="flex items-center justify-between text-[13px]">
            <span className="font-bold text-[#D58A18]">1 Unverified</span>
            <span className="font-semibold text-[#B00061] flex items-center gap-1">
              Scan <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </div>
        </button>

        <button
          type="button"
          onClick={() => {
            soundEngine.buttonConfirm();
            onNavigateTab('second-signature');
          }}
          className="fintech-card fintech-card-hover p-5 text-left space-y-4 cursor-pointer"
        >
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-full bg-[#F5EDF4] flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5 text-[#771065]" />
            </div>
            <div>
              <p className="text-[15.5px] font-bold text-[#08275E] leading-snug">Second Signature</p>
              <p className="text-[12.5px] text-[#64748B]">Nominee QR Pass</p>
            </div>
          </div>
          <div className="h-1.5 w-full rounded-full bg-[#EEF2F6] overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-500"
              style={{
                width: nomineeAcknowledged ? '100%' : credentialIssued ? '72%' : '20%',
                backgroundColor: nomineeAcknowledged ? '#168453' : '#771065',
              }}
            />
          </div>
          <div className="flex items-center justify-between text-[13px]">
            <span className={`font-bold ${nomineeAcknowledged ? 'text-[#168453]' : 'text-[#771065]'}`}>
              {nomineeAcknowledged ? 'Verified ✓' : credentialIssued ? 'Issued' : 'Action needed'}
            </span>
            <span className="font-semibold text-[#771065] flex items-center gap-1">
              Open <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </div>
        </button>
      </div>

      {/* Family Protection Strip (Echoing Reference "Family Insurance" strip) */}
      <div className="fintech-card px-5 py-4 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="flex items-center -space-x-2.5">
            <CustomerPortrait variant="ramesh35" size={44} />
            <CustomerPortrait variant="priya42" size={44} />
            <CustomerPortrait variant="ramesh21" size={44} />
            <button
              type="button"
              onClick={() => onNavigateTab('second-signature')}
              className="w-11 h-11 rounded-full bg-[#B00061] text-white flex items-center justify-center border-2 border-white shadow-sm cursor-pointer hover:bg-[#8E004E]"
              title="Add nominee awareness"
              aria-label="Add nominee"
            >
              <Plus className="w-5 h-5" />
            </button>
          </div>
          <div>
            <p className="text-[15px] font-bold text-[#08275E]">
              {scenario.name}’s Family Protection
            </p>
            <p className="text-[12.5px] text-[#64748B]">
              {scenario.dependantsNote} · What happens if income stops tomorrow?
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="text-right">
            <p className="text-[11px] font-semibold text-[#64748B] uppercase tracking-wider">Current Cover</p>
            <p className="text-[20px] font-extrabold text-[#08275E] tabular-nums">₹50.00 L</p>
          </div>
          <button
            type="button"
            onClick={() => {
              soundEngine.buttonConfirm();
              onNavigateTab('balance-sheet');
            }}
            className="h-11 px-5 rounded-xl bg-[#014C90] hover:bg-[#08275E] text-white text-[13.5px] font-bold transition-colors cursor-pointer whitespace-nowrap"
          >
            Simulate Cover
          </button>
        </div>
      </div>

      {/* Crystal-Clear Feature Cards: Understanding Protection Blindness & Mortality Distance */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-5 items-stretch">
        {/* Card A: Crystal-Clear Explanation of Protection Blindness */}
        <div className="fintech-card p-6 flex flex-col justify-between gap-5">
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <span className="w-9 h-9 rounded-full bg-[#FDF2F7] flex items-center justify-center">
                  <EyeOff className="w-4 h-4 text-[#B00061]" />
                </span>
                <h2 className="text-[18px] font-bold text-[#08275E]">
                  What is Protection Blindness?
                </h2>
              </div>
              <div className="flex p-1 rounded-xl bg-[#F2F6FA] text-[12px] font-bold">
                <button
                  type="button"
                  onClick={() => setBlindnessScenario('assumed')}
                  className={`px-3 py-1 rounded-lg transition-all cursor-pointer ${
                    blindnessScenario === 'assumed' ? 'bg-white text-[#014C90] shadow-xs' : 'text-[#64748B]'
                  }`}
                >
                  Assumed
                </button>
                <button
                  type="button"
                  onClick={() => setBlindnessScenario('reality')}
                  className={`px-3 py-1 rounded-lg transition-all cursor-pointer ${
                    blindnessScenario === 'reality' ? 'bg-white text-[#B00061] shadow-xs' : 'text-[#64748B]'
                  }`}
                >
                  Reality
                </button>
              </div>
            </div>

            <p className="text-[14px] text-[#475569] leading-relaxed">
              People buy a policy once and assume their family is permanently safe. In reality, an expired PDF or silent missed bank debit can turn an “active” shield into a lapsed policy without anyone noticing.
            </p>

            {/* Visual Shield Health Comparison */}
            <motion.div
              key={blindnessScenario}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              className={`rounded-2xl p-4 border space-y-3 ${
                blindnessScenario === 'assumed'
                  ? 'bg-[#ECFDF5] border-[#A7F3D0]'
                  : 'bg-[#FDF2F7] border-[#FBCFE8]'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-[14px] font-bold text-[#08275E]">
                  {blindnessScenario === 'assumed' ? (
                    <CheckCircle2 className="w-5 h-5 text-[#168453]" />
                  ) : (
                    <AlertTriangle className="w-5 h-5 text-[#B00061]" />
                  )}
                  {blindnessScenario === 'assumed'
                    ? 'What the customer thinks'
                    : 'What actually happens silently'}
                </span>
                <span
                  className={`text-[13px] font-extrabold tabular-nums ${
                    blindnessScenario === 'assumed' ? 'text-[#168453]' : 'text-[#B00061]'
                  }`}
                >
                  {blindnessScenario === 'assumed' ? '100% Safe?' : 'At Risk'}
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2 text-[12px]">
                {blindnessScenario === 'assumed' ? (
                  <>
                    <div className="bg-white rounded-xl p-2.5 text-center font-semibold text-[#162135]">PDF Saved</div>
                    <div className="bg-white rounded-xl p-2.5 text-center font-semibold text-[#162135]">Auto-Debit Set</div>
                    <div className="bg-white rounded-xl p-2.5 text-center font-semibold text-[#168453]">“Never Check”</div>
                  </>
                ) : (
                  <>
                    <div className="bg-white rounded-xl p-2.5 text-center font-semibold text-[#D58A18]">Low Balance</div>
                    <div className="bg-white rounded-xl p-2.5 text-center font-semibold text-[#B00061]">Debit Missed</div>
                    <div className="bg-white rounded-xl p-2.5 text-center font-semibold text-[#B91C1C]">Policy Lapses</div>
                  </>
                )}
              </div>
            </motion.div>
          </div>

          <button
            type="button"
            onClick={() => {
              soundEngine.buttonConfirm();
              onNavigateTab('policy-xray');
            }}
            className="text-[13.5px] font-bold text-[#014C90] hover:text-[#08275E] flex items-center gap-1.5 cursor-pointer"
          >
            Fix this with Policy X-Ray <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Card B: Mortality Distance Discount */}
        <div className="fintech-card p-6 flex flex-col justify-between gap-5">
          <div className="space-y-3">
            <div className="flex items-center gap-2.5">
              <span className="w-9 h-9 rounded-full bg-[#EBF4FB] flex items-center justify-center">
                <ShieldAlert className="w-4 h-4 text-[#014C90]" />
              </span>
              <h2 className="text-[18px] font-bold text-[#08275E]">
                Why Responsibilities Creep Up Fast
              </h2>
            </div>

            <p className="text-[14px] text-[#475569] leading-relaxed">
              At 21, risk feels far away. Slide Ramesh’s age to watch marriage, loans, kids, and parents multiply his required cover overnight.
            </p>

            <div className="rounded-2xl bg-[#F5F8FB] p-4 space-y-3">
              <div className="flex items-baseline justify-between">
                <span className="text-[20px] font-bold text-[#08275E] tabular-nums">
                  Age {rameshAge}
                </span>
                <span className="text-[22px] font-extrabold text-[#B00061] tabular-nums">
                  {interpolatedObligation >= 100
                    ? `₹${(interpolatedObligation / 100).toFixed(2)} Cr`
                    : `₹${interpolatedObligation.toFixed(1)} L`}
                </span>
              </div>
              <input
                type="range"
                min={21}
                max={35}
                step={1}
                value={rameshAge}
                onChange={(e) => setRameshAge(Number(e.target.value))}
                className="sbi-slider magenta"
                aria-label="Slide Ramesh's age"
              />
              <div className="flex justify-between text-[11.5px] font-semibold text-[#64748B]">
                <span>21 · Trainee (₹3.5 L)</span>
                <span>28 · Marriage</span>
                <span>35 · Family (₹2.50 Cr)</span>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              soundEngine.buttonConfirm();
              onNavigateTab('balance-sheet');
            }}
            className="text-[13.5px] font-bold text-[#014C90] hover:text-[#08275E] flex items-center gap-1.5 cursor-pointer"
          >
            Open Ramesh’s Life Balance Sheet <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Industry Landscape — Modern Rounded Pill Bar Statistics (Echoing Reference Bottom Chart) */}
      <div className="fintech-card p-6 space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-[20px] font-bold text-[#08275E]">
              India Life Insurance Scale · FY2024–25
            </h2>
            <p className="text-[13px] text-[#64748B]">
              Source: IRDAI Annual Report &amp; SBI Life Integrated Annual Report FY2024–25
            </p>
          </div>
          <div className="flex items-center gap-4 text-[12.5px] font-semibold">
            <span className="flex items-center gap-1.5 text-[#014C90]">
              <span className="w-2.5 h-2.5 rounded-full bg-[#014C90]" />
              Renewal (55.09%)
            </span>
            <span className="flex items-center gap-1.5 text-[#00A9E0]">
              <span className="w-2.5 h-2.5 rounded-full bg-[#00A9E0]" />
              New Biz (44.91%)
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="rounded-2xl bg-[#F5F8FB] p-4">
            <p className="text-[12px] font-semibold text-[#64748B]">Industry Premium</p>
            <p className="text-[24px] font-extrabold text-[#08275E] mt-1 tabular-nums">₹8.86L Cr</p>
            <p className="text-[12px] font-bold text-[#168453] mt-0.5 tabular-nums">+6.73% YoY</p>
          </div>
          <div className="rounded-2xl bg-[#F5F8FB] p-4">
            <p className="text-[12px] font-semibold text-[#64748B]">Penetration</p>
            <p className="text-[24px] font-extrabold text-[#B00061] mt-1 tabular-nums">2.7%</p>
            <p className="text-[12px] text-[#64748B] mt-0.5">Protection headroom</p>
          </div>
          <div className="rounded-2xl bg-[#F5F8FB] p-4">
            <p className="text-[12px] font-semibold text-[#64748B]">SBI Life GWP</p>
            <p className="text-[24px] font-extrabold text-[#014C90] mt-1 tabular-nums">₹84,985 Cr</p>
            <p className="text-[12px] text-[#64748B] mt-0.5">FY2024–25</p>
          </div>
          <div className="rounded-2xl bg-[#F5F8FB] p-4">
            <p className="text-[12px] font-semibold text-[#64748B]">Persistency Drop</p>
            <p className="text-[24px] font-extrabold text-[#771065] mt-1 tabular-nums">−24.7 pp</p>
            <p className="text-[12px] text-[#64748B] mt-0.5">87.41% → 62.69%</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center pt-1">
          <div className="lg:col-span-8 h-[190px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={industryPillData} barGap={6}>
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12.5, fill: '#475569', fontWeight: 600 }} />
                <YAxis hide domain={[0, 70]} />
                <Tooltip
                  formatter={(v) => [`${Number(v ?? 0).toFixed(2)}%`, 'Share']}
                  contentStyle={{ borderRadius: '14px', border: '1px solid #E2E8F0', fontSize: '12.5px' }}
                />
                <Bar dataKey="renewal" radius={[999, 999, 999, 999]} maxBarSize={16} fill="#014C90" />
                <Bar dataKey="newBiz" radius={[999, 999, 999, 999]} maxBarSize={16} fill="#00A9E0" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="lg:col-span-4 space-y-3">
            {persistencyData.map((row) => (
              <div key={row.label} className="space-y-1.5">
                <div className="flex justify-between text-[13px] font-bold">
                  <span className="text-[#08275E]">{row.label}</span>
                  <span className="tabular-nums" style={{ color: row.color }}>
                    {row.pct.toFixed(2)}%
                  </span>
                </div>
                <div className="h-3 rounded-full bg-[#EEF2F6] overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-700"
                    style={{ width: `${row.pct}%`, backgroundColor: row.color }}
                  />
                </div>
              </div>
            ))}
            <p className="text-[11.5px] text-[#64748B] pt-1">
              Note: Historical FY21–FY24 bars illustrate directional composition trend; FY25 exact values match IRDAI FY2024–25 report.
            </p>
          </div>
        </div>
      </div>

      {/* Beneficiary Gap Interactive Mini Banner */}
      <div className="fintech-card p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-5 space-y-3">
          <div className="flex items-center gap-2 text-[#771065] text-[12px] font-bold uppercase tracking-wider">
            <Users className="w-4 h-4" />
            The Beneficiary Paradox
          </div>
          <h3 className="text-[22px] font-bold text-[#08275E] leading-snug">
            Does your family even know where your policy is?
          </h3>
          <p className="text-[14px] text-[#475569]">
            Toggle below to see how The Second Signature bridges the silent gap between policyholder and nominee.
          </p>
          <div className="flex flex-wrap gap-2.5 pt-1">
            <button
              type="button"
              onClick={() => {
                soundEngine.buttonConfirm();
                setGapBridged((v) => !v);
              }}
              className="h-10 px-4 rounded-xl bg-[#771065] hover:bg-[#5E0C50] text-white text-[13px] font-bold cursor-pointer"
            >
              {gapBridged ? 'Show Gap' : 'Bridge the Gap'}
            </button>
            <button
              type="button"
              onClick={() => onNavigateTab('second-signature')}
              className="h-10 px-4 rounded-xl bg-[#F2F6FA] hover:bg-[#E6EDF3] text-[#08275E] text-[13px] font-bold cursor-pointer"
            >
              Create QR Pass
            </button>
          </div>
        </div>
        <div className="lg:col-span-7">
          <BeneficiaryGapScene bridged={gapBridged} />
        </div>
      </div>

      {/* Compact Family Illustration Visual */}
      <div className="fintech-card p-5 overflow-hidden">
        <IndianFamilyIllustration showTimeline />
      </div>
    </div>
  );
};
