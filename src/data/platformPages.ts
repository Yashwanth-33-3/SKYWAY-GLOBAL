export type PlatformPageId =
  | 'eor'
  | 'global-payroll'
  | 'contractor-management'
  | 'hris'
  | 'skyway-ai'

export type SecondaryActionType =
  | 'quiz'
  | 'calculator'
  | 'demo'
  | 'ai-copilot'

export interface PlatformPageData {
  id: PlatformPageId
  route: string
  aliases?: string[]
  shortTitle: string
  shortDesc: string
  eyebrow: string
  headline: string
  subheadline: string
  pricingPill: string
  checkmarks: string[]
  primaryCta: string
  secondaryCta: string
  secondaryAction: SecondaryActionType
  floatingBadge: string
  steps: {
    number: string
    title: string
    description: string
  }[]
}

export const PLATFORM_PAGES: PlatformPageData[] = [
  {
    id: 'eor',
    route: '/platform/eor',
    shortTitle: 'Employer of Record',
    shortDesc: 'Hire legally in 120+ countries without local entities',
    eyebrow: 'TIER 03 · EMPLOYER OF RECORD (EOR)',
    headline: 'Employer of Record (EOR)',
    subheadline:
      'Hire full-time employees anywhere without opening local entities. We handle localized contracts, statutory taxes, and labor law compliance while saving $100k+ per country.',
    pricingPill: '⚡ TRANSPARENT PRICING: $349 / month',
    checkmarks: [
      'Save $100k+ per country by bypassing local entity setup',
      '48-hour onboarding with localized, labor-law compliant contracts',
      'Statutory taxes & benefits administration (EPF, NHS/NI, SSS, FGTS)',
      'Zero upfront salary deposits—single consolidated monthly invoice',
    ],
    primaryCta: 'Start Hiring Free →',
    secondaryCta: 'Take 2-Min Risk Quiz',
    secondaryAction: 'quiz',
    floatingBadge: '🌐 Local Entity Active · 120+ Countries · 100% Compliant',
    steps: [
      {
        number: '01',
        title: 'Select Country & Role',
        description:
          'Promote an existing contractor or hire new full-time talent directly in 120+ countries.',
      },
      {
        number: '02',
        title: 'Sign Local Contract',
        description:
          'SKYWAY GLOBAL generates country-compliant employment agreements in hours.',
      },
      {
        number: '03',
        title: 'Run Compliant Payroll',
        description:
          'We handle local taxes, statutory benefits, and payslips automatically every month.',
      },
    ],
  },
  {
    id: 'global-payroll',
    route: '/platform/global-payroll',
    shortTitle: 'Global Payroll',
    shortDesc: 'One-click local currency payroll across entities',
    eyebrow: 'UNIFIED TREASURY · GLOBAL PAYROLL',
    headline: 'Global Payroll',
    subheadline:
      'Consolidate international payroll in one click and pay teams in local currencies across your entities, ours, or a hybrid model.',
    pricingPill: '⚡ TRANSPARENT PRICING: $29 / employee / month',
    checkmarks: [
      'One-click multi-country payroll across owned, EOR, or hybrid entities',
      'Automated local currency payouts in 100+ currencies with real-time FX',
      'Built-in statutory tax filings, withholdings, and automated payslips',
      'Direct accounting sync with NetSuite, Xero, and QuickBooks',
    ],
    primaryCta: 'Start Hiring Free →',
    secondaryCta: 'Calculate Payroll Cost',
    secondaryAction: 'calculator',
    floatingBadge: '● Multi-Currency Run Ready · USD · EUR · GBP · INR · SGD',
    steps: [
      {
        number: '01',
        title: 'Connect Entities',
        description:
          'Link your existing local entities, SKYWAY EOR hires, or both in one workspace.',
      },
      {
        number: '02',
        title: 'Review & Approve',
        description:
          'Verify gross-to-net calculations, bonuses, and local tax deductions in one view.',
      },
      {
        number: '03',
        title: 'One-Click Payout',
        description:
          'Fund a single consolidated invoice while employees get paid on time in local currency.',
      },
    ],
  },
  {
    id: 'contractor-management',
    route: '/platform/contractor-management',
    aliases: ['/platform/aor'],
    shortTitle: 'Contractor Management',
    shortDesc: 'Automated invoicing & misclassification shield',
    eyebrow: 'TIER 02 · CONTRACTOR MANAGEMENT & AOR',
    headline: 'Contractor Management',
    subheadline:
      'Onboard and pay global contractors with automated invoicing, localized agreements, and built-in misclassification protection.',
    pricingPill:
      '⚡ TRANSPARENT PRICING: $49 / month (or $149/mo with $1M AoR Shield)',
    checkmarks: [
      'Up to $1M misclassification audit & penalty indemnification',
      'Automated contractor invoicing and instant global payouts',
      'Ironclad localized agreements with global IP assignment',
      "Seamless 48-hour bridge to Full-Time EOR when you're ready",
    ],
    primaryCta: 'Start Hiring Free →',
    secondaryCta: 'Take 2-Min Risk Quiz',
    secondaryAction: 'quiz',
    floatingBadge:
      '🛡️ 100% Misclassification Protected · Auto-Invoicing Active',
    steps: [
      {
        number: '01',
        title: 'Assess & Onboard',
        description:
          'Automated risk scoring verifies compliance and issues localized contractor agreements.',
      },
      {
        number: '02',
        title: 'Protect & Pay',
        description:
          'SKYWAY GLOBAL handles automated invoicing, IP protection, and local currency payouts.',
      },
      {
        number: '03',
        title: 'Scale to Full-Time',
        description:
          'Convert any contractor to a full-time EOR employee anytime in one click.',
      },
    ],
  },
  {
    id: 'hris',
    route: '/platform/hris',
    shortTitle: 'Skyway Global HRIS',
    shortDesc: 'Unified onboarding, PTO, expenses & benefits',
    eyebrow: 'WORKFORCE OS · SKYWAY GLOBAL HRIS',
    headline: 'Skyway Global HRIS',
    subheadline:
      'Complete visibility over your distributed workforce—manage onboarding, time off, expenses, benefits, and reviews in one place.',
    pricingPill: '⚡ TRANSPARENT PRICING: Included Free with EOR & Payroll',
    checkmarks: [
      'Unified global directory for EOR employees, local staff, and contractors',
      'Country-aware PTO tracking, local holiday calendars, and expense approvals',
      'Centralized document vault for contracts, visas, and compliance records',
      'Structured performance reviews, org charts, and headcount analytics',
    ],
    primaryCta: 'Start Hiring Free →',
    secondaryCta: 'Explore Live Demo',
    secondaryAction: 'demo',
    floatingBadge:
      '● Global Workforce Synced · Onboarding · PTO · Expenses · Reviews',
    steps: [
      {
        number: '01',
        title: 'Centralize Team Data',
        description:
          'Import your distributed workforce into a single source of truth in minutes.',
      },
      {
        number: '02',
        title: 'Automate Workflows',
        description:
          'Streamline onboarding checklists, time-off requests, and expense approvals.',
      },
      {
        number: '03',
        title: 'Track & Optimize',
        description:
          'Monitor global headcount costs, retention, and performance reviews effortlessly.',
      },
    ],
  },
  {
    id: 'skyway-ai',
    route: '/platform/skyway-ai',
    shortTitle: 'Skyway AI',
    shortDesc: '24/7 autonomous HR & compliance intelligence',
    eyebrow: '24/7 AUTONOMOUS AGENT · SKYWAY AI',
    headline: 'Skyway AI',
    subheadline:
      'Your always-on digital HR & compliance specialist automating onboarding workflows, payroll checks, and employee support 24/7.',
    pricingPill: '⚡ TRANSPARENT PRICING: Included 24/7 Across All Plans',
    checkmarks: [
      '24/7 instant answers on local labor laws, tax rules, and statutory benefits',
      'Automated pre-payroll anomaly detection and compliance audits',
      'Self-serve employee support for payslips, PTO balances, and onboarding',
      'Proactive alerts for expiring visas, contract renewals, and law changes',
    ],
    primaryCta: 'Start Hiring Free →',
    secondaryCta: 'Try Skyway AI',
    secondaryAction: 'ai-copilot',
    floatingBadge: '✦ Skyway AI Active · 24/7 Compliance & Payroll Monitoring',
    steps: [
      {
        number: '01',
        title: 'Ask or Automate',
        description:
          'Query country-specific labor laws or trigger onboarding workflows in plain English.',
      },
      {
        number: '02',
        title: 'Continuous Audits',
        description:
          'Skyway AI scans payroll runs and worker classifications for errors before payout.',
      },
      {
        number: '03',
        title: '24/7 Team Support',
        description:
          'Employees get instant, accurate answers in their local time zone without waiting on HR.',
      },
    ],
  },
]

export function getPlatformPageByPath(
  pathname: string
): PlatformPageData | null {
  const normalized = pathname.replace(/\/+$/, '') || '/'
  return (
    PLATFORM_PAGES.find(
      (page) =>
        page.route === normalized ||
        (page.aliases && page.aliases.includes(normalized))
    ) ?? null
  )
}
