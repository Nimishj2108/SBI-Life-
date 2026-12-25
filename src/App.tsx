import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AppSidebar } from './components/AppSidebar';
import { NamastePreloader } from './components/NamastePreloader';
import { OverviewSection } from './components/OverviewSection';
import { LifeBalanceSheet } from './components/LifeBalanceSheet';
import { PolicyXRay } from './components/PolicyXRay';
import { SecondSignature } from './components/SecondSignature';
import { BusinessImpact } from './components/BusinessImpact';
import { StoryMode } from './components/StoryMode';
import { BeneficiaryPortal } from './components/BeneficiaryPortal';
import { BrandMark } from './components/BrandMark';
import { useAppStore, type ActiveTab } from './store/useAppStore';

type RouteView = 'app' | 'story' | 'record' | 'beneficiary';

function detectRoute(): { view: RouteView; refId: string } {
  if (typeof window === 'undefined') return { view: 'app', refId: 'DEMO-NFT-000128' };
  const path = window.location.pathname;
  const params = new URLSearchParams(window.location.search);

  if (params.get('view') === 'beneficiary' || path.startsWith('/beneficiary')) {
    return { view: 'beneficiary', refId: params.get('ref') || 'DEMO-NFT-000128' };
  }
  if (path === '/story' || params.get('mode') === 'story' || params.get('mode') === 'record') {
    return {
      view: params.get('mode') === 'record' ? 'record' : 'story',
      refId: 'DEMO-NFT-000128',
    };
  }
  return { view: 'app', refId: 'DEMO-NFT-000128' };
}

export default function App() {
  const { activeTab, setActiveTab, credentialRevoked, nomineeAcknowledged } = useAppStore();
  const [route, setRoute] = useState(detectRoute);
  const [showPreloader, setShowPreloader] = useState(route.view === 'app');
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  useEffect(() => {
    const onPop = () => setRoute(detectRoute());
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const navigateRoute = (path: string, nextView: RouteView) => {
    try {
      window.history.pushState({}, '', path);
    } catch {
      // Safe fallback
    }
    setRoute({ view: nextView, refId: route.refId });
  };

  const handleNavigateTab = (tab: ActiveTab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (route.view === 'story' || route.view === 'record') {
    return (
      <StoryMode
        recordMode={route.view === 'record'}
        onExit={() => navigateRoute('/', 'app')}
      />
    );
  }

  if (route.view === 'beneficiary') {
    return (
      <BeneficiaryPortal
        standalone
        credentialId={route.refId}
        revoked={credentialRevoked}
        acknowledged={nomineeAcknowledged}
        onBackToApp={() => navigateRoute('/', 'app')}
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#EEF3F7] sm:p-4 lg:p-6">
      <NamastePreloader visible={showPreloader} onFinish={() => setShowPreloader(false)} />

      {/* Mobile Header */}
      <div className="lg:hidden sticky top-0 z-30 bg-white border-b border-[#E6EDF3] px-4 py-3 flex items-center justify-between">
        <BrandMark compact />
        <button
          type="button"
          onClick={() => setMobileNavOpen((v) => !v)}
          className="h-10 w-10 rounded-xl bg-[#F2F6FA] flex items-center justify-center text-[#08275E] cursor-pointer"
          aria-label="Toggle menu"
        >
          {mobileNavOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileNavOpen && (
        <div className="lg:hidden fixed inset-0 z-40 bg-[#08275E]/40 backdrop-blur-xs flex">
          <div className="w-[270px] bg-white h-full overflow-y-auto shadow-2xl">
            <AppSidebar
              onNavigateTab={handleNavigateTab}
              onOpenStoryMode={() => navigateRoute('/story', 'story')}
              onReplayPreloader={() => setShowPreloader(true)}
              onCloseMobile={() => setMobileNavOpen(false)}
            />
          </div>
          <div className="flex-1" onClick={() => setMobileNavOpen(false)} />
        </div>
      )}

      {/* Floating Modern Rounded Fintech Workspace Shell (Echoing Reference Screenshot!) */}
      <div className="fintech-shell max-w-[1520px] mx-auto overflow-hidden flex flex-col lg:flex-row min-h-[calc(100vh-3rem)]">
        <div className="hidden lg:flex">
          <AppSidebar
            onNavigateTab={handleNavigateTab}
            onOpenStoryMode={() => navigateRoute('/story', 'story')}
            onReplayPreloader={() => setShowPreloader(true)}
          />
        </div>

        {/* Main Workspace Canvas */}
        <main className="flex-1 bg-[#F5F8FB] p-5 sm:p-7 lg:p-8 flex flex-col justify-between gap-8 min-w-0">
          <div className="w-full">
            {activeTab === 'overview' && (
              <OverviewSection
                onNavigateTab={handleNavigateTab}
                onOpenStoryMode={() => navigateRoute('/story', 'story')}
              />
            )}
            {activeTab === 'balance-sheet' && <LifeBalanceSheet />}
            {activeTab === 'policy-xray' && <PolicyXRay />}
            {activeTab === 'second-signature' && <SecondSignature />}
            {activeTab === 'business-impact' && (
              <BusinessImpact onOpenBalanceSheet={() => handleNavigateTab('balance-sheet')} />
            )}
          </div>

          <footer className="pt-5 border-t border-[#E2E8F0] flex flex-wrap items-center justify-between gap-2 text-[12px] text-[#64748B]">
            <span>Protection Compass · Concept Prototype · Team Prompt!Please (DTU)</span>
            <div className="flex items-center gap-4 font-semibold">
              <button
                type="button"
                onClick={() => navigateRoute('/story', 'story')}
                className="hover:text-[#014C90] cursor-pointer"
              >
                /story
              </button>
              <button
                type="button"
                onClick={() => navigateRoute('/story?mode=record', 'record')}
                className="hover:text-[#014C90] cursor-pointer"
              >
                /story?mode=record
              </button>
            </div>
          </footer>
        </main>
      </div>
    </div>
  );
}
