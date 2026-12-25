import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { CUSTOMER_SCENARIOS, type ScenarioKey } from '../data/demoData';
import type { Language } from '../data/translations';
import { soundEngine } from '../utils/audio';

export type ActiveTab =
  | 'overview'
  | 'balance-sheet'
  | 'policy-xray'
  | 'second-signature'
  | 'business-impact';

export interface LedgerEntry {
  blockNumber: number;
  timestamp: string;
  eventType:
    | 'CREDENTIAL_ISSUED'
    | 'NOMINEE_ACKNOWLEDGED'
    | 'CREDENTIAL_REVOKED'
    | 'CREDENTIAL_REISSUED';
  summary: string;
  previousHash: string;
  currentHash: string;
  transactionId: string;
  credentialRef: string;
  status: 'Verified' | 'Revoked' | 'Active';
}

export interface BalanceSheetInputs {
  monthlyExpenses: number;
  eligibleAssetsLakhs: number;
  existingCoverLakhs: number;
  replacementYears: number;
  discountRatePct: number;
  inflationRatePct: number;
  futureGoalsLakhs: number;
  modified: boolean; // false = exact illustrative preset PV; true = live annuity PV
}

function defaultsForScenario(key: ScenarioKey): BalanceSheetInputs {
  const s = CUSTOMER_SCENARIOS[key];
  return {
    monthlyExpenses: s.monthlyExpenses,
    eligibleAssetsLakhs: s.eligibleAssetsLakhs,
    existingCoverLakhs: s.existingCoverLakhs,
    replacementYears: s.defaultReplacementYears,
    discountRatePct: s.defaultDiscountRate,
    inflationRatePct: s.defaultInflationRate,
    futureGoalsLakhs: s.futureGoalsLakhs,
    modified: false,
  };
}

interface AppState {
  activeTab: ActiveTab;
  language: Language;
  muted: boolean;
  hasSeenNamaste: boolean;

  // Life Balance Sheet
  selectedScenario: ScenarioKey;
  bsInputs: BalanceSheetInputs;
  coverSimulationActive: boolean;

  // Policy X-Ray
  selectedPolicyId: 'pmjjby' | 'termB' | 'termC';
  xrayCompleted: boolean;
  simpleLanguageMode: boolean;

  // Second Signature
  consentGiven: boolean;
  credentialIssued: boolean;
  credentialRevoked: boolean;
  nomineeAcknowledged: boolean;
  credentialId: string;
  credentialTimestamp: string | null;
  signatureDataUrl: string | null;
  ledger: LedgerEntry[];

  // Business Impact
  eligiblePortfolioCr: number;
  persistencyUpliftPp: number;

  // Actions
  setActiveTab: (tab: ActiveTab) => void;
  setLanguage: (lang: Language) => void;
  toggleMuted: () => void;
  dismissNamaste: () => void;
  selectScenario: (key: ScenarioKey) => void;
  updateBsInputs: (patch: Partial<BalanceSheetInputs>) => void;
  resetBsInputs: () => void;
  setCoverSimulationActive: (active: boolean) => void;
  setSelectedPolicyId: (id: 'pmjjby' | 'termB' | 'termC') => void;
  setXrayCompleted: (done: boolean) => void;
  setSimpleLanguageMode: (simple: boolean) => void;
  setSignatureDataUrl: (url: string | null) => void;
  recordCredentialIssued: (entry: LedgerEntry, timestamp: string, newId?: string) => void;
  recordNomineeAcknowledgement: (entry: LedgerEntry) => void;
  recordCredentialRevoked: (entry: LedgerEntry) => void;
  setPortfolioCr: (cr: number) => void;
  setPersistencyUpliftPp: (pp: number) => void;
  resetDemo: () => void;
}

const initialState = {
  activeTab: 'overview' as ActiveTab,
  language: 'en' as Language,
  muted: false,
  hasSeenNamaste: false,
  selectedScenario: 'ramesh35' as ScenarioKey,
  bsInputs: defaultsForScenario('ramesh35'),
  coverSimulationActive: false,
  selectedPolicyId: 'pmjjby' as const,
  xrayCompleted: false,
  simpleLanguageMode: false,
  consentGiven: false,
  credentialIssued: false,
  credentialRevoked: false,
  nomineeAcknowledged: false,
  credentialId: 'DEMO-NFT-000128',
  credentialTimestamp: null as string | null,
  signatureDataUrl: null as string | null,
  ledger: [] as LedgerEntry[],
  eligiblePortfolioCr: 100,
  persistencyUpliftPp: 1,
};

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      ...initialState,
      setActiveTab: (tab) => set({ activeTab: tab }),
      setLanguage: (lang) => set({ language: lang }),
      toggleMuted: () => {
        const next = !get().muted;
        soundEngine.setMuted(next);
        set({ muted: next });
      },
      dismissNamaste: () => set({ hasSeenNamaste: true }),
      selectScenario: (key) =>
        set({
          selectedScenario: key,
          bsInputs: defaultsForScenario(key),
          coverSimulationActive: false,
        }),
      updateBsInputs: (patch) =>
        set((state) => ({
          bsInputs: {
            ...state.bsInputs,
            ...patch,
            modified: patch.modified !== undefined ? patch.modified : true,
          },
        })),
      resetBsInputs: () =>
        set((state) => ({
          bsInputs: defaultsForScenario(state.selectedScenario),
          coverSimulationActive: false,
        })),
      setCoverSimulationActive: (active) => set({ coverSimulationActive: active }),
      setSelectedPolicyId: (id) => set({ selectedPolicyId: id, xrayCompleted: false }),
      setXrayCompleted: (done) => set({ xrayCompleted: done }),
      setSimpleLanguageMode: (simple) => set({ simpleLanguageMode: simple }),
      setSignatureDataUrl: (url) => set({ signatureDataUrl: url }),
      recordCredentialIssued: (entry, timestamp, newId) =>
        set((state) => ({
          consentGiven: true,
          credentialIssued: true,
          credentialRevoked: false,
          credentialId: newId ?? state.credentialId,
          credentialTimestamp: timestamp,
          ledger: [...state.ledger, entry],
        })),
      recordNomineeAcknowledgement: (entry) =>
        set((state) => ({
          nomineeAcknowledged: true,
          ledger: [...state.ledger, entry],
        })),
      recordCredentialRevoked: (entry) =>
        set((state) => ({
          credentialRevoked: true,
          ledger: [...state.ledger, entry],
        })),
      setPortfolioCr: (cr) => set({ eligiblePortfolioCr: cr }),
      setPersistencyUpliftPp: (pp) => set({ persistencyUpliftPp: pp }),
      resetDemo: () => {
        soundEngine.setMuted(false);
        set({ ...initialState, bsInputs: defaultsForScenario('ramesh35') });
      },
    }),
    {
      name: 'sbi-protection-compass-demo-v1',
      onRehydrateStorage: () => (state) => {
        if (state) {
          soundEngine.setMuted(state.muted);
        }
      },
    }
  )
);
