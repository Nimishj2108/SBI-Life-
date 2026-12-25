import React, { useState } from 'react';
import { Volume2, VolumeX, PlayCircle, RotateCcw, Menu, X } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { useAppStore, type ActiveTab } from '../store/useAppStore';
import { TRANSLATIONS } from '../data/translations';
import { soundEngine } from '../utils/audio';

interface TopNavProps {
  onOpenStoryMode: () => void;
  onNavigateTab: (tab: ActiveTab) => void;
}

export const TopNav: React.FC<TopNavProps> = ({ onOpenStoryMode, onNavigateTab }) => {
  const { activeTab, language, setLanguage, muted, toggleMuted, resetDemo } = useAppStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const t = TRANSLATIONS[language];

  const navItems: { id: ActiveTab; label: string }[] = [
    { id: 'overview', label: t.nav.overview },
    { id: 'balance-sheet', label: t.nav.balanceSheet },
    { id: 'policy-xray', label: t.nav.policyXray },
    { id: 'second-signature', label: t.nav.secondSignature },
    { id: 'business-impact', label: t.nav.businessImpact },
  ];

  const handleNavClick = (id: ActiveTab) => {
    soundEngine.buttonConfirm();
    onNavigateTab(id);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-sm border-b border-[#C6D1DB]">
      <div className="max-w-[1440px] mx-auto px-5 h-16 flex items-center justify-between gap-4">
        {/* Left: Brand Lockup */}
        <button
          type="button"
          onClick={() => handleNavClick('overview')}
          className="flex items-center gap-3 focus-visible:outline-none rounded-md cursor-pointer whitespace-nowrap shrink-0"
          aria-label="Go to Overview"
        >
          <BrandMark />
        </button>

        {/* Centre: Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden xl:flex items-center gap-6 h-full"
        >
          {navItems.map((item) => {
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`relative h-full px-1 text-[13.5px] whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  active
                    ? 'text-[#08275E] font-bold'
                    : 'text-[#475569] font-medium hover:text-[#014C90]'
                }`}
              >
                {item.label}
                {active && (
                  <span
                    className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-[#014C90]"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right: Controls */}
        <div className="hidden lg:flex items-center gap-2.5 shrink-0">
          <div className="flex items-center border border-[#C6D1DB] rounded-lg p-0.5 bg-[#F5F7FA]">
            <button
              type="button"
              onClick={() => {
                soundEngine.buttonConfirm();
                setLanguage('en');
              }}
              className={`px-2 py-1 text-[12px] font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                language === 'en'
                  ? 'bg-white text-[#08275E] shadow-xs'
                  : 'text-[#475569] hover:text-[#08275E]'
              }`}
              aria-label="Switch language to English"
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => {
                soundEngine.buttonConfirm();
                setLanguage('hi');
              }}
              className={`px-2 py-1 text-[12px] font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 font-hindi cursor-pointer ${
                language === 'hi'
                  ? 'bg-white text-[#08275E] shadow-xs'
                  : 'text-[#475569] hover:text-[#08275E]'
              }`}
              aria-label="Switch language to Hindi"
            >
              हिं
            </button>
          </div>

          <button
            type="button"
            onClick={toggleMuted}
            title={muted ? t.controls.unmute : t.controls.mute}
            aria-label={muted ? t.controls.unmute : t.controls.mute}
            className="h-8 w-8 flex items-center justify-center rounded-lg border border-[#C6D1DB] text-[#162135] hover:bg-[#F5F7FA] transition-colors shrink-0 cursor-pointer"
          >
            {muted ? <VolumeX className="w-4 h-4 text-[#B00061]" /> : <Volume2 className="w-4 h-4 text-[#014C90]" />}
          </button>

          <button
            type="button"
            onClick={() => {
              soundEngine.buttonConfirm();
              onOpenStoryMode();
            }}
            className="h-8 px-3.5 rounded-lg bg-[#014C90] text-white text-[12.5px] font-semibold hover:bg-[#08275E] transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <PlayCircle className="w-3.5 h-3.5" />
            {t.controls.storyMode}
          </button>

          <button
            type="button"
            onClick={() => {
              soundEngine.buttonConfirm();
              resetDemo();
            }}
            title={t.controls.resetDemo}
            aria-label={t.controls.resetDemo}
            className="h-8 px-2.5 rounded-lg border border-[#C6D1DB] text-[#475569] text-[12px] font-medium hover:bg-[#F5F7FA] hover:text-[#08275E] transition-colors flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span className="hidden 2xl:inline">{t.controls.resetDemo}</span>
          </button>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((v) => !v)}
          className="xl:hidden h-9 w-9 flex items-center justify-center rounded-lg border border-[#C6D1DB] text-[#08275E] cursor-pointer"
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
        </button>
      </div>

      {/* Compact responsive dropdown drawer */}
      {mobileMenuOpen && (
        <div className="xl:hidden border-t border-[#C6D1DB] bg-white px-5 py-3 space-y-2">
          <div className="flex flex-col">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`text-left py-2.5 px-2 text-sm rounded-md cursor-pointer ${
                  activeTab === item.id
                    ? 'bg-[#EEF1F4] text-[#08275E] font-bold'
                    : 'text-[#475569] font-medium'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
          <div className="pt-2 border-t border-[#EEF1F4] flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setLanguage(language === 'en' ? 'hi' : 'en')}
              className="px-3 py-1.5 text-xs font-semibold rounded-md border border-[#C6D1DB] text-[#08275E]"
            >
              {language === 'en' ? 'हिन्दी' : 'English'}
            </button>
            <button
              type="button"
              onClick={toggleMuted}
              className="px-3 py-1.5 text-xs font-semibold rounded-md border border-[#C6D1DB] text-[#08275E]"
            >
              {muted ? t.controls.unmute : t.controls.mute}
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenStoryMode();
              }}
              className="px-3 py-1.5 text-xs font-semibold rounded-md bg-[#014C90] text-white"
            >
              {t.controls.storyMode}
            </button>
            <button
              type="button"
              onClick={() => {
                resetDemo();
                setMobileMenuOpen(false);
              }}
              className="px-3 py-1.5 text-xs font-semibold rounded-md border border-[#C6D1DB] text-[#475569]"
            >
              {t.controls.resetDemo}
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
