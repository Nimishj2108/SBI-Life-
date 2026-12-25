import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Compass,
  Shield,
  Coins,
  Calendar,
  Hourglass,
  AlertTriangle,
  ScanLine,
  MessageSquareText,
  CheckCircle2,
  BellRing,
  ArrowRight,
  Lock,
} from 'lucide-react';
import { DEMO_POLICIES, type DemoPolicy, type PolicyClauseInsight } from '../data/demoData';
import { useAppStore } from '../store/useAppStore';
import { soundEngine } from '../utils/audio';

const REDACTED = '████████████';
const REDACTED_LONG = '████████████████';

function iconForCategory(cat: PolicyClauseInsight['category'], color: string) {
  const props = { className: 'w-4 h-4 shrink-0', style: { color } };
  switch (cat) {
    case 'coverage': return <Shield {...props} />;
    case 'premium': return <Coins {...props} />;
    case 'continuity': return <Calendar {...props} />;
    case 'lien': return <Hourglass {...props} />;
    case 'verification': return <AlertTriangle {...props} />;
  }
}

export const PolicyXRay: React.FC = () => {
  const {
    language,
    selectedPolicyId,
    setSelectedPolicyId,
    xrayCompleted,
    setXrayCompleted,
    simpleLanguageMode,
    setSimpleLanguageMode,
  } = useAppStore();

  const [scanning, setScanning] = useState(false);
  const [revealedCount, setRevealedCount] = useState(xrayCompleted ? 5 : 0);
  const [activeClauseId, setActiveClauseId] = useState<string | null>(null);
  const [monitorFlow, setMonitorFlow] = useState<'success' | 'missed'>('success');
  const [monitorStep, setMonitorStep] = useState(0);
  const [alertsOptIn, setAlertsOptIn] = useState({
    preDebit: true,
    missedAlert: true,
    renewalReceipt: false,
  });

  const policy: DemoPolicy = DEMO_POLICIES[selectedPolicyId];

  useEffect(() => {
    setRevealedCount(xrayCompleted ? policy.clauses.length : 0);
    setActiveClauseId(null);
    setScanning(false);
  }, [selectedPolicyId, policy.clauses.length, xrayCompleted]);

  const handleRunXRay = () => {
    soundEngine.paperScan();
    setScanning(true);
    setRevealedCount(0);
    setActiveClauseId(null);

    policy.clauses.forEach((_, idx) => {
      window.setTimeout(() => {
        setRevealedCount(idx + 1);
      }, 360 + idx * 320);
    });

    window.setTimeout(() => {
      setScanning(false);
      setXrayCompleted(true);
      soundEngine.successChime();
    }, 2100);
  };

  const getClauseByAnchor = (anchorId: string) =>
    policy.clauses.find((c) => c.documentAnchorId === anchorId);

  const isHighlighted = (anchorId: string) => {
    const idx = policy.clauses.findIndex((c) => c.documentAnchorId === anchorId);
    return idx !== -1 && idx < revealedCount;
  };

  const clauseRowStyle = (anchorId: string): React.CSSProperties => {
    const clause = getClauseByAnchor(anchorId);
    if (!clause) return {};
    const revealed = isHighlighted(anchorId);
    const isActive = activeClauseId === clause.id;
    if (!revealed && !isActive) return {};
    return {
      backgroundColor: clause.bgTint,
      boxShadow: isActive ? `inset 0 0 0 2px ${clause.color}` : `inset 4px 0 0 ${clause.color}`,
      borderRadius: '10px',
    };
  };

  const activeMonitorSteps =
    monitorFlow === 'success'
      ? [
          { label: 'Cover issued', detail: 'Certificate created with annual cycle.' },
          { label: 'Renewal approaching', detail: 'Opt-in alert sent 10 days before debit.' },
          { label: 'Payment successful', detail: 'Debit confirmed via bank records.' },
          { label: 'Renewal verified', detail: 'Protection stays active next year.' },
        ]
      : [
          { label: 'Payment missed', detail: 'Scheduled debit bounced (low balance).' },
          { label: 'Customer notified', detail: 'Instant SMS/WhatsApp reminder sent.' },
          { label: 'Verify with insurer', detail: 'Check grace window & policy status.' },
          { label: 'Status updated', detail: 'Reflects exact insurer contract terms.' },
        ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl sm:text-[36px] font-bold text-[#08275E] tracking-tight leading-tight">
            {language === 'hi' ? 'पॉलिसी एक्स-रे' : 'Policy X-Ray'}
          </h1>
          <p className="text-[15px] text-[#64748B] mt-1">
            Turn dense insurance certificates into plain-language insights in one scan.
          </p>
        </div>

        <button
          type="button"
          onClick={handleRunXRay}
          disabled={scanning}
          className="h-11 px-6 rounded-xl bg-[#014C90] hover:bg-[#08275E] text-white text-[14px] font-bold flex items-center gap-2 transition-colors cursor-pointer disabled:opacity-70"
        >
          <ScanLine className="w-4 h-4" />
          {scanning ? 'Scanning Document…' : 'Run Policy X-Ray'}
        </button>
      </div>

      {/* Policy Tabs */}
      <div className="flex flex-wrap items-center gap-2 bg-white p-1.5 rounded-2xl shadow-xs border border-[#E6EDF3] w-fit">
        {(['pmjjby', 'termB', 'termC'] as const).map((id) => {
          const p = DEMO_POLICIES[id];
          const active = selectedPolicyId === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => {
                soundEngine.buttonConfirm();
                setSelectedPolicyId(id);
              }}
              className={`px-4 py-2 rounded-xl text-[13px] font-bold transition-all cursor-pointer whitespace-nowrap ${
                active ? 'bg-[#08275E] text-white' : 'text-[#475569] hover:bg-[#F5F8FB]'
              }`}
            >
              {p.tabLabel}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
        {/* Document Viewer (7 cols) */}
        <div className="xl:col-span-7 relative fintech-card overflow-hidden">
          {scanning && (
            <motion.div
              initial={{ top: '0%' }}
              animate={{ top: '96%' }}
              transition={{ duration: 1.9, ease: 'linear' }}
              className="absolute left-0 right-0 z-20 h-1.5 bg-[#00A9E0] pointer-events-none"
              style={{ boxShadow: '0 0 28px 8px rgba(0, 169, 224, 0.45)' }}
            />
          )}

          <div
            className={`px-6 py-3 text-[12px] font-bold flex items-center justify-between ${
              policy.statusTone === 'positive'
                ? 'bg-[#ECFDF5] text-[#168453]'
                : policy.statusTone === 'magenta'
                ? 'bg-[#FDF2F7] text-[#B00061]'
                : 'bg-[#FFFBEB] text-[#92400E]'
            }`}
          >
            <span>{policy.badgeText}</span>
            <span className="flex items-center gap-1 whitespace-nowrap">
              <Lock className="w-3.5 h-3.5" />
              Redacted
            </span>
          </div>

          <div className="p-6 sm:p-7 space-y-6 text-[13.5px]">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#E6EDF3]">
              <div>
                <p className="text-[11.5px] font-bold text-[#014C90] uppercase tracking-wider">
                  SBI Life Insurance Company Limited
                </p>
                <h2 className="text-[20px] font-bold text-[#08275E] mt-0.5">{policy.title}</h2>
                <p className="text-[12.5px] text-[#64748B]">{policy.subtitle}</p>
              </div>
              <span className="text-[12px] font-bold text-[#08275E] bg-[#F2F6FA] px-3 py-1.5 rounded-lg">
                COI Demo Copy
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 bg-[#F8FAFC] rounded-2xl p-4">
              <dl className="space-y-1.5 text-[12.5px]">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#64748B] pb-1">Member Details</p>
                <div className="flex justify-between"><dt className="text-[#64748B]">Name</dt><dd className="font-mono text-[#08275E]">{REDACTED}</dd></div>
                <div className="flex justify-between"><dt className="text-[#64748B]">DOB / Mobile</dt><dd className="font-mono text-[#08275E]">{REDACTED}</dd></div>
                <div className="flex justify-between"><dt className="text-[#64748B]">Aadhaar</dt><dd className="font-mono text-[#08275E]">{REDACTED}</dd></div>
                <div className="flex justify-between"><dt className="text-[#64748B]">Nominee</dt><dd className="font-mono text-[#08275E]">{REDACTED}</dd></div>
              </dl>
              <dl className="space-y-1.5 text-[12.5px]">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#64748B] pb-1">Bank &amp; Policy</p>
                <div className="flex justify-between"><dt className="text-[#64748B]">Insurer</dt><dd className="font-semibold text-[#08275E]">SBI Life</dd></div>
                <div className="flex justify-between"><dt className="text-[#64748B]">Bank</dt><dd className="font-semibold text-[#08275E]">State Bank of India</dd></div>
                <div className="flex justify-between"><dt className="text-[#64748B]">Account No.</dt><dd className="font-mono text-[#08275E]">{REDACTED}</dd></div>
                <div className="flex justify-between"><dt className="text-[#64748B]">Address</dt><dd className="font-mono text-[#08275E]">{REDACTED_LONG.slice(0, 12)}</dd></div>
              </dl>
            </div>

            <div className="space-y-2">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#64748B] px-1">
                Highlighted Coverage Clauses (Click to Inspect)
              </p>

              <div className="space-y-1.5">
                <div className="flex justify-between items-center px-4 py-2.5 text-[13px] rounded-xl bg-[#F8FAFC]">
                  <span className="text-[#475569]">Date of commencement</span>
                  <span className="font-bold tabular-nums text-[#08275E]">{policy.commencement}</span>
                </div>

                {[
                  { id: 'cov', anchor: 'clause-sum-assured', label: 'Sum assured (Death benefit)', value: policy.sumAssured, color: '#014C90' },
                  { id: 'prem', anchor: 'clause-premium', label: policy.id === 'pmjjby' ? 'Historical premium paid' : 'Illustrative annual premium', value: policy.premium, color: '#771065' },
                  { id: 'cont', anchor: 'clause-end-date', label: 'Cover end date', value: policy.endDate, color: '#B00061' },
                  { id: 'verify', anchor: 'clause-renewal', label: 'Annual renewal & status', value: `${policy.renewalDate} · ${policy.statusLabel}`, color: '#08275E' },
                  { id: 'lien', anchor: 'clause-lien', label: 'Lien / exclusion note', value: policy.lienNote, color: '#92400E' },
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveClauseId(item.id)}
                    style={clauseRowStyle(item.anchor)}
                    className="w-full flex justify-between items-center gap-4 px-4 py-3 text-[13px] rounded-xl bg-[#F8FAFC] hover:bg-[#F0F6FC] transition-all cursor-pointer text-left"
                  >
                    <span className="font-semibold text-[#162135]">{item.label}</span>
                    <span className="font-extrabold tabular-nums text-right" style={{ color: item.color }}>
                      {item.value}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <p className="text-[11.5px] text-[#64748B] bg-[#F5F8FB] rounded-xl px-4 py-3">
              {policy.isHistoricalRedacted
                ? 'Historical, redacted demonstration certificate. Expired on 31 May 2025 — does not confirm active cover today.'
                : 'Fictional simulation example only. Premium is illustrative and not an actual SBI Life quotation.'}
            </p>
          </div>
        </div>

        {/* Right Policy Compass & Monitoring Panel (5 cols) */}
        <div className="xl:col-span-5 space-y-5">
          <div className="fintech-card p-6 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Compass className="w-5 h-5 text-[#014C90]" />
                <h2 className="text-[17px] font-bold text-[#08275E]">Policy Compass</h2>
              </div>
              <button
                type="button"
                onClick={() => {
                  soundEngine.buttonConfirm();
                  setSimpleLanguageMode(!simpleLanguageMode);
                }}
                className="text-[12px] font-bold text-[#014C90] bg-[#EBF4FB] px-3 py-1.5 rounded-lg flex items-center gap-1 cursor-pointer"
              >
                <MessageSquareText className="w-3.5 h-3.5" />
                {simpleLanguageMode ? 'Technical' : 'Simple Words'}
              </button>
            </div>

            <div className="space-y-2.5">
              {policy.clauses.map((clause, idx) => {
                const isActive = activeClauseId === clause.id;
                const isRevealed = idx < revealedCount || revealedCount === 0;
                return (
                  <motion.button
                    key={clause.id}
                    type="button"
                    initial={false}
                    animate={{ opacity: isRevealed ? 1 : 0.45, x: isActive ? 4 : 0 }}
                    onClick={() => {
                      soundEngine.buttonConfirm();
                      setActiveClauseId(clause.id);
                      if (revealedCount < policy.clauses.length) setRevealedCount(policy.clauses.length);
                    }}
                    className="w-full text-left p-3.5 rounded-2xl border transition-all cursor-pointer"
                    style={{
                      borderColor: isActive ? clause.color : '#E6EDF3',
                      backgroundColor: isActive ? clause.bgTint : '#F8FAFC',
                    }}
                  >
                    <div className="flex items-start gap-3">
                      <div
                        className="w-9 h-9 rounded-full flex items-center justify-center shrink-0"
                        style={{ backgroundColor: clause.bgTint }}
                      >
                        {iconForCategory(clause.category, clause.color)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <span className="text-[11px] font-bold uppercase tracking-wider" style={{ color: clause.color }}>
                          {language === 'hi' ? clause.labelHi : clause.label}
                        </span>
                        <p className="text-[14.5px] font-bold text-[#08275E] tabular-nums">{clause.value}</p>
                        <p className={`text-[12.5px] text-[#475569] mt-0.5 leading-relaxed ${language === 'hi' && simpleLanguageMode ? 'font-hindi' : ''}`}>
                          {simpleLanguageMode ? (language === 'hi' ? clause.plainHi : clause.plainEn) : clause.detail}
                        </p>
                      </div>
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </div>

          <div className="fintech-card p-6 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-[16px] font-bold text-[#08275E]">Renewal Monitor</h3>
              <div className="flex p-1 rounded-xl bg-[#F2F6FA] text-[11.5px] font-bold">
                <button
                  type="button"
                  onClick={() => { setMonitorFlow('success'); setMonitorStep(0); }}
                  className={`px-3 py-1 rounded-lg cursor-pointer ${monitorFlow === 'success' ? 'bg-white text-[#168453] shadow-xs' : 'text-[#64748B]'}`}
                >
                  On-Time
                </button>
                <button
                  type="button"
                  onClick={() => { setMonitorFlow('missed'); setMonitorStep(0); }}
                  className={`px-3 py-1 rounded-lg cursor-pointer ${monitorFlow === 'missed' ? 'bg-white text-[#B00061] shadow-xs' : 'text-[#64748B]'}`}
                >
                  Missed
                </button>
              </div>
            </div>

            <div className="space-y-1.5">
              {activeMonitorSteps.map((step, i) => {
                const reached = i <= monitorStep;
                const col = monitorFlow === 'success' ? '#168453' : '#B00061';
                return (
                  <button
                    key={step.label}
                    type="button"
                    onClick={() => setMonitorStep(i)}
                    className="w-full text-left flex items-start gap-2.5 p-2 rounded-xl hover:bg-[#F5F8FB] cursor-pointer"
                  >
                    {reached ? (
                      <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" style={{ color: col }} />
                    ) : (
                      <span className="w-4 h-4 rounded-full border-2 border-[#CBD5E1] shrink-0 mt-0.5" />
                    )}
                    <div>
                      <p className="text-[13px] font-bold text-[#08275E] flex items-center gap-1">
                        {step.label}
                        {i < 3 && <ArrowRight className="w-3 h-3 text-[#94A3B8]" />}
                      </p>
                      <p className="text-[11.5px] text-[#64748B]">{step.detail}</p>
                    </div>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => {
                soundEngine.softNotification();
                setMonitorStep((s) => (s + 1) % 4);
              }}
              className="w-full h-10 rounded-xl bg-[#F0F6FC] hover:bg-[#DCEAF7] text-[13px] font-bold text-[#014C90] cursor-pointer"
            >
              {monitorStep === 3 ? 'Replay Monitoring Flow' : 'Next Step →'}
            </button>

            <div className="pt-3 border-t border-[#EEF2F6] space-y-2 text-[12px] text-[#475569]">
              <p className="font-bold text-[#08275E] flex items-center gap-1.5">
                <BellRing className="w-3.5 h-3.5 text-[#014C90]" />
                Opt-in Debit Reminders
              </p>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={alertsOptIn.preDebit} onChange={(e) => setAlertsOptIn((p) => ({ ...p, preDebit: e.target.checked }))} className="accent-[#014C90]" />
                10-day pre-debit alert
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={alertsOptIn.missedAlert} onChange={(e) => setAlertsOptIn((p) => ({ ...p, missedAlert: e.target.checked }))} className="accent-[#014C90]" />
                Missed debit instant notification
              </label>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
