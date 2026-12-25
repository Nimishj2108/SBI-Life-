import React, { useState } from 'react';
import { CheckCircle2, Download, ShieldCheck, Smartphone, ArrowLeft, FileText, Lock } from 'lucide-react';
import { SYNTHETIC_BENEFICIARY_RECORDS } from '../data/demoData';
import { soundEngine } from '../utils/audio';

interface BeneficiaryPortalProps {
  credentialId: string;
  revoked?: boolean;
  onAcknowledge?: () => void;
  acknowledged?: boolean;
  onBackToApp?: () => void;
  standalone?: boolean;
}

export const BeneficiaryPortal: React.FC<BeneficiaryPortalProps> = ({
  credentialId,
  revoked = false,
  onAcknowledge,
  acknowledged = false,
  onBackToApp,
  standalone = false,
}) => {
  const record =
    SYNTHETIC_BENEFICIARY_RECORDS[credentialId] ??
    SYNTHETIC_BENEFICIARY_RECORDS['DEMO-NFT-000128'];

  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [otpInput, setOtpInput] = useState('');
  const [otpError, setOtpError] = useState('');
  const [localAck, setLocalAck] = useState(acknowledged);

  const handleDownloadChecklist = () => {
    soundEngine.buttonConfirm();
    const lines = [
      'SBI LIFE | BENEFICIARY CLAIM ASSISTANCE CHECKLIST (ILLUSTRATIVE DEMO)',
      '====================================================================',
      'DEMONSTRATION ONLY — NOT A VALID INSURANCE DOCUMENT',
      '',
      `Credential Reference : ${credentialId || record.credentialId}`,
      `Policy Reference     : ${record.policyId}`,
      `Insurer              : ${record.insurerName}`,
      `Nominee (Simulation) : ${record.nomineeName} (${record.relationship})`,
      `Helpline Placeholder : ${record.insurerHelpline}`,
      '',
      'REQUIRED DOCUMENTS (Subject to insurer terms & verification):',
      '[ ] Official Death Certificate issued by competent municipal authority',
      '[ ] Completed Life Insurance Claim Form',
      '[ ] Identity Documentation of Nominee (PAN / Passport / Voter ID / Aadhaar)',
      '[ ] Bank Account Proof (Cancelled cheque or passbook front page)',
      '[ ] Policy Certificate / Reference copy (if available)',
      '[ ] Additional documents as may be requested by the insurer during verification',
      '',
      'NOTICE: This QR credential is strictly for policy discovery and guidance.',
      'It does not establish legal entitlement or guarantee claim approval.',
    ];
    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `SBI-Life-Claim-Checklist-${record.credentialId}.txt`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  const handleVerifyOtp = () => {
    if (otpInput.trim() === record.demoOtp) {
      setOtpError('');
      soundEngine.successChime();
      setStep(4);
    } else {
      setOtpError(`Enter the fictional demo OTP: ${record.demoOtp}`);
    }
  };

  const handleAck = () => {
    soundEngine.credentialIssued();
    setLocalAck(true);
    if (onAcknowledge) onAcknowledge();
  };

  const frameContent = (
    <div className="w-full max-w-[360px] mx-auto bg-white rounded-[28px] border-[8px] border-[#08275E] shadow-2xl overflow-hidden flex flex-col min-h-[580px]">
      {/* Mobile status notch */}
      <div className="bg-[#08275E] text-white px-5 pt-2.5 pb-3 flex items-center justify-between text-[11px]">
        <span className="font-semibold flex items-center gap-1">
          <Smartphone className="w-3 h-3 text-[#00A9E0]" />
          Beneficiary Portal
        </span>
        <span className="text-[#00A9E0] font-semibold">Demo</span>
      </div>

      {/* App Header */}
      <div className="bg-[#014C90] text-white px-5 py-4 space-y-1">
        <p className="text-[11px] font-semibold text-white/80 uppercase tracking-wider">
          SBI Life Beneficiary Portal
        </p>
        <h3 className="text-lg font-extrabold leading-tight">
          Welcome, {record.nomineeName.split(' ')[0]}.
        </h3>
        <p className="text-xs text-white/85 leading-snug">
          A policyholder has authorised you to discover an insurance policy.
        </p>
      </div>

      <div className="p-5 flex-1 flex flex-col justify-between gap-4 bg-[#F5F7FA]">
        {revoked ? (
          <div className="bg-white border border-[#FBCFE8] rounded-xl p-4 space-y-2 text-center my-auto">
            <Lock className="w-7 h-7 text-[#B00061] mx-auto" />
            <h4 className="text-sm font-extrabold text-[#B00061]">Credential Revoked</h4>
            <p className="text-xs text-[#475569] leading-relaxed">
              The policyholder has revoked access reference <strong>{credentialId}</strong> on the simulated ledger. No policy details are displayed.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {/* Step progress indicator */}
            <div className="grid grid-cols-4 gap-1.5 text-center">
              {[
                { n: 1, label: 'Located' },
                { n: 2, label: 'Identity' },
                { n: 3, label: 'OTP' },
                { n: 4, label: 'Access' },
              ].map((item) => (
                <div key={item.n} className="space-y-1">
                  <div
                    className="h-1.5 rounded-full transition-colors"
                    style={{ backgroundColor: item.n <= step ? '#014C90' : '#C6D1DB' }}
                  />
                  <span
                    className={`text-[10px] font-bold ${
                      item.n <= step ? 'text-[#08275E]' : 'text-[#94A3B8]'
                    }`}
                  >
                    {item.label}
                  </span>
                </div>
              ))}
            </div>

            {step === 1 && (
              <div className="bg-white border border-[#C6D1DB] rounded-xl p-4 space-y-3">
                <div className="flex items-center gap-2 text-[#168453] font-bold text-xs">
                  <CheckCircle2 className="w-4 h-4" />
                  Step 1: Credential located
                </div>
                <dl className="text-xs space-y-1.5 text-[#475569]">
                  <div className="flex justify-between">
                    <dt>Access Ref</dt>
                    <dd className="font-mono font-bold text-[#08275E]">{credentialId || record.credentialId}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt>Network</dt>
                    <dd className="font-semibold text-[#162135]">Simulated Ledger</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt>PII inside QR</dt>
                    <dd className="font-semibold text-[#168453]">None (Opaque ID)</dd>
                  </div>
                </dl>
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.qrScan();
                    setStep(2);
                  }}
                  className="w-full h-9 rounded-lg bg-[#014C90] text-white text-xs font-bold hover:bg-[#08275E] cursor-pointer"
                >
                  Continue to Verify Identity
                </button>
              </div>
            )}

            {step === 2 && (
              <div className="bg-white border border-[#C6D1DB] rounded-xl p-4 space-y-3">
                <p className="text-xs font-bold text-[#08275E]">Step 2: Verify nominee identity</p>
                <p className="text-xs text-[#475569] leading-relaxed">
                  Confirm simulated nominee relationship to request a one-time verification code.
                </p>
                <div className="p-2.5 rounded-lg bg-[#EEF1F4] text-xs space-y-0.5">
                  <p className="font-bold text-[#08275E]">{record.nomineeName}</p>
                  <p className="text-[#475569]">Registered relation: {record.relationship}</p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.softNotification();
                    setStep(3);
                  }}
                  className="w-full h-9 rounded-lg bg-[#014C90] text-white text-xs font-bold hover:bg-[#08275E] cursor-pointer"
                >
                  Send Demonstration OTP
                </button>
              </div>
            )}

            {step === 3 && (
              <div className="bg-white border border-[#C6D1DB] rounded-xl p-4 space-y-3">
                <p className="text-xs font-bold text-[#08275E]">Step 3: Enter demonstration OTP</p>
                <div className="px-3 py-2 rounded-md bg-[#EBF4FB] border border-[#014C90]/30 text-[11px] text-[#08275E] flex items-center justify-between">
                  <span>Fictional Demo OTP:</span>
                  <strong className="font-mono text-sm tracking-widest">{record.demoOtp}</strong>
                </div>
                <input
                  type="text"
                  maxLength={6}
                  value={otpInput}
                  onChange={(e) => setOtpInput(e.target.value)}
                  placeholder="Enter 6-digit demo OTP"
                  className="w-full h-10 px-3 rounded-lg border border-[#C6D1DB] text-sm font-mono tracking-widest text-center text-[#08275E] bg-white"
                />
                {otpError && <p className="text-[11px] text-[#B00061] font-semibold">{otpError}</p>}
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setOtpInput(record.demoOtp)}
                    className="h-9 px-3 rounded-lg border border-[#C6D1DB] text-[11px] font-bold text-[#014C90] cursor-pointer whitespace-nowrap"
                  >
                    Auto-fill
                  </button>
                  <button
                    type="button"
                    onClick={handleVerifyOtp}
                    className="flex-1 h-9 rounded-lg bg-[#014C90] text-white text-xs font-bold hover:bg-[#08275E] cursor-pointer"
                  >
                    Verify &amp; Unlock
                  </button>
                </div>
              </div>
            )}

            {step === 4 && (
              <div className="space-y-3">
                <div className="bg-white border border-[#A7F3D0] rounded-xl p-3.5 space-y-2">
                  <div className="flex items-center gap-1.5 text-xs font-extrabold text-[#168453]">
                    <ShieldCheck className="w-4 h-4" />
                    Step 4: Access authorised
                  </div>
                  <ul className="text-[11.5px] text-[#162135] space-y-1">
                    <li>✓ Policy located ({record.policyId})</li>
                    <li>✓ Nominee verified in simulation</li>
                    <li>✓ Insurer identified (SBI Life — Demo)</li>
                    <li>✓ Claim checklist available</li>
                  </ul>
                </div>

                <div className="bg-white border border-[#C6D1DB] rounded-xl p-3.5 space-y-2">
                  <p className="text-[11px] font-extrabold text-[#08275E] uppercase tracking-wider flex items-center gap-1.5">
                    <FileText className="w-3.5 h-3.5 text-[#014C90]" />
                    Claim Assistance Checklist
                  </p>
                  <dl className="text-[11px] space-y-1 text-[#475569]">
                    <div><dt className="inline font-semibold text-[#162135]">Policyholder: </dt><dd className="inline">{record.policyholderName}</dd></div>
                    <div><dt className="inline font-semibold text-[#162135]">Indicative Cover: </dt><dd className="inline font-bold text-[#014C90]">{record.existingCover}</dd></div>
                    <div><dt className="inline font-semibold text-[#162135]">Helpline: </dt><dd className="inline">{record.insurerHelpline}</dd></div>
                  </dl>
                  <ul className="text-[10.5px] text-[#475569] space-y-0.5 pt-1 border-t border-[#EEF1F4]">
                    <li>• Death certificate requirement</li>
                    <li>• Official claim form</li>
                    <li>• Identity documentation</li>
                    <li>• Bank proof (cancelled cheque / passbook)</li>
                    <li>• Additional documents per insurer rules</li>
                  </ul>
                  <button
                    type="button"
                    onClick={handleDownloadChecklist}
                    className="w-full h-8 rounded-md border border-[#014C90] text-[#014C90] text-[11px] font-bold hover:bg-[#F5F7FA] flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Download Illustrative Checklist
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleAck}
                  disabled={localAck}
                  className={`w-full h-10 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                    localAck
                      ? 'bg-[#168453] text-white'
                      : 'bg-[#771065] text-white hover:bg-[#5E0C50]'
                  }`}
                >
                  {localAck ? '✓ Policy Awareness Confirmed' : 'Acknowledge Policy Awareness'}
                </button>
              </div>
            )}
          </div>
        )}

        <p className="text-[10px] text-[#64748B] leading-snug text-center border-t border-[#E2E8F0] pt-2.5">
          This QR credential is for policy discovery and guidance only. It does not establish legal entitlement or guarantee claim approval.
        </p>
      </div>
    </div>
  );

  if (standalone) {
    return (
      <div className="min-h-screen bg-[#F5F7FA] px-4 py-8 flex flex-col items-center justify-center gap-6">
        {onBackToApp && (
          <button
            type="button"
            onClick={onBackToApp}
            className="text-xs font-bold text-[#014C90] hover:text-[#08275E] flex items-center gap-1.5 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            Return to Protection Compass
          </button>
        )}
        {frameContent}
        <p className="text-[11px] text-[#64748B] text-center max-w-md">
          Concept Prototype · Team Prompt!Please (Delhi Technological University) · Cross-device synthetic demonstration record resolved independently of browser storage.
        </p>
      </div>
    );
  }

  return frameContent;
};
