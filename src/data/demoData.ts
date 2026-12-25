// Deterministic hardcoded demonstration data for SBI Life | Protection Compass.
// Strictly preserves authentic FY2024-25 IRDAI and SBI Life Annual Report figures
// and clearly labels all synthetic customer / policy / blockchain simulation records.

export interface IndustryStats {
  fyLabel: string;
  indiaPremiumLakhCr: number;
  yoyGrowthPct: number;
  renewalContributionPct: number;
  newBusinessContributionPct: number;
  penetrationPct: number;
  sbiGwpCr: number;
  sbiPersistency13mPct: number;
  sbiPersistency61mPct: number;
  sources: {
    industry: string;
    sbiLife: string;
  };
}

export const INDUSTRY_DATA: IndustryStats = {
  fyLabel: 'FY2024–25',
  indiaPremiumLakhCr: 8.86,
  yoyGrowthPct: 6.73,
  renewalContributionPct: 55.09,
  newBusinessContributionPct: 44.91,
  penetrationPct: 2.7,
  sbiGwpCr: 84985,
  sbiPersistency13mPct: 87.41,
  sbiPersistency61mPct: 62.69,
  sources: {
    industry: 'IRDAI Annual Report FY2024–25',
    sbiLife: 'SBI Life Integrated Annual Report FY2024–25',
  },
};

export type ScenarioKey = 'ramesh21' | 'ramesh35' | 'priya42';

export interface CustomerScenario {
  id: ScenarioKey;
  shortLabel: string;
  name: string;
  nameHi: string;
  age: number;
  occupation: string;
  occupationHi: string;
  maritalStatus: string;
  dependants: number;
  dependantsNote: string;
  monthlyIncome: number; // ₹
  monthlyExpenses: number; // ₹
  totalAssetsLakhs: number;
  eligibleAssetsLakhs: number;
  liabilitiesLakhs: number;
  futureGoalsLakhs: number;
  pvIncomeReplacementLakhs: number; // illustrative baseline
  emergencyReserveLakhs: number;
  existingCoverLakhs: number;
  defaultReplacementYears: number;
  defaultDiscountRate: number;
  defaultInflationRate: number;
  beforeQuote: string;
  beforeQuoteHi: string;
  afterSummary: string;
  afterSummaryHi: string;
  perceivedRiskLabel: string;
  advisoryNote?: string;
}

