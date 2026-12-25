import React, { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ShieldCheck,
  QrCode,
  Download,
  BookOpen,
  CheckCircle2,
  X,
  Ban,
  RefreshCw,
  Database,
  Lock,
  Network,
} from 'lucide-react';
import { TRANSLATIONS } from '../data/translations';
import { useAppStore, type LedgerEntry } from '../store/useAppStore';
import { sha256Hex, shortHash } from '../utils/crypto';
import { soundEngine } from '../utils/audio';
import { SignaturePad } from './SignaturePad';
import { BeneficiaryVenn } from './BeneficiaryVenn';
import { BeneficiaryPortal } from './BeneficiaryPortal';

const BLOCKCHAIN_STAGES = [
  '01 Consent recorded',
  '02 Consent record hashed (SHA-256)',
  '03 Access permission registered',
  '04 Non-transferable NFT credential generated',
  '05 Beneficiary QR pass issued',
];

export const SecondSignature: React.FC = () => {
  const {
    language,
    consentGiven,
    credentialIssued,
    credentialRevoked,
    nomineeAcknowledged,
    credentialId,
    credentialTimestamp,
    signatureDataUrl,
    ledger,
    setSignatureDataUrl,
    recordCredentialIssued,
    recordNomineeAcknowledgement,
    recordCredentialRevoked,
  } = useAppStore();
  const t = TRANSLATIONS[language];

  const [checks, setChecks] = useState({
    notify: consentGiven,
    discovery: consentGiven,
    nonTransferable: consentGiven,
  });
  const [formError, setFormError] = useState('');
  const [issuing, setIssuing] = useState(false);
  const [pipelineStep, setPipelineStep] = useState(credentialIssued ? 5 : 0);
  const [showLedger, setShowLedger] = useState(false);
  const [showMobilePortal, setShowMobilePortal] = useState(false);
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [qrRevealStep, setQrRevealStep] = useState(credentialIssued ? 3 : 0);

  const vennStage: 0 | 1 | 2 = nomineeAcknowledged
    ? 2
    : consentGiven && !credentialRevoked
    ? 1
    : 0;

  const qrPayload = (() => {
    const base =
      typeof window !== 'undefined' ? window.location.origin + window.location.pathname : 'https://demo.example';
    return `${base}?view=beneficiary&ref=${encodeURIComponent(credentialId)}`;
  })();

  useEffect(() => {
    let active = true;
    QRCode.toDataURL(qrPayload, {
      errorCorrectionLevel: 'M',
      margin: 2,
      width: 240,
      color: { dark: '#08275E', light: '#FFFFFF' },
    })
      .then((url) => {
        if (active) setQrDataUrl(url);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [qrPayload]);

  const handleGenerateCredential = async (isReissue = false) => {
    if (!isReissue) {
      if (!checks.notify || !checks.discovery || !checks.nonTransferable) {
        setFormError('Please check all three consent confirmations to proceed.');
        return;
      }
      if (!signatureDataUrl) {
        setFormError('Please draw a signature or click “Use Sample Signature”.');
        return;
      }
    }
    setFormError('');
    setIssuing(true);
    setPipelineStep(0);
    setQrRevealStep(0);
    soundEngine.blockchainPulse();

    const nextId = isReissue
      ? `DEMO-NFT-000${129 + ledger.length}`
      : credentialId;
    const ts = new Date().toISOString();
    const prevHash =
      ledger.length > 0
        ? ledger[ledger.length - 1].currentHash
        : '0000000000000000000000000000000000000000000000000000000000000000';

    const syntheticPayload = JSON.stringify({
      credentialRef: nextId,
      policyPseudonym: 'REF-HASH-2026-001',
      consentScope: 'DISCOVERY_ONLY_NON_TRANSFERABLE',
      timestamp: ts,
      previousHash: prevHash,
    });
    const currentHash = await sha256Hex(syntheticPayload);

    for (let i = 1; i <= 5; i++) {
      await new Promise((res) => window.setTimeout(res, 380));
      setPipelineStep(i);
      if (i === 2 || i === 4) soundEngine.blockchainPulse();
    }

    const entry: LedgerEntry = {
      blockNumber: 40821 + ledger.length,
      timestamp: ts,
      eventType: isReissue ? 'CREDENTIAL_REISSUED' : 'CREDENTIAL_ISSUED',
      summary: isReissue
        ? `Access credential ${nextId} reissued on simulated ledger.`
        : `Consent recorded & non-transferable credential ${nextId} issued.`,
      previousHash: prevHash,
      currentHash,
      transactionId: `TX-${currentHash.slice(0, 12).toUpperCase()}`,
      credentialRef: nextId,
      status: 'Active',
    };

    recordCredentialIssued(entry, ts, nextId);
    setIssuing(false);
    setQrRevealStep(1);
    window.setTimeout(() => setQrRevealStep(2), 260);
    window.setTimeout(() => setQrRevealStep(3), 560);
    soundEngine.credentialIssued();
  };

  const handleRevoke = async () => {
    const ts = new Date().toISOString();
    const prevHash =
      ledger.length > 0
        ? ledger[ledger.length - 1].currentHash
        : '0000000000000000000000000000000000000000000000000000000000000000';
    const currentHash = await sha256Hex(`REVOKE:${credentialId}:${ts}:${prevHash}`);
    recordCredentialRevoked({
      blockNumber: 40821 + ledger.length,
      timestamp: ts,
      eventType: 'CREDENTIAL_REVOKED',
      summary: `Credential ${credentialId} revoked by policyholder.`,
      previousHash: prevHash,
      currentHash,
      transactionId: `TX-${currentHash.slice(0, 12).toUpperCase()}`,
      credentialRef: credentialId,
      status: 'Revoked',
    });
    soundEngine.softNotification();
  };

  const handleNomineeAcknowledge = async () => {
    const ts = new Date().toISOString();
    const prevHash =
      ledger.length > 0
        ? ledger[ledger.length - 1].currentHash
        : '0000000000000000000000000000000000000000000000000000000000000000';
    const currentHash = await sha256Hex(`ACK:${credentialId}:${ts}:${prevHash}`);
    recordNomineeAcknowledgement({
      blockNumber: 40821 + ledger.length,
      timestamp: ts,
      eventType: 'NOMINEE_ACKNOWLEDGED',
      summary: `Nominee acknowledged policy awareness for ${credentialId}.`,
      previousHash: prevHash,
      currentHash,
      transactionId: `TX-${currentHash.slice(0, 12).toUpperCase()}`,
      credentialRef: credentialId,
      status: 'Verified',
    });
  };

  const handleDownloadCertificate = async () => {
    soundEngine.buttonConfirm();
    const canvas = document.createElement('canvas');
    canvas.width = 1200;
    canvas.height = 760;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // White background & institutional borders
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.strokeStyle = '#08275E';
    ctx.lineWidth = 6;
    ctx.strokeRect(28, 28, canvas.width - 56, canvas.height - 56);
    ctx.strokeStyle = '#014C90';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(42, 42, canvas.width - 84, canvas.height - 84);

    // Header band
    ctx.fillStyle = '#08275E';
    ctx.fillRect(42, 42, canvas.width - 84, 118);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 34px Arial, sans-serif';
    ctx.fillText('SBI Life | Beneficiary Access Pass', 84, 102);
    ctx.fillStyle = '#00A9E0';
    ctx.font = 'bold 16px Arial, sans-serif';
    ctx.fillText('SIMULATED PERMISSIONED LEDGER — CONCEPT PROTOTYPE', 84, 134);

    // Certificate Details
    ctx.fillStyle = '#162135';
    const fields: [string, string][] = [
      ['Credential ID', credentialId],
      ['Asset Type', 'Non-transferable access credential'],
      ['Network', 'Simulated permissioned ledger (No real chain broadcast)'],
      ['Issue Timestamp', credentialTimestamp ? new Date(credentialTimestamp).toUTCString() : 'Pending'],
      ['Consent Status', consentGiven ? 'Policyholder consent verified (demo)' : 'Pending'],
      ['Verification Status', credentialRevoked ? 'REVOKED' : nomineeAcknowledged ? 'Nominee Acknowledged' : 'Active in simulation'],
      ['Credential Validity', credentialRevoked ? 'Revoked by policyholder' : 'Valid until 31 Dec 2031 (Revocable)'],
    ];
    fields.forEach(([k, v], idx) => {
      const y = 230 + idx * 54;
      ctx.fillStyle = '#64748B';
      ctx.font = 'bold 14px Arial, sans-serif';
      ctx.fillText(k.toUpperCase(), 84, y);
      ctx.fillStyle = '#08275E';
      ctx.font = 'bold 20px Arial, sans-serif';
      ctx.fillText(v, 84, y + 26);
    });

    // Draw real scannable QR code on the right
    if (qrDataUrl) {
      await new Promise<void>((resolve) => {
        const img = new Image();
        img.onload = () => {
          ctx.fillStyle = '#F5F7FA';
          ctx.fillRect(838, 224, 276, 316);
          ctx.strokeStyle = '#C6D1DB';
          ctx.lineWidth = 2;
          ctx.strokeRect(838, 224, 276, 316);
          ctx.drawImage(img, 862, 248, 228, 228);
          ctx.fillStyle = '#475569';
          ctx.font = 'bold 12px Arial, sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText('OPAQUE DEMO REFERENCE QR', 976, 502);
          ctx.font = '11px Arial, sans-serif';
          ctx.fillText('Zero PII stored in QR code', 976, 520);
          ctx.textAlign = 'left';
          resolve();
        };
        img.src = qrDataUrl;
      });
    }

    // Diagonal prominent watermark
    ctx.save();
    ctx.translate(600, 410);
    ctx.rotate(-0.24);
    ctx.fillStyle = 'rgba(176, 0, 97, 0.14)';
    ctx.font = 'bold 42px Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('DEMONSTRATION ONLY — NOT A VALID INSURANCE DOCUMENT', 0, 0);
    ctx.restore();

    // Footer disclaimer
    ctx.fillStyle = '#B00061';
    ctx.font = 'bold 15px Arial, sans-serif';
    ctx.fillText('DEMONSTRATION ONLY — NOT A VALID INSURANCE DOCUMENT', 84, 678);
    ctx.fillStyle = '#64748B';
    ctx.font = '13px Arial, sans-serif';
    ctx.fillText(
      'Team Prompt!Please · Delhi Technological University · Concept prototype for SBI Life IdeationX 3.0',
      84,
      704
    );

    const a = document.createElement('a');
    a.href = canvas.toDataURL('image/png');
    a.download = `SBI-Life-Demo-Certificate-${credentialId}.png`;
    document.body.appendChild(a);
    a.click();
    a.remove();
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl sm:text-[36px] font-bold text-[#08275E] tracking-tight leading-tight">
            {t.secondSignature.title}
          </h1>
          <p className="text-[15px] text-[#64748B] mt-1">{t.secondSignature.subtitle}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => {
              soundEngine.buttonConfirm();
              setShowLedger(true);
            }}
            className="h-10 px-4 rounded-xl bg-white shadow-xs border border-[#E6EDF3] text-[13px] font-bold text-[#08275E] hover:bg-[#F5F8FB] flex items-center gap-1.5 cursor-pointer"
          >
            <BookOpen className="w-4 h-4 text-[#014C90]" />
            {t.secondSignature.viewLedger} ({ledger.length})
          </button>
          <button
            type="button"
            onClick={() => {
              soundEngine.qrScan();
              setShowMobilePortal(true);
            }}
            className="h-10 px-5 rounded-xl bg-[#771065] text-white text-[13px] font-bold hover:bg-[#5E0C50] flex items-center gap-1.5 cursor-pointer"
          >
            <QrCode className="w-4 h-4" />
            {t.secondSignature.simulateScan}
          </button>
        </div>
      </div>

      {/* Animated Venn Diagram */}
      <BeneficiaryVenn stage={vennStage} />

      {nomineeAcknowledged && (
        <div className="bg-[#ECFDF5] border border-[#A7F3D0] rounded-xl px-5 py-3 flex items-center justify-between text-xs font-bold text-[#168453]">
          <span className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4" />
            Beneficiary awareness confirmed. Policy discovery readiness recorded on the simulated ledger.
          </span>
          <span className="tabular-nums">{credentialId}</span>
        </div>
      )}

      {/* Three Stage Architecture: Consent / Blockchain / Certificate */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Stage 1: Policyholder Consent */}
        <div className="lg:col-span-5 border border-[#C6D1DB] rounded-xl bg-white p-6 space-y-5">
          <div className="flex items-center justify-between border-b border-[#EEF1F4] pb-3">
            <div>
              <p className="text-[11px] font-bold text-[#014C90] uppercase tracking-wider">Stage 1</p>
              <h2 className="text-base font-extrabold text-[#08275E]">Policyholder Consent</h2>
            </div>
            <ShieldCheck className="w-5 h-5 text-[#014C90]" />
          </div>

          <dl className="grid grid-cols-2 gap-3 bg-[#F5F7FA] border border-[#EEF1F4] rounded-lg p-3.5 text-xs">
            <div>
              <dt className="text-[#64748B]">Policyholder</dt>
              <dd className="font-bold text-[#08275E]">Ramesh Sharma</dd>
            </div>
            <div>
              <dt className="text-[#64748B]">Policy ID</dt>
              <dd className="font-mono font-bold text-[#014C90]">DEMO-SBI-2026-001</dd>
            </div>
            <div>
              <dt className="text-[#64748B]">Nominee</dt>
              <dd className="font-bold text-[#08275E]">Ananya Sharma</dd>
            </div>
            <div>
              <dt className="text-[#64748B]">Relationship · Cover</dt>
              <dd className="font-bold text-[#08275E]">Spouse · ₹50 lakh</dd>
            </div>
          </dl>

          <div className="space-y-2.5 text-xs text-[#162135]">
            <label className="flex items-start gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                checked={checks.notify}
                onChange={(e) => setChecks((p) => ({ ...p, notify: e.target.checked }))}
                className="mt-0.5 accent-[#014C90]"
              />
              <span>I consent to notifying my nominee.</span>
            </label>
            <label className="flex items-start gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                checked={checks.discovery}
                onChange={(e) => setChecks((p) => ({ ...p, discovery: e.target.checked }))}
                className="mt-0.5 accent-[#014C90]"
              />
              <span>I authorise limited policy discovery.</span>
            </label>
            <label className="flex items-start gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                checked={checks.nonTransferable}
                onChange={(e) => setChecks((p) => ({ ...p, nonTransferable: e.target.checked }))}
                className="mt-0.5 accent-[#014C90]"
              />
              <span>I understand the credential does not transfer ownership.</span>
            </label>
          </div>

          <SignaturePad value={signatureDataUrl} onChange={setSignatureDataUrl} />

          {formError && (
            <p className="text-xs font-semibold text-[#B00061]">{formError}</p>
          )}

          <button
            type="button"
            onClick={() => void handleGenerateCredential(false)}
            disabled={issuing}
            className="w-full h-11 rounded-lg bg-[#014C90] text-white text-sm font-bold hover:bg-[#08275E] disabled:opacity-70 transition-colors cursor-pointer"
          >
            {issuing
              ? 'Hashing & Issuing Credential…'
              : credentialIssued && !credentialRevoked
              ? 'Re-run Issuance Simulation'
              : t.secondSignature.generateBtn}
          </button>

          {/* On-Chain vs Off-Chain Architecture */}
          <div className="pt-4 border-t border-[#EEF1F4] grid grid-cols-2 gap-3 text-[11px]">
            <div className="p-3 rounded-lg bg-[#EBF4FB] border border-[#014C90]/20 space-y-1">
              <p className="font-extrabold text-[#08275E] flex items-center gap-1">
                <Database className="w-3 h-3 text-[#014C90]" />
                ON-CHAIN (Zero PII)
              </p>
              <ul className="text-[#475569] space-y-0.5">
                <li>• Pseudonymous ref</li>
                <li>• Consent SHA-256 hash</li>
                <li>• Timestamp</li>
                <li>• Credential status</li>
              </ul>
            </div>
            <div className="p-3 rounded-lg bg-[#F5F7FA] border border-[#C6D1DB] space-y-1">
              <p className="font-extrabold text-[#08275E] flex items-center gap-1">
                <Lock className="w-3 h-3 text-[#771065]" />
                OFF-CHAIN (Vault)
              </p>
              <ul className="text-[#475569] space-y-0.5">
                <li>• Policy documents</li>
                <li>• Personal identifiers</li>
                <li>• Nominee details</li>
                <li>• Claim records</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Stage 2 + 3: Blockchain Pipeline & Digital Beneficiary Certificate */}
        <div className="lg:col-span-7 space-y-6">
          {/* Simulated Permissioned Blockchain Pipeline */}
          <div className="border border-[#C6D1DB] rounded-xl bg-white p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#EEF1F4] pb-3">
              <div>
                <p className="text-[11px] font-bold text-[#771065] uppercase tracking-wider">
                  Stage 2 · Simulated Permissioned Blockchain
                </p>
                <h2 className="text-base font-extrabold text-[#08275E]">
                  Verification &amp; Issuance Pipeline
                </h2>
              </div>
              <div className="flex items-center gap-1.5 text-[11px] text-[#475569]">
                <Network className="w-3.5 h-3.5 text-[#014C90]" />
                3 Permissioned Nodes · Web Crypto SHA-256
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-5 gap-2.5">
              {BLOCKCHAIN_STAGES.map((stageLabel, i) => {
                const done = pipelineStep > i;
                return (
                  <div
                    key={stageLabel}
                    className={`p-3 rounded-lg border text-[11px] font-semibold transition-all ${
                      done
                        ? 'bg-[#EBF4FB] border-[#014C90] text-[#08275E]'
                        : 'bg-[#F5F7FA] border-[#E2E8F0] text-[#64748B]'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-mono text-[10px] font-bold">0{i + 1}</span>
                      {done && <CheckCircle2 className="w-3.5 h-3.5 text-[#168453]" />}
                    </div>
                    <span className="leading-snug block">{stageLabel.slice(3)}</span>
                  </div>
                );
              })}
            </div>

            {ledger.length > 0 && (
              <div className="bg-[#08275E] text-white rounded-lg p-4 grid grid-cols-1 sm:grid-cols-3 gap-3 text-[11px]">
                <div>
                  <p className="text-white/60">Latest Block</p>
                  <p className="font-mono font-bold text-[#00A9E0]">
                    #{ledger[ledger.length - 1].blockNumber}
                  </p>
                </div>
                <div>
                  <p className="text-white/60">SHA-256 Hash</p>
                  <p className="font-mono font-semibold">
                    {shortHash(ledger[ledger.length - 1].currentHash, 12, 8)}
                  </p>
                </div>
                <div>
                  <p className="text-white/60">Previous Hash</p>
                  <p className="font-mono text-white/85">
                    {shortHash(ledger[ledger.length - 1].previousHash, 10, 6)}
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Institutional NFT Access Pass Certificate */}
          <div className="certificate-pattern border-2 border-[#08275E] rounded-xl p-6 paper-shadow space-y-5 relative overflow-hidden">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#C6D1DB] pb-4">
              <div>
                <p className="text-[11px] font-extrabold text-[#771065] uppercase tracking-wider">
                  Stage 3 · Non-Transferable Digital Credential
                </p>
                <h3 className="text-xl font-extrabold text-[#08275E] mt-0.5">
                  SBI Life | Beneficiary Access Pass
                </h3>
                <p className="text-xs text-[#475569]">
                  Opaque policy discovery credential · Simulated permissioned ledger
                </p>
              </div>
              <div
                className={`px-3 py-1.5 rounded-md text-xs font-extrabold border ${
                  credentialRevoked
                    ? 'bg-[#FDF2F7] text-[#B00061] border-[#FBCFE8]'
                    : credentialIssued
                    ? 'bg-[#ECFDF5] text-[#168453] border-[#A7F3D0]'
                    : 'bg-[#EEF1F4] text-[#475569] border-[#C6D1DB]'
                }`}
              >
                {credentialRevoked
                  ? 'Revoked'
                  : credentialIssued
                  ? 'Verified (Simulation)'
                  : 'Ready to Issue'}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
              <dl className="sm:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div>
                  <dt className="text-[#64748B]">Credential ID</dt>
                  <dd className="font-mono font-extrabold text-[#08275E] text-sm">{credentialId}</dd>
                </div>
                <div>
                  <dt className="text-[#64748B]">Asset Type</dt>
                  <dd className="font-bold text-[#162135]">Non-transferable access pass</dd>
                </div>
                <div>
                  <dt className="text-[#64748B]">Network</dt>
                  <dd className="font-semibold text-[#162135]">Simulated permissioned ledger</dd>
                </div>
                <div>
                  <dt className="text-[#64748B]">Consent Status</dt>
                  <dd className="font-semibold text-[#162135]">
                    {consentGiven ? 'Signed in simulation' : 'Awaiting consent'}
                  </dd>
                </div>
                <div>
                  <dt className="text-[#64748B]">Issue Timestamp</dt>
                  <dd className="font-mono text-[11px] text-[#475569]">
                    {credentialTimestamp
                      ? new Date(credentialTimestamp).toLocaleString('en-IN')
                      : 'Not issued yet'}
                  </dd>
                </div>
                <div>
                  <dt className="text-[#64748B]">Validity</dt>
                  <dd className="font-semibold text-[#162135]">
                    {credentialRevoked ? 'Revoked' : 'Until 31 Dec 2031 (Revocable)'}
                  </dd>
                </div>
              </dl>

              {/* Dynamic Scannable QR Code */}
              <div className="sm:col-span-5 flex flex-col items-center gap-2">
                <div className="relative bg-white p-3 rounded-lg border border-[#C6D1DB] shadow-xs">
                  {qrDataUrl ? (
                    <motion.img
                      initial={false}
                      animate={{
                        opacity: credentialRevoked ? 0.25 : 1,
                        scale: qrRevealStep >= 2 ? 1 : 0.96,
                      }}
                      src={qrDataUrl}
                      alt="Scannable opaque demonstration beneficiary QR pass"
                      className="w-36 h-36 block"
                    />
                  ) : (
                    <div className="w-36 h-36 bg-[#EEF1F4] flex items-center justify-center text-xs text-[#64748B]">
                      QR Pass
                    </div>
                  )}
                  {credentialRevoked && (
                    <span className="absolute inset-0 flex items-center justify-center text-xs font-extrabold text-[#B00061] uppercase">
                      Revoked
                    </span>
                  )}
                </div>
                <p className="text-[10.5px] text-center text-[#64748B] leading-tight">
                  Encodes only opaque demo URL reference — zero Aadhaar, policy #, or bank data.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 pt-3 border-t border-[#C6D1DB]">
              <button
                type="button"
                onClick={handleDownloadCertificate}
                className="h-9 px-4 rounded-lg bg-[#08275E] text-white text-xs font-bold hover:bg-[#014C90] flex items-center gap-1.5 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                {t.secondSignature.downloadCert}
              </button>
              <button
                type="button"
                onClick={() => {
                  soundEngine.qrScan();
                  setShowMobilePortal(true);
                }}
                className="h-9 px-4 rounded-lg bg-[#B00061] text-white text-xs font-bold hover:bg-[#8E004E] flex items-center gap-1.5 cursor-pointer"
              >
                <QrCode className="w-3.5 h-3.5" />
                {t.secondSignature.simulateScan}
              </button>
              {credentialIssued && !credentialRevoked && (
                <button
                  type="button"
                  onClick={() => void handleRevoke()}
                  className="h-9 px-3.5 rounded-lg border border-[#B00061] text-[#B00061] text-xs font-bold hover:bg-[#FDF2F7] flex items-center gap-1.5 cursor-pointer"
                >
                  <Ban className="w-3.5 h-3.5" />
                  Revoke Credential
                </button>
              )}
              {credentialRevoked && (
                <button
                  type="button"
                  onClick={() => void handleGenerateCredential(true)}
                  className="h-9 px-3.5 rounded-lg border border-[#014C90] text-[#014C90] text-xs font-bold hover:bg-[#EBF4FB] flex items-center gap-1.5 cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  Reissue Credential
                </button>
              )}
            </div>

            <p className="text-[10.5px] font-semibold text-[#B00061]">
              DEMONSTRATION ONLY — NOT A VALID INSURANCE DOCUMENT. No real blockchain transaction has been broadcast.
            </p>
          </div>
        </div>
      </div>

      {/* Ledger Modal */}
      <AnimatePresence>
        {showLedger && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#08275E]/60 backdrop-blur-xs flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.96, y: 12 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.96, y: 12 }}
              className="bg-white rounded-xl border border-[#C6D1DB] max-w-3xl w-full max-h-[82vh] overflow-hidden flex flex-col shadow-2xl"
            >
              <div className="bg-[#08275E] text-white px-6 py-4 flex items-center justify-between">
                <div>
                  <h3 className="text-base font-extrabold">Simulated Permissioned Ledger</h3>
                  <p className="text-xs text-white/75">
                    Transaction history with SHA-256 hash chaining — zero personal data stored on-chain.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowLedger(false)}
                  className="h-8 w-8 rounded-lg hover:bg-white/15 flex items-center justify-center cursor-pointer"
                  aria-label="Close ledger"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="p-6 overflow-y-auto space-y-3">
                {ledger.length === 0 ? (
                  <p className="text-sm text-[#475569] text-center py-8">
                    No simulated ledger events recorded yet. Sign consent and click “Generate Beneficiary Credential” to mint the first block.
                  </p>
                ) : (
                  ledger.map((entry) => (
                    <div key={entry.blockNumber} className="border border-[#C6D1DB] rounded-lg p-4 bg-[#F5F7FA] space-y-1.5 text-xs">
                      <div className="flex items-center justify-between">
                        <span className="font-mono font-bold text-[#014C90]">
                          Block #{entry.blockNumber} · {entry.eventType}
                        </span>
                        <span
                          className={`font-bold ${
                            entry.status === 'Revoked' ? 'text-[#B00061]' : 'text-[#168453]'
                          }`}
                        >
                          {entry.status}
                        </span>
                      </div>
                      <p className="text-[#162135] font-medium">{entry.summary}</p>
                      <div className="font-mono text-[10.5px] text-[#64748B] flex flex-wrap gap-x-4">
                        <span>TX: {entry.transactionId}</span>
                        <span>Prev: {shortHash(entry.previousHash, 8, 6)}</span>
                        <span>Hash: {shortHash(entry.currentHash, 10, 6)}</span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Beneficiary Portal Modal */}
      <AnimatePresence>
        {showMobilePortal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#08275E]/65 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
          >
            <div className="relative">
              <button
                type="button"
                onClick={() => setShowMobilePortal(false)}
                className="absolute -top-3 -right-3 z-10 h-9 w-9 rounded-full bg-white text-[#08275E] border border-[#C6D1DB] shadow-md flex items-center justify-center cursor-pointer"
                aria-label="Close mobile beneficiary portal"
              >
                <X className="w-4 h-4" />
              </button>
              <BeneficiaryPortal
                credentialId={credentialId}
                revoked={credentialRevoked}
                acknowledged={nomineeAcknowledged}
                onAcknowledge={() => void handleNomineeAcknowledge()}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
