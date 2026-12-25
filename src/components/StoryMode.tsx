import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  RotateCcw,
  Maximize2,
  Minimize2,
  EyeOff,
  Eye,
  X,
  Video,
  Volume2,
  VolumeX,
  ShieldCheck,
  CheckCircle2,
} from 'lucide-react';
import { INDUSTRY_DATA, STORY_SEGMENTS } from '../data/demoData';
import { BrandMark } from './BrandMark';
import { IndianFamilyIllustration, BeneficiaryGapScene } from './Illustrations';
import { WaffleChart } from './WaffleChart';
import { IcebergVisual } from './IcebergVisual';
import { BeneficiaryVenn } from './BeneficiaryVenn';
import { easeOutCubic, progressBetween } from '../utils/format';
import { soundEngine } from '../utils/audio';

interface StoryModeProps {
  recordMode?: boolean;
  onExit: () => void;
}

export const StoryMode: React.FC<StoryModeProps> = ({ recordMode = false, onExit }) => {
  // Default FAST mode (2.5x snappy speed = 48 seconds!) so it feels energetic and never sluggish; toggleable to 1x (120s)
  const [speed, setSpeed] = useState<1 | 2.5>(recordMode ? 1 : 2.5);
  const [elapsed, setElapsed] = useState(0); // logical timeline 0..120
  const [isPlaying, setIsPlaying] = useState(!recordMode); // AUTO-STARTS immediately!
  const [muted, setMuted] = useState(soundEngine.isMuted());
  const [countdown, setCountdown] = useState<number | null>(recordMode ? 3 : null);
  const [controlsHidden, setControlsHidden] = useState(recordMode);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [recordingActive, setRecordingActive] = useState(false);
  const [recordNotice, setRecordNotice] = useState('');

  const rafRef = useRef<number | null>(null);
  const lastFrameRef = useRef<number | null>(null);
  const lastSegmentRef = useRef<number>(-1);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const STORY_TOTAL = 120;

  const activeSegment =
    STORY_SEGMENTS.find((s) => elapsed >= s.start && elapsed < s.end) ??
    STORY_SEGMENTS[STORY_SEGMENTS.length - 1];

  // Auto-play initial welcome audio cue
  useEffect(() => {
    if (!recordMode && !muted) {
      soundEngine.welcomeChime();
    }
  }, []);

  // Pre-roll 3s countdown in record mode
  useEffect(() => {
    if (countdown === null) return;
    if (countdown <= 0) {
      setCountdown(null);
      setElapsed(0);
      setIsPlaying(true);
      soundEngine.welcomeChime();
      return;
    }
    const timer = window.setTimeout(() => setCountdown((c) => (c !== null ? c - 1 : null)), 1000);
    return () => window.clearTimeout(timer);
  }, [countdown]);

  // Single master rAF clock scaled by speed
  useEffect(() => {
    if (!isPlaying) {
      lastFrameRef.current = null;
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      return;
    }

    const tick = (now: number) => {
      if (lastFrameRef.current === null) lastFrameRef.current = now;
      const deltaSec = ((now - lastFrameRef.current) / 1000) * speed;
      lastFrameRef.current = now;

      setElapsed((prev) => {
        const next = Math.min(STORY_TOTAL, prev + deltaSec);
        if (next >= STORY_TOTAL) setIsPlaying(false);
        return next;
      });
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [isPlaying, speed]);

  // Rich rhythmic subtle audio cues on EVERY scene transition
  useEffect(() => {
    if (!isPlaying || muted) return;
    if (activeSegment.id !== lastSegmentRef.current) {
      lastSegmentRef.current = activeSegment.id;
      const s = activeSegment.id;
      if (s === 0) soundEngine.welcomeChime();
      else if (s === 1 || s === 7) soundEngine.softNotification();
      else if (s === 12) soundEngine.paperScan();
      else if (s === 16) soundEngine.blockchainPulse();
      else if (s === 17) soundEngine.qrScan();
      else if (s === 20) soundEngine.successChime();
      else soundEngine.counterTick();
    }
  }, [activeSegment.id, isPlaying, muted]);

  const jumpToSegment = useCallback((idx: number) => {
    const safeIdx = Math.max(0, Math.min(STORY_SEGMENTS.length - 1, idx));
    setElapsed(STORY_SEGMENTS[safeIdx].start);
    lastSegmentRef.current = safeIdx;
    soundEngine.buttonConfirm();
  }, []);

  const handleRestart = () => {
    setElapsed(0);
    lastSegmentRef.current = -1;
    if (recordMode) {
      setIsPlaying(false);
      setCountdown(3);
    } else {
      setIsPlaying(true);
      soundEngine.welcomeChime();
    }
  };

  const toggleMute = () => {
    const next = !muted;
    setMuted(next);
    soundEngine.setMuted(next);
  };

  const handleToggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement && containerRef.current) {
        await containerRef.current.requestFullscreen();
        setIsFullscreen(true);
      } else if (document.fullscreenElement) {
        await document.exitFullscreen();
        setIsFullscreen(false);
      }
    } catch {
      // Safe fallback
    }
  };

  const handleExportDemo = async () => {
    setRecordNotice('');
    if (!navigator.mediaDevices?.getDisplayMedia || typeof MediaRecorder === 'undefined') {
      setRecordNotice('Use the local recording command in README.md to export 1080p MP4.');
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getDisplayMedia({ video: { frameRate: 30 }, audio: true });
      const mimeType = MediaRecorder.isTypeSupported('video/webm;codecs=vp9') ? 'video/webm;codecs=vp9' : 'video/webm';
      const recorder = new MediaRecorder(stream, { mimeType });
      const chunks: BlobPart[] = [];
      recorder.ondataavailable = (ev) => { if (ev.data.size > 0) chunks.push(ev.data); };
      recorder.onstop = () => {
        const blob = new Blob(chunks, { type: mimeType });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'SBI-Life-Protection-Compass-Story.webm';
        document.body.appendChild(a);
        a.click();
        a.remove();
        URL.revokeObjectURL(url);
        setRecordingActive(false);
      };
      recorder.start();
      setRecordingActive(true);
      setElapsed(0);
      setIsPlaying(true);
      stream.getVideoTracks()[0].addEventListener('ended', () => {
        if (recorder.state !== 'inactive') recorder.stop();
      });
    } catch {
      setRecordNotice('Screen capture cancelled.');
    }
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === ' ') { e.preventDefault(); setIsPlaying((p) => !p); }
      else if (e.key === 'ArrowRight') jumpToSegment(activeSegment.id + 1);
      else if (e.key === 'ArrowLeft') jumpToSegment(activeSegment.id - 1);
      else if (e.key.toLowerCase() === 'r') handleRestart();
      else if (e.key.toLowerCase() === 'h') setControlsHidden((v) => !v);
      else if (e.key === 'Escape' && !recordMode) onExit();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeSegment.id, jumpToSegment, onExit, recordMode]);

  const formatTime = (sec: number) => {
    const clamped = Math.max(0, Math.min(STORY_TOTAL, sec));
    return `${String(Math.floor(clamped / 60)).padStart(2, '0')}:${String(Math.floor(clamped % 60)).padStart(2, '0')}`;
  };

  const renderScene = () => {
    const seg = activeSegment.id;

    if (seg === 0) {
      return (
        <div className="grid grid-cols-12 gap-10 items-center h-full px-14">
          <div className="col-span-5 space-y-5">
            <span className="font-hindi text-7xl font-bold text-[#08275E] block leading-none">नमस्ते</span>
            <h2 className="text-4xl font-bold text-[#08275E] leading-tight">
              Twenty years of premiums. One quiet promise.
            </h2>
            <p className="text-lg text-[#64748B]">
              Every month, money leaves the account for family safety.
            </p>
          </div>
          <div className="col-span-7 rounded-3xl overflow-hidden shadow-lg border border-[#E6EDF3]">
            <IndianFamilyIllustration showTimeline />
          </div>
        </div>
      );
    }

    if (seg === 1) {
      return (
        <div className="flex flex-col items-center justify-center h-full text-center px-16 space-y-6">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#B00061]">The Question</p>
          <h2 className="text-6xl font-bold text-[#08275E] max-w-4xl leading-tight text-balance">
            “Was that family ever truly protected?”
          </h2>
        </div>
      );
    }

    if (seg === 2) {
      const p = easeOutCubic(progressBetween(elapsed, 12, 16));
      return (
        <div className="flex flex-col justify-center h-full px-16 space-y-9">
          <div>
            <p className="text-xs font-bold text-[#014C90] uppercase tracking-wider">FY2024–25 · IRDAI Report</p>
            <h2 className="text-5xl font-bold text-[#08275E] mt-1">A Massive Protection Market</h2>
          </div>
          <div className="grid grid-cols-3 gap-6">
            <div className="rounded-3xl bg-[#F5F8FB] p-8">
              <p className="text-sm font-semibold text-[#64748B]">India Premium Income</p>
              <p className="text-5xl font-extrabold text-[#08275E] mt-2 tabular-nums">₹{(INDUSTRY_DATA.indiaPremiumLakhCr * p).toFixed(2)}L Cr</p>
            </div>
            <div className="rounded-3xl bg-[#ECFDF5] p-8">
              <p className="text-sm font-semibold text-[#168453]">YoY Growth</p>
              <p className="text-5xl font-extrabold text-[#168453] mt-2 tabular-nums">+{(INDUSTRY_DATA.yoyGrowthPct * p).toFixed(2)}%</p>
            </div>
            <div className="rounded-3xl bg-[#FDF2F7] p-8">
              <p className="text-sm font-semibold text-[#B00061]">Penetration</p>
              <p className="text-5xl font-extrabold text-[#B00061] mt-2 tabular-nums">{(INDUSTRY_DATA.penetrationPct * p).toFixed(1)}%</p>
            </div>
          </div>
        </div>
      );
    }

    if (seg === 3) {
      return (
        <div className="flex flex-col justify-center h-full px-16 space-y-9">
          <h2 className="text-5xl font-bold text-[#08275E]">Renewals Carry the Business</h2>
          <div className="h-16 w-full rounded-full overflow-hidden flex text-xl font-bold shadow-sm">
            <div className="bg-[#014C90] text-white flex items-center justify-center tabular-nums" style={{ width: '55.09%' }}>Renewal 55.09%</div>
            <div className="bg-[#00A9E0] text-[#08275E] flex items-center justify-center tabular-nums" style={{ width: '44.91%' }}>New Business 44.91%</div>
          </div>
          <div className="grid grid-cols-2 gap-6">
            <div className="rounded-3xl bg-[#EBF4FB] p-8"><p className="text-sm font-bold text-[#014C90]">13th-Month Persistency</p><p className="text-5xl font-extrabold text-[#08275E] mt-2 tabular-nums">87.41%</p></div>
            <div className="rounded-3xl bg-[#FDF2F7] p-8"><p className="text-sm font-bold text-[#B00061]">61st-Month Persistency</p><p className="text-5xl font-extrabold text-[#B00061] mt-2 tabular-nums">62.69%</p></div>
          </div>
        </div>
      );
    }

    if (seg === 4) {
      const p = progressBetween(elapsed, 24, 30.5);
      const age = Math.round(21 + p * 14);
      const obl = 3.5 + Math.pow(p, 1.4) * 246.5;
      return (
        <div className="flex flex-col justify-center h-full px-16 space-y-8">
          <p className="text-xs font-bold uppercase tracking-wider text-[#014C90]">Paradox 01 · Mortality Distance Discount</p>
          <h2 className="text-5xl font-bold text-[#08275E]">Responsibilities Grow Faster Than Awareness</h2>
          <div className="rounded-3xl bg-[#F5F8FB] p-10 space-y-5">
            <div className="flex justify-between items-baseline">
              <span className="text-5xl font-bold text-[#08275E] tabular-nums">Ramesh, Age {age}</span>
              <span className="text-5xl font-extrabold text-[#B00061] tabular-nums">
                {obl >= 100 ? `₹${(obl / 100).toFixed(2)} Cr` : `₹${obl.toFixed(1)} L`}
              </span>
            </div>
            <div className="h-5 rounded-full bg-[#E2E8F0] overflow-hidden">
              <div className="h-full bg-[#B00061] rounded-full" style={{ width: `${Math.min(100, (obl / 250) * 100)}%` }} />
            </div>
          </div>
        </div>
      );
    }

    if (seg === 5) {
      const step = Math.min(5, Math.floor(progressBetween(elapsed, 31, 37.5) * 6));
      const items = ['Policy Bought', 'Renewal Due', 'Low Balance', 'Debit Missed', 'Grace Window', 'Silent Lapse'];
      return (
        <div className="flex flex-col justify-center h-full px-16 space-y-8">
          <p className="text-xs font-bold uppercase tracking-wider text-[#B00061]">Paradox 02 · Protection Blindness</p>
          <h2 className="text-5xl font-bold text-[#08275E]">When an “Active” Policy Silently Stops</h2>
          <div className="grid grid-cols-6 gap-3">
            {items.map((label, i) => (
              <div
                key={label}
                className="rounded-2xl p-6 text-center transition-all"
                style={{
                  backgroundColor: i <= step ? (i >= 3 ? '#FDF2F7' : '#EBF4FB') : '#F5F8FB',
                  opacity: i <= step ? 1 : 0.4,
                }}
              >
                <p className="text-xs font-bold text-[#64748B]">0{i + 1}</p>
                <p className="text-base font-bold text-[#08275E] mt-2">{label}</p>
              </div>
            ))}
          </div>
        </div>
      );
    }

    if (seg === 6) {
      return (
        <div className="flex flex-col justify-center h-full px-16 space-y-8">
          <p className="text-xs font-bold uppercase tracking-wider text-[#771065]">Paradox 03 · Beneficiary Paradox</p>
          <h2 className="text-5xl font-bold text-[#08275E]">The Family Doesn’t Know It Exists</h2>
          <BeneficiaryGapScene bridged={false} className="max-w-4xl mx-auto w-full" />
        </div>
      );
    }

    if (seg === 7) {
      return (
        <div className="flex flex-col justify-center h-full px-16 space-y-10">
          <h2 className="text-5xl font-bold text-[#08275E]">Three Connected Interventions</h2>
          <div className="grid grid-cols-3 gap-6">
            {[
              { n: '01', title: 'Life Balance Sheet', col: '#014C90', bg: '#EBF4FB' },
              { n: '02', title: 'Policy X-Ray', col: '#B00061', bg: '#FDF2F7' },
              { n: '03', title: 'Second Signature', col: '#771065', bg: '#F5EDF4' },
            ].map((item) => (
              <div key={item.n} className="rounded-3xl p-10 space-y-4" style={{ backgroundColor: item.bg }}>
                <span className="text-lg font-extrabold" style={{ color: item.col }}>{item.n}</span>
                <h3 className="text-3xl font-bold text-[#08275E]">{item.title}</h3>
              </div>
            ))}
          </div>
        </div>
      );
    }

    if (seg === 8 || seg === 9 || seg === 10) {
      return (
        <div className="flex flex-col justify-center h-full px-14">
          <IcebergVisual
            eligibleAssetsLakhs={50}
            existingCoverLakhs={50}
            liabilitiesLakhs={65}
            pvIncomeLakhs={125}
            futureGoalsLakhs={45}
            emergencyReserveLakhs={15}
            protectionGapLakhs={150}
          />
        </div>
      );
    }

    if (seg === 11) {
      return (
        <div className="grid grid-cols-12 gap-10 items-center h-full px-14">
          <div className="col-span-5 space-y-4">
            <p className="text-xs font-bold uppercase tracking-wider text-[#B00061]">Ramesh, Age 35</p>
            <h2 className="text-6xl font-extrabold text-[#B00061] tabular-nums">₹1.50 Cr</h2>
            <p className="text-2xl font-bold text-[#08275E]">Hidden Protection Gap</p>
            <p className="text-base text-[#64748B]">₹2.50 Cr required vs ₹1.00 Cr available (40% protected).</p>
          </div>
          <div className="col-span-7">
            <WaffleChart totalRequirementLakhs={250} fundedPct={40} compact />
          </div>
        </div>
      );
    }

    if (seg === 12 || seg === 13) {
      const p = progressBetween(elapsed, 73, 84);
      return (
        <div className="flex flex-col justify-center h-full px-16 space-y-7">
          <h2 className="text-5xl font-bold text-[#08275E]">Policy X-Ray · Instant Clause Clarity</h2>
          <div className="relative rounded-3xl p-9 bg-[#F5F8FB] overflow-hidden space-y-3">
            <div className="absolute left-0 right-0 h-1.5 bg-[#00A9E0]" style={{ top: `${Math.min(96, p * 100)}%`, boxShadow: '0 0 24px 6px rgba(0,169,224,0.45)' }} />
            <div className="flex justify-between p-4 rounded-2xl bg-white font-bold text-[#014C90] text-xl"><span>Sum Assured</span><span>₹2,00,000</span></div>
            <div className="flex justify-between p-4 rounded-2xl bg-white font-bold text-[#771065] text-xl"><span>Historical Premium</span><span>₹228</span></div>
            <div className="flex justify-between p-4 rounded-2xl bg-white font-bold text-[#B00061] text-xl"><span>Cover Ended</span><span>31 May 2025 · Renew 1 June</span></div>
            <div className="flex justify-between p-4 rounded-2xl bg-white font-bold text-[#D58A18] text-xl"><span>Lien Period</span><span>30 days</span></div>
          </div>
        </div>
      );
    }

    if (seg === 14) {
      return (
        <div className="flex flex-col justify-center h-full px-16 space-y-8">
          <h2 className="text-5xl font-bold text-[#08275E]">Active Renewal Monitoring</h2>
          <div className="grid grid-cols-4 gap-5">
            {['Issued', 'Reminder Sent', 'Debit Verified', 'Still Protected'].map((st) => (
              <div key={st} className="rounded-3xl bg-[#ECFDF5] p-8 space-y-3">
                <CheckCircle2 className="w-8 h-8 text-[#168453]" />
                <p className="text-2xl font-bold text-[#08275E]">{st}</p>
              </div>
            ))}
          </div>
        </div>
      );
    }

    if (seg === 15 || seg === 16) {
      return (
        <div className="flex flex-col justify-center h-full px-16 space-y-6">
          <h2 className="text-4xl font-bold text-[#08275E]">The Second Signature — Bridging the Gap</h2>
          <BeneficiaryVenn stage={seg === 15 ? 1 : 2} compact />
        </div>
      );
    }

    if (seg === 17) {
      return (
        <div className="flex flex-col items-center justify-center h-full px-16 text-center space-y-6">
          <div className="w-20 h-20 rounded-full bg-[#ECFDF5] flex items-center justify-center">
            <ShieldCheck className="w-10 h-10 text-[#168453]" />
          </div>
          <h2 className="text-5xl font-bold text-[#08275E]">DEMO-NFT-000128 Verified</h2>
          <p className="text-xl text-[#475569] max-w-2xl">
            Zero personal data on-chain. One scannable opaque QR pass helps Ananya discover the policy and claim checklist.
          </p>
        </div>
      );
    }

    if (seg === 18 || seg === 19) {
      return (
        <div className="flex flex-col items-center justify-center h-full px-16 text-center space-y-6">
          <p className="text-sm font-bold uppercase tracking-wider text-[#B00061]">Persistency Sensitivity</p>
          <div className="font-math text-4xl text-[#08275E]">₹100 Cr × 1 percentage point</div>
          <div className="text-8xl font-extrabold text-[#014C90] tabular-nums">= ₹1 Cr</div>
          <p className="text-xl font-semibold text-[#64748B]">Incremental renewal premium retained</p>
        </div>
      );
    }

    return (
      <div className="flex flex-col items-center justify-center h-full bg-[#08275E] text-white text-center px-16 space-y-7">
        <BrandMark dark />
        <h2 className="text-6xl font-bold leading-tight">
          From Policy Purchase
          <br />
          <span className="text-[#00A9E0]">to Actual Protection.</span>
        </h2>
        <p className="text-xl text-white/80 font-semibold">Team Prompt!Please · Delhi Technological University</p>
      </div>
    );
  };

  return (
    <div
      ref={containerRef}
      className={`fixed inset-0 z-50 bg-[#08275E] flex flex-col items-center justify-center ${
        recordMode ? 'record-mode-lock' : ''
      } ${recordMode && isPlaying ? 'cursor-hidden' : ''}`}
    >
      <div
        className={`relative bg-white overflow-hidden flex flex-col ${
          recordMode
            ? 'w-screen h-screen p-[2.5vh_2.5vw]'
            : 'w-full max-w-[1520px] aspect-[16/9] max-h-[82vh] rounded-[28px] shadow-2xl mx-4'
        }`}
      >
        <div className="relative flex-1 bg-white overflow-hidden">
          {!recordMode && !controlsHidden && (
            <div className="absolute top-5 left-8 right-8 z-10 flex items-center justify-between text-[12px] font-bold text-[#64748B]">
              <span>{activeSegment.title}</span>
              <span className="tabular-nums">{formatTime(elapsed)} / 02:00 · {speed === 2.5 ? 'Fast' : 'Full'}</span>
            </div>
          )}

          <AnimatePresence mode="wait">
            <motion.div
              key={activeSegment.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="w-full h-full"
            >
              {renderScene()}
            </motion.div>
          </AnimatePresence>

          {countdown !== null && (
            <div className="absolute inset-0 z-30 bg-[#08275E]/95 text-white flex flex-col items-center justify-center space-y-4">
              <p className="text-sm font-bold uppercase tracking-widest text-[#00A9E0]">Recording Starts In</p>
              <p className="text-8xl font-extrabold tabular-nums">{countdown}</p>
            </div>
          )}
        </div>

        <div className="h-1.5 w-full bg-[#EEF2F6] shrink-0">
          <div className="h-full bg-[#B00061]" style={{ width: `${(elapsed / STORY_TOTAL) * 100}%` }} />
        </div>
      </div>

      {!recordMode && !controlsHidden && (
        <div className="w-full max-w-[1520px] px-4 pt-3.5 flex flex-col gap-2.5 text-white">
          <input
            type="range"
            min={0}
            max={STORY_TOTAL}
            step={0.1}
            value={elapsed}
            onChange={(e) => { setIsPlaying(false); setElapsed(Number(e.target.value)); }}
            className="sbi-slider"
            aria-label="Timeline scrubber"
          />

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button type="button" onClick={() => jumpToSegment(activeSegment.id - 1)} className="h-9 px-3 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold flex items-center gap-1 cursor-pointer">
                <SkipBack className="w-3.5 h-3.5" /> Prev
              </button>
              <button
                type="button"
                onClick={() => { if (elapsed >= STORY_TOTAL) setElapsed(0); setIsPlaying((p) => !p); }}
                className="h-9 px-5 rounded-xl bg-[#00A9E0] text-[#08275E] text-xs font-extrabold flex items-center gap-1.5 cursor-pointer"
              >
                {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                {isPlaying ? 'Pause' : 'Play'}
              </button>
              <button type="button" onClick={() => jumpToSegment(activeSegment.id + 1)} className="h-9 px-3 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold flex items-center gap-1 cursor-pointer">
                Next <SkipForward className="w-3.5 h-3.5" />
              </button>
              <button type="button" onClick={handleRestart} className="h-9 px-3 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-semibold flex items-center gap-1 cursor-pointer">
                <RotateCcw className="w-3.5 h-3.5" /> Restart
              </button>
              <button
                type="button"
                onClick={() => setSpeed((s) => (s === 2.5 ? 1 : 2.5))}
                className="h-9 px-3 rounded-xl bg-white/15 hover:bg-white/25 text-xs font-bold cursor-pointer"
              >
                {speed === 2.5 ? '2.5× Fast (48s)' : '1× Full (120s)'}
              </button>
              <button
                type="button"
                onClick={toggleMute}
                className="h-9 w-9 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center cursor-pointer"
                aria-label={muted ? 'Unmute' : 'Mute'}
              >
                {muted ? <VolumeX className="w-4 h-4 text-[#FBCFE8]" /> : <Volume2 className="w-4 h-4 text-[#00A9E0]" />}
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => void handleExportDemo()}
                className={`h-9 px-3.5 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer ${recordingActive ? 'bg-[#B00061]' : 'bg-white/10 hover:bg-white/20'}`}
              >
                <Video className="w-3.5 h-3.5" />
                {recordingActive ? 'Recording…' : 'Export'}
              </button>
              <button type="button" onClick={() => setControlsHidden(true)} className="h-9 px-3 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-semibold flex items-center gap-1 cursor-pointer">
                <EyeOff className="w-3.5 h-3.5" /> Hide
              </button>
              <button type="button" onClick={() => void handleToggleFullscreen()} className="h-9 px-3 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-semibold flex items-center gap-1 cursor-pointer">
                {isFullscreen ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />} Full
              </button>
              <button type="button" onClick={onExit} className="h-9 px-4 rounded-xl bg-white text-[#08275E] text-xs font-bold flex items-center gap-1 cursor-pointer">
                <X className="w-3.5 h-3.5" /> Exit
              </button>
            </div>
          </div>
          {recordNotice && <p className="text-[11px] text-[#00A9E0] text-right">{recordNotice}</p>}
        </div>
      )}

      {!recordMode && controlsHidden && (
        <button
          type="button"
          onClick={() => setControlsHidden(false)}
          className="fixed bottom-4 right-4 z-50 h-9 px-3.5 rounded-xl bg-white/15 text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
        >
          <Eye className="w-3.5 h-3.5" /> Show Controls (H)
        </button>
      )}
    </div>
  );
};