export const CUSTOMER_SCENARIOS: Record<ScenarioKey, CustomerScenario> = {
  ramesh21: {
    id: 'ramesh21',
    shortLabel: 'Ramesh, 21',
    name: 'Ramesh Sharma',
    nameHi: 'रमेश शर्मा',
    age: 21,
    occupation: 'Graduate Trainee',
    occupationHi: 'ग्रेजुएट ट्रेनी',
    maritalStatus: 'Single',
    dependants: 0,
    dependantsNote: 'No dependants',
    monthlyIncome: 40000,
    monthlyExpenses: 22000,
    totalAssetsLakhs: 2.5,
    eligibleAssetsLakhs: 2,
    liabilitiesLakhs: 1,
    futureGoalsLakhs: 1,
    pvIncomeReplacementLakhs: 0,
    emergencyReserveLakhs: 1.5,
    existingCoverLakhs: 0,
    defaultReplacementYears: 0,
    defaultDiscountRate: 7.5,
    defaultInflationRate: 6,
    beforeQuote: 'I am young. I can think about insurance later.',
    beforeQuoteHi: 'मैं अभी युवा हूँ। बीमा के बारे में बाद में सोच सकता हूँ।',
    afterSummary:
      'Ramesh understands his current exposure (₹1.5 L) and can thoughtfully choose whether to obtain cover or reassess at a future life milestone.',
    afterSummaryHi:
      'रमेश अपने वर्तमान जोखिम (₹1.5 L) को समझता है और भविष्य के जीवन पड़ाव पर पुनः समीक्षा या कवरेज का स्वतंत्र निर्णय ले सकता है।',
    perceivedRiskLabel: 'Low',
    advisoryNote:
      'With zero dependants today, this compass avoids pushing unnecessary life cover. Reassess at marriage, home loan, or parental dependency.',
  },
  ramesh35: {
    id: 'ramesh35',
    shortLabel: 'Ramesh, 35',
    name: 'Ramesh Sharma',
    nameHi: 'रमेश शर्मा',
    age: 35,
    occupation: 'Corporate Professional',
    occupationHi: 'कॉर्पोरेट प्रोफेशनल',
    maritalStatus: 'Married',
    dependants: 4,
    dependantsNote: '2 children & dependent parents',
    monthlyIncome: 150000,
    monthlyExpenses: 85000,
    totalAssetsLakhs: 120,
    eligibleAssetsLakhs: 50,
    liabilitiesLakhs: 65,
    futureGoalsLakhs: 45,
    pvIncomeReplacementLakhs: 125,
    emergencyReserveLakhs: 15,
    existingCoverLakhs: 50,
    defaultReplacementYears: 18,
    defaultDiscountRate: 8,
    defaultInflationRate: 6,
    beforeQuote: 'My family is already protected.',
    beforeQuoteHi: 'मेरा परिवार पहले से सुरक्षित है।',
    afterSummary:
      'Total obligations stand at ₹2.50 Cr against ₹1.00 Cr available protection — revealing a ₹1.50 Cr shortfall (40% funded).',
    afterSummaryHi:
      '₹1.00 Cr उपलब्ध सुरक्षा की तुलना में कुल दायित्व ₹2.50 Cr हैं — जिससे ₹1.50 Cr का सुरक्षा अंतर सामने आता है।',
    perceivedRiskLabel: 'Low',
  },
  priya42: {
    id: 'priya42',
    shortLabel: 'Priya, 42',
    name: 'Priya Nair',
    nameHi: 'प्रिया नायर',
    age: 42,
    occupation: 'Business Owner',
    occupationHi: 'व्यवसाय स्वामी',
    maritalStatus: 'Married',
    dependants: 3,
    dependantsNote: '3 dependants',
    monthlyIncome: 200000,
    monthlyExpenses: 110000,
    totalAssetsLakhs: 200,
    eligibleAssetsLakhs: 80,
    liabilitiesLakhs: 40,
    futureGoalsLakhs: 60,
    pvIncomeReplacementLakhs: 120,
    emergencyReserveLakhs: 20,
    existingCoverLakhs: 100,
    defaultReplacementYears: 15,
    defaultDiscountRate: 8,
    defaultInflationRate: 5.5,
    beforeQuote: 'A ₹1 crore policy should easily cover our household.',
    beforeQuoteHi: '₹1 करोड़ की पॉलिसी हमारे परिवार के लिए पर्याप्त होगी।',
    afterSummary:
      'Priya’s household obligations total ₹2.40 Cr with ₹1.80 Cr available protection, highlighting an illustrative ₹60 L protection gap.',
    afterSummaryHi:
      'प्रिया के पारिवारिक दायित्व ₹2.40 Cr हैं और उपलब्ध सुरक्षा ₹1.80 Cr है — अनुमानित सुरक्षा अंतर ₹60 L है।',
    perceivedRiskLabel: 'Moderate',
  },
};

export interface PolicyClauseInsight {
  id: string;
  category: 'coverage' | 'premium' | 'continuity' | 'lien' | 'verification';
  color: string;
  bgTint: string;
  label: string;
  labelHi: string;
  value: string;
  detail: string;
  plainEn: string;
  plainHi: string;
  documentAnchorId: string;
}

export interface DemoPolicy {
  id: 'pmjjby' | 'termB' | 'termC';
  tabLabel: string;
  title: string;
  subtitle: string;
  badgeText: string;
  isHistoricalRedacted?: boolean;
  isFictionalExample?: boolean;
  statusLabel: string;
  statusTone: 'warning' | 'positive' | 'magenta';
  sumAssured: string;
  premium: string;
  commencement: string;
  endDate: string;
  renewalDate: string;
  lienNote: string;
  clauses: PolicyClauseInsight[];
}

