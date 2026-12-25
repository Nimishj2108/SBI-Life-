import React from 'react';
import {
  LayoutDashboard,
  Scale,
  ScanLine,
  ShieldCheck,
  TrendingUp,
  PlayCircle,
  Volume2,
  VolumeX,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { BrandMark } from './BrandMark';
import { CustomerPortrait } from './Illustrations';
import { CUSTOMER_SCENARIOS } from '../data/demoData';
import { TRANSLATIONS } from '../data/translations';
import { useAppStore, type ActiveTab } from '../store/useAppStore';
import { soundEngine } from '../utils/audio';

interface AppSidebarProps {
  onNavigateTab: (tab: ActiveTab) => void;
  onOpenStoryMode: () => void;
  onReplayPreloader: () => void;
  onCloseMobile?: () => void;
}

export const AppSidebar: React.FC<AppSidebarProps> = ({
  onNavigateTab,
  onOpenStoryMode,
  onReplayPreloader,
  onCloseMobile,
}) => {
  const {
    activeTab,
    language,
    setLanguage,
    muted,
    toggleMuted,
    selectedScenario,
    resetDemo,
  } = useAppStore();
  const t = TRANSLATIONS[language];
  const scenario = CUSTOMER_SCENARIOS[selectedScenario];

  const menu: { id: ActiveTab; label: string; icon: React.ReactNode }[] = [
    { id: 'overview', label: t.nav.overview, icon: <LayoutDashboard className="w-[18px] h-[18px]" /> },
    { id: 'balance-sheet', label: t.nav.balanceSheet, icon: <Scale className="w-[18px] h-[18px]" /> },
    { id: 'policy-xray', label: t.nav.policyXray, icon: <ScanLine className="w-[18px] h-[18px]" /> },
    { id: 'second-signature', label: t.nav.secondSignature, icon: <ShieldCheck className="w-[18px] h-[18px]" /> },
    { id: 'business-impact', label: 'Impact & Scale', icon: <TrendingUp className="w-[18px] h-[18px]" /> },
  ];

  const handleSelect = (id: ActiveTab) => {
    soundEngine.buttonConfirm();
    onNavigateTab(id);
    if (onCloseMobile) onCloseMobile();
  };

  return (
    <aside className="w-full lg:w-[252px] shrink-0 bg-white lg:border-r border-[#E6EDF3] flex flex-col justify-between p-6 gap-6">
      <div className="space-y-7">
        {/* Brand */}
        <button
          type="button"
          onClick={() => handleSelect('overview')}
          className="text-left w-full cursor-pointer"
          aria-label="Go to Overview"
        >
          <BrandMark />
        </button>

        {/* User Greeting (inspired by reference "Hi, Steve") */}
        <div className="flex items-center gap-3.5">
          <div className="relative shrink-0">
            <CustomerPortrait variant={scenario.id} size={48} />
            <span
              className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-[#B00061] text-white text-[10px] font-bold flex items-center justify-center border-2 border-white"
              title="3 protection insights available"
            >
              3
            </span>
          </div>
          <div className="min-w-0">
            <p className="text-[18px] font-bold text-[#08275E] truncate leading-tight">
              Hi, {scenario.name.split(' ')[0]}
            </p>
            <p className="text-[12px] font-medium text-[#64748B] truncate">
              Age {scenario.age} · {scenario.occupation}
            </p>
          </div>
        </div>

        {/* Clean Icon-led Navigation */}
        <nav aria-label="Workspace navigation" className="space-y-1">
          <p className="text-[11px] font-bold text-[#94A3B8] uppercase tracking-wider px-3 pb-1.5">
            Menu
          </p>
          {menu.map((item) => {
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-[14px] transition-all cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-[#EBF4FB] text-[#014C90] font-bold'
                    : 'text-[#64748B] font-semibold hover:bg-[#F5F8FB] hover:text-[#08275E]'
                }`}
              >
                <span className={active ? 'text-[#014C90]' : 'text-[#94A3B8]'}>
                  {item.icon}
                </span>
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Language Segmented Control (inspired by reference "Personal | Business") */}
        <div className="space-y-2.5 pt-2 border-t border-[#EEF2F6]">
          <p className="text-[11px] font-bold text-[#94A3B8] uppercase tracking-wider px-1">
            Language
          </p>
          <div className="grid grid-cols-2 p-1 rounded-xl bg-[#F2F6FA]">
            <button
              type="button"
              onClick={() => {
                soundEngine.buttonConfirm();
                setLanguage('en');
              }}
              className={`py-1.5 rounded-lg text-[12.5px] font-bold transition-all cursor-pointer ${
                language === 'en' ? 'bg-white text-[#014C90] shadow-xs' : 'text-[#64748B]'
              }`}
            >
              English
            </button>
            <button
              type="button"
              onClick={() => {
                soundEngine.buttonConfirm();
                setLanguage('hi');
              }}
              className={`py-1.5 rounded-lg text-[12.5px] font-bold font-hindi transition-all cursor-pointer ${
                language === 'hi' ? 'bg-white text-[#014C90] shadow-xs' : 'text-[#64748B]'
              }`}
            >
              हिन्दी
            </button>
          </div>

          <div className="flex items-center gap-2 pt-1">
            <button
              type="button"
              onClick={toggleMuted}
              className="flex-1 h-9 rounded-xl bg-[#F2F6FA] hover:bg-[#E6EDF3] text-[12px] font-semibold text-[#08275E] flex items-center justify-center gap-1.5 cursor-pointer"
              aria-label={muted ? 'Unmute audio' : 'Mute audio'}
            >
              {muted ? <VolumeX className="w-3.5 h-3.5 text-[#B00061]" /> : <Volume2 className="w-3.5 h-3.5 text-[#014C90]" />}
              {muted ? 'Muted' : 'Audio On'}
            </button>
            <button
              type="button"
              onClick={() => {
                soundEngine.buttonConfirm();
                resetDemo();
              }}
              title="Reset demo state"
              className="h-9 w-9 rounded-xl bg-[#F2F6FA] hover:bg-[#E6EDF3] text-[#475569] flex items-center justify-center cursor-pointer"
              aria-label="Reset demo"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Featured Story Card (inspired by reference bottom illustration promo card) */}
      <div className="rounded-2xl bg-[#F0F6FC] p-4 space-y-3 border border-[#DCEAF7]">
        <div className="flex items-center gap-2 text-[#014C90]">
          <Sparkles className="w-4 h-4" />
          <span className="text-[11px] font-bold uppercase tracking-wider">Guided Walkthrough</span>
        </div>
        <p className="text-[14px] font-bold text-[#08275E] leading-snug">
          Watch the Interactive Story Mode
        </p>
        <p className="text-[12px] text-[#475569] leading-relaxed">
          Auto-playing visual walkthrough with modern cues &amp; audio.
        </p>
        <button
          type="button"
          onClick={() => {
            soundEngine.welcomeChime();
            onOpenStoryMode();
            if (onCloseMobile) onCloseMobile();
          }}
          className="w-full h-10 rounded-xl bg-[#014C90] hover:bg-[#08275E] text-white text-[13px] font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
        >
          <PlayCircle className="w-4 h-4" />
          Launch Story
        </button>
        <button
          type="button"
          onClick={() => {
            soundEngine.welcomeChime();
            onReplayPreloader();
            if (onCloseMobile) onCloseMobile();
          }}
          className="w-full text-[11.5px] font-semibold text-[#64748B] hover:text-[#014C90] text-center cursor-pointer"
        >
          Replay नमस्ते Intro
        </button>
      </div>
    </aside>
  );
};