export const DEMO_POLICIES: Record<DemoPolicy['id'], DemoPolicy> = {
  pmjjby: {
    id: 'pmjjby',
    tabLabel: 'PMJJBY Certificate (Redacted)',
    title: 'Pradhan Mantri Jeevan Jyoti Bima Yojana',
    subtitle: 'Jan Suraksha — Certificate of Insurance (COI)',
    badgeText: 'Historical Redacted Demonstration Certificate — Expired 31 May 2025',
    isHistoricalRedacted: true,
    statusLabel: 'Renewal Not Verified',
    statusTone: 'warning',
    sumAssured: '₹2,00,000',
    premium: '₹228 (historical)',
    commencement: '06/12/2024',
    endDate: '31/05/2025',
    renewalDate: '1 June',
    lienNote: '30 days from enrolment or rejoining',
    clauses: [
      {
        id: 'cov',
        category: 'coverage',
        color: '#014C90',
        bgTint: 'rgba(1, 76, 144, 0.10)',
        label: 'Coverage',
        labelHi: 'कवरेज',
        value: '₹2,00,000 death benefit',
        detail: 'Sum assured payable to nominee upon eligible death claim during active cover.',
        plainEn: 'If the insured person passes away while the policy is active, the nominee receives ₹2 lakh.',
        plainHi: 'यदि पॉलिसी सक्रिय रहने के दौरान बीमित व्यक्ति का निधन होता है, तो नॉमिनी को ₹2 लाख मिलते हैं।',
        documentAnchorId: 'clause-sum-assured',
      },
      {
        id: 'prem',
        category: 'premium',
        color: '#771065',
        bgTint: 'rgba(119, 16, 101, 0.10)',
        label: 'Premium Paid',
        labelHi: 'भुगतान किया गया प्रीमियम',
        value: '₹228 historical premium',
        detail: 'Pro-rata historical enrolment debit recorded on this demonstration certificate.',
        plainEn: 'This certificate shows a past ₹228 premium debit for the partial cover window.',
        plainHi: 'यह प्रमाणपत्र आंशिक अवधि के लिए पूर्व में कटे ₹228 प्रीमियम को दर्शाता है।',
        documentAnchorId: 'clause-premium',
      },
      {
        id: 'cont',
        category: 'continuity',
        color: '#B00061',
        bgTint: 'rgba(176, 0, 97, 0.10)',
        label: 'Continuity',
        labelHi: 'निरंतरता और नवीनीकरण',
        value: 'Cover ended 31 May 2025',
        detail: 'Scheduled annual renewal date: 1 June.',
        plainEn: 'This certificate only covered you until 31 May 2025. Active cover requires renewal from 1 June.',
        plainHi: 'यह प्रमाणपत्र केवल 31 मई 2025 तक मान्य था। आगे सुरक्षा के लिए 1 जून को नवीनीकरण आवश्यक है।',
        documentAnchorId: 'clause-end-date',
      },
      {
        id: 'lien',
        category: 'lien',
        color: '#D58A18',
        bgTint: 'rgba(213, 138, 24, 0.12)',
        label: 'Lien Period',
        labelHi: 'लियन अवधि (प्रतीक्षा अवधि)',
        value: '30 days from enrolment',
        detail: 'Non-accidental death during the applicable 30-day lien is excluded.',
        plainEn: 'For the first 30 days after joining or rejoining, death from illness is not covered; accidents are covered.',
        plainHi: 'जुड़ने या पुनः जुड़ने के पहले 30 दिनों तक बीमारी से मृत्यु कवर नहीं होती; दुर्घटनाजनित मृत्यु कवर है।',
        documentAnchorId: 'clause-lien',
      },
      {
        id: 'verify',
        category: 'verification',
        color: '#B91C1C',
        bgTint: 'rgba(185, 28, 28, 0.10)',
        label: 'Renewal Not Verified',
        labelHi: 'नवीनीकरण सत्यापित नहीं',
        value: 'Check insurer or bank records',
        detail: 'Expired certificate does not establish current active protection.',
        plainEn: 'Do not assume this old document means you are insured today. Verify the latest debit with your bank or insurer.',
        plainHi: 'यह न मानें कि इस पुराने दस्तावेज़ से आज भी बीमा चालू है। अपने बैंक या बीमाकर्ता से नवीनतम कटौती की जांच करें।',
        documentAnchorId: 'clause-renewal',
      },
    ],
  },
  termB: {
    id: 'termB',
    tabLabel: 'Policy B · Term ₹1 Cr (Fictional)',
    title: 'Illustrative Term Protection Plan',
    subtitle: 'Fictional Product Example — Not an Actual SBI Life Quotation',
    badgeText: 'Fictional Simulation Example · Not a Real Quotation',
    isFictionalExample: true,
    statusLabel: 'Active in Simulation',
    statusTone: 'positive',
    sumAssured: '₹1,00,00,000',
    premium: '₹14,500 / year (illustrative)',
    commencement: '15/01/2024',
    endDate: '14/01/2054',
    renewalDate: '15 January',
    lienNote: 'Standard suicide & contestability clauses apply per policy contract',
    clauses: [
      {
        id: 'cov',
        category: 'coverage',
        color: '#014C90',
        bgTint: 'rgba(1, 76, 144, 0.10)',
        label: 'Coverage',
        labelHi: 'कवरेज',
        value: '₹1,00,00,000 sum assured',
        detail: 'Level pure protection cover for the simulated 30-year term.',
        plainEn: 'Provides ₹1 crore financial protection to nominated beneficiaries during the active policy term.',
        plainHi: 'सक्रिय पॉलिसी अवधि के दौरान नॉमिनी को ₹1 करोड़ की वित्तीय सुरक्षा प्रदान करता है।',
        documentAnchorId: 'clause-sum-assured',
      },
      {
        id: 'prem',
        category: 'premium',
        color: '#771065',
        bgTint: 'rgba(119, 16, 101, 0.10)',
        label: 'Annual Premium',
        labelHi: 'वार्षिक प्रीमियम',
        value: '₹14,500 illustrative',
        detail: 'Fictional sample rate for interface demonstration only.',
        plainEn: 'Illustrative annual payment set at ₹14,500 in this simulation (not an actual product quote).',
        plainHi: 'इस सिमुलेशन में काल्पनिक वार्षिक प्रीमियम ₹14,500 दिखाया गया है (वास्तविक कोटेशन नहीं)।',
        documentAnchorId: 'clause-premium',
      },
      {
        id: 'cont',
        category: 'continuity',
        color: '#168453',
        bgTint: 'rgba(22, 132, 83, 0.10)',
        label: 'Continuity',
        labelHi: 'निरंतरता',
        value: 'Next due: 15 Jan 2027',
        detail: 'Simulated auto-debit preference enabled with pre-debit alert.',
        plainEn: 'Renewal is marked active in this simulation with a reminder scheduled before the due date.',
        plainHi: 'इस सिमुलेशन में नवीनीकरण सक्रिय है और देय तिथि से पहले रिमाइंडर निर्धारित है।',
        documentAnchorId: 'clause-end-date',
      },
      {
        id: 'lien',
        category: 'lien',
        color: '#D58A18',
        bgTint: 'rgba(213, 138, 24, 0.12)',
        label: 'Policy Terms',
        labelHi: 'पॉलिसी शर्तें',
        value: 'Standard exclusion period',
        detail: 'Illustrative reminder to review exclusions inside the policy bond.',
        plainEn: 'Always check waiting periods, exclusions, and truthful disclosure rules in your actual policy bond.',
        plainHi: 'अपनी वास्तविक पॉलिसी में प्रतीक्षा अवधि, अपवाद और सही जानकारी देने के नियमों को हमेशा जांचें।',
        documentAnchorId: 'clause-lien',
      },
      {
        id: 'verify',
        category: 'verification',
        color: '#168453',
        bgTint: 'rgba(22, 132, 83, 0.10)',
        label: 'Status Verified',
        labelHi: 'स्थिति सत्यापित',
        value: 'Active in simulation',
        detail: 'Simulated insurer record matches last premium debit.',
        plainEn: 'In this demo scenario, your last payment was confirmed and coverage remains active.',
        plainHi: 'इस डेमो परिदृश्य में पिछला भुगतान सत्यापित है और सुरक्षा सक्रिय है।',
        documentAnchorId: 'clause-renewal',
      },
    ],
  },
  termC: {
    id: 'termC',
    tabLabel: 'Policy C · Term ₹50 L (Fictional)',
    title: 'Illustrative Term Protection Plan',
    subtitle: 'Fictional Product Example — Not an Actual SBI Life Quotation',
    badgeText: 'Fictional Simulation Example · Renewal Pending',
    isFictionalExample: true,
    statusLabel: 'Renewal Pending in Simulation',
    statusTone: 'magenta',
    sumAssured: '₹50,00,000',
    premium: '₹8,400 / year (illustrative)',
    commencement: '01/03/2023',
    endDate: '28/02/2053',
    renewalDate: '1 March',
    lienNote: 'Grace period subject to policy terms & timely payment',
    clauses: [
      {
        id: 'cov',
        category: 'coverage',
        color: '#014C90',
        bgTint: 'rgba(1, 76, 144, 0.10)',
        label: 'Coverage',
        labelHi: 'कवरेज',
        value: '₹50,00,000 sum assured',
        detail: 'Existing cover referenced in Ramesh’s Life Balance Sheet scenario.',
        plainEn: 'Provides ₹50 lakh protection only while renewal premiums remain paid and policy stays in force.',
        plainHi: 'नवीनीकरण प्रीमियम भुगतान होने पर ही ₹50 लाख की सुरक्षा बनी रहती है।',
        documentAnchorId: 'clause-sum-assured',
      },
      {
        id: 'prem',
        category: 'premium',
        color: '#771065',
        bgTint: 'rgba(119, 16, 101, 0.10)',
        label: 'Annual Premium',
        labelHi: 'वार्षिक प्रीमियम',
        value: '₹8,400 illustrative',
        detail: 'Fictional annual debit awaiting customer confirmation.',
        plainEn: 'Illustrative renewal payment of ₹8,400 is pending in this simulation.',
        plainHi: 'इस सिमुलेशन में ₹8,400 का काल्पनिक नवीनीकरण भुगतान लंबित है।',
        documentAnchorId: 'clause-premium',
      },
      {
        id: 'cont',
        category: 'continuity',
        color: '#B00061',
        bgTint: 'rgba(176, 0, 97, 0.10)',
        label: 'Continuity Risk',
        labelHi: 'निरंतरता जोखिम',
        value: 'Renewal pending',
        detail: 'Missed debit triggers reminder and insurer verification check.',
        plainEn: 'Because renewal is pending, continuing without payment risks lapsing your ₹50 lakh cover.',
        plainHi: 'नवीनीकरण लंबित होने के कारण भुगतान न करने पर ₹50 लाख का कवरेज समाप्त हो सकता है।',
        documentAnchorId: 'clause-end-date',
      },
      {
        id: 'lien',
        category: 'lien',
        color: '#D58A18',
        bgTint: 'rgba(213, 138, 24, 0.12)',
        label: 'Grace Period',
        labelHi: 'ग्रेस अवधि',
        value: 'Check policy terms',
        detail: 'Grace period duration depends on payment mode and contract terms.',
        plainEn: 'Grace period gives extra days to pay after the due date, subject to your specific policy wording.',
        plainHi: 'ग्रेस अवधि देय तिथि के बाद भुगतान के लिए अतिरिक्त समय देती है, जो पॉलिसी शर्तों के अधीन है।',
        documentAnchorId: 'clause-lien',
      },
      {
        id: 'verify',
        category: 'verification',
        color: '#B91C1C',
        bgTint: 'rgba(185, 28, 28, 0.10)',
        label: 'Action Required',
        labelHi: 'कार्रवाई आवश्यक',
        value: 'Confirm renewal status',
        detail: 'Verify debit completion directly with insurer or authorised bank.',
        plainEn: 'Please verify and complete renewal with the insurer so your family stays continuously protected.',
        plainHi: 'कृपया बीमाकर्ता के साथ नवीनीकरण की पुष्टि करें ताकि परिवार की सुरक्षा निरंतर बनी रहे।',
        documentAnchorId: 'clause-renewal',
      },
    ],
  },
};

export interface BeneficiaryRecord {
  credentialId: string;
  policyholderName: string;
  policyId: string;
  nomineeName: string;
  relationship: string;
  existingCover: string;
  insurerName: string;
  insurerHelpline: string;
  insurerEmail: string;
  demoOtp: string;
  networkLabel: string;
  assetType: string;
  validUntil: string;
}

export const SYNTHETIC_BENEFICIARY_RECORDS: Record<string, BeneficiaryRecord> = {
  'DEMO-NFT-000128': {
    credentialId: 'DEMO-NFT-000128',
    policyholderName: 'Ramesh Sharma',
    policyId: 'DEMO-SBI-2026-001',
    nomineeName: 'Ananya Sharma',
    relationship: 'Spouse',
    existingCover: '₹50 lakh',
    insurerName: 'SBI Life Insurance Company Limited (Demonstration Record)',
    insurerHelpline: '1800 267 9090 (Official Toll-Free Placeholder)',
    insurerEmail: 'claims-demo@example.invalid',
    demoOtp: '482910',
    networkLabel: 'Simulated Permissioned Ledger',
    assetType: 'Non-transferable access credential',
    validUntil: '31 Dec 2031 (Revocable)',
  },
};

export const STORY_SEGMENTS = [
  { id: 0, start: 0, end: 8, title: 'Opening — A Family Story', short: 'Family Story' },
  { id: 1, start: 8, end: 12, title: 'The Core Question', short: 'Core Question' },
  { id: 2, start: 12, end: 19, title: 'Industry Landscape', short: 'Industry' },
  { id: 3, start: 19, end: 24, title: 'Renewal & Persistency', short: 'Persistency' },
  { id: 4, start: 24, end: 31, title: 'Paradox 01 — Mortality Distance Discount', short: 'Paradox 01' },
  { id: 5, start: 31, end: 38, title: 'Paradox 02 — Protection Blindness', short: 'Paradox 02' },
  { id: 6, start: 38, end: 45, title: 'Paradox 03 — Beneficiary Paradox', short: 'Paradox 03' },
  { id: 7, start: 45, end: 51, title: 'Team Prompt!Please & Three Innovations', short: 'Three Solutions' },
  { id: 8, start: 51, end: 57, title: 'Life Balance Sheet Reveal', short: 'Balance Sheet' },
  { id: 9, start: 57, end: 62, title: 'Required Cover Formula', short: 'Formula' },
  { id: 10, start: 62, end: 66, title: 'Discounted PV Calculation', short: 'PV Math' },
  { id: 11, start: 66, end: 73, title: '₹1.50 Cr Gap & Waffle Chart', short: 'Gap & Waffle' },
  { id: 12, start: 73, end: 79, title: 'Policy X-Ray Scan', short: 'Policy X-Ray' },
  { id: 13, start: 79, end: 85, title: 'Policy Compass Insights', short: 'Compass' },
  { id: 14, start: 85, end: 90, title: 'Active Coverage Monitoring', short: 'Monitoring' },
  { id: 15, start: 90, end: 96, title: 'Second Signature Venn & Consent', short: 'Consent' },
  { id: 16, start: 96, end: 102, title: 'Simulated Blockchain & Credential', short: 'Blockchain' },
  { id: 17, start: 102, end: 110, title: 'QR Pass & Beneficiary Portal', short: 'QR Portal' },
  { id: 18, start: 110, end: 114, title: 'Commercial Impact Indicators', short: 'KPIs' },
  { id: 19, start: 114, end: 118, title: '₹100 Cr × 1 pp = ₹1 Cr', short: 'Sensitivity' },
  { id: 20, start: 118, end: 120, title: 'From Policy Purchase to Actual Protection', short: 'Closing' },
] as const;

export const STORY_TOTAL_SECONDS = 120;
