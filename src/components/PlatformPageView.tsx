import React, { useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowLeft,
  ArrowRight,
  Bot,
  Check,
  CheckCircle2,
  FileCheck2,
  Globe2,
  ShieldCheck,
  Sparkles,
  Users,
  Wallet,
} from 'lucide-react'
import {
  PLATFORM_PAGES,
  PlatformPageData,
  SecondaryActionType,
} from '../data/platformPages'
import { CountryFlag } from './CountryFlag'

interface PlatformPageViewProps {
  page: PlatformPageData
  onNavigate: (route: string) => void
  onStartHiring: () => void
  onSecondaryAction: (action: SecondaryActionType) => void
}

const PageVisualPreview: React.FC<{ page: PlatformPageData }> = ({ page }) => {
  const [payrollSent, setPayrollSent] = useState(false)
  const [aiPromptIdx, setAiPromptIdx] = useState(0)

  const aiSamples = [
    {
      prompt: 'Audit statutory notice & 13th-month rules in Brazil',
      answer:
        'Verified: 30-day base notice + 3 days/yr. FGTS (8%) & 13th-salary accrual auto-provisioned.',
    },
    {
      prompt: 'Check German contractor agreement for misclassification risk',
      answer:
        'Score: Elevated (fixed schedule). One-click AUG EOR conversion ready in 48 hours.',
    },
  ]

  switch (page.id) {
    case 'eor':
      return (
        <div className="p-6 sm:p-8 flex flex-col justify-between h-full">
          <div className="flex items-center justify-between pb-4 border-b border-white/10">
            <div className="flex items-center gap-2.5">
              <div className="h-9 w-9 rounded-xl bg-[#6366F1]/20 border border-[#6366F1]/40 flex items-center justify-center text-[#6366F1]">
                <Globe2 className="w-4 h-4" />
              </div>
              <div>
                <div className="font-mono text-[11px] uppercase tracking-wider text-indigo-300">
                  SKYWAY GLOBAL · Entity Mesh
                </div>
                <div className="text-sm font-semibold text-white">
                  Active EOR Deployments
                </div>
              </div>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#10B981]/15 border border-[#10B981]/30 px-2.5 py-1 font-mono text-[11px] text-[#10B981]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" />
              120+ Entities
            </span>
          </div>

          <div className="my-6 space-y-3">
            {[
              {
                code: 'DE',
                country: 'Germany',
                role: 'Principal Systems Engineer',
                entity: 'Skyway GmbH (AUG Licensed)',
                speed: '48h onboard',
              },
              {
                code: 'IN',
                country: 'India',
                role: 'Staff ML Platform Engineer',
                entity: 'Skyway India Pvt. Ltd. · EPF + Gratuity',
                speed: '48h onboard',
              },
              {
                code: 'GB',
                country: 'United Kingdom',
                role: 'EMEA Enterprise Lead',
                entity: 'Skyway UK Ltd. · NHS / NI Active',
                speed: '48h onboard',
              },
            ].map((row) => (
              <div
                key={row.code}
                className="flex items-center justify-between gap-3 rounded-xl bg-white/[0.04] border border-white/10 px-4 py-3"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <CountryFlag
                    code={row.code}
                    className="w-7 h-5 rounded-[3px] shrink-0 ring-1 ring-white/15"
                  />
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-white truncate">
                      {row.role}
                    </div>
                    <div className="font-mono text-[11px] text-slate-400 truncate">
                      {row.entity}
                    </div>
                  </div>
                </div>
                <div className="shrink-0 text-right">
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#10B981]/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#10B981]">
                    <Check className="w-3 h-3" />
                    Active
                  </span>
                  <div className="mt-1 font-mono text-[10px] text-slate-400">
                    {row.speed}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="h-8" />
        </div>
      )

    case 'global-payroll':
      return (
        <div className="p-6 sm:p-8 flex flex-col justify-between h-full">
          <div className="flex items-center justify-between pb-4 border-b border-white/10">
            <div className="flex items-center gap-2.5">
              <div className="h-9 w-9 rounded-xl bg-[#6366F1]/20 border border-[#6366F1]/40 flex items-center justify-center text-[#6366F1]">
                <Wallet className="w-4 h-4" />
              </div>
              <div>
                <div className="font-mono text-[11px] uppercase tracking-wider text-indigo-300">
                  Consolidated Treasury Batch
                </div>
                <div className="text-sm font-semibold text-white">
                  Monthly Multi-Currency Run
                </div>
              </div>
            </div>
            <span className="font-mono text-xs text-slate-300">
              NetSuite · Xero Synced
            </span>
          </div>

          <div className="my-6 space-y-2.5">
            {[
              { code: 'US', curr: 'USD', amt: '$142,800', staff: '14 hires' },
              { code: 'DE', curr: 'EUR', amt: '€86,400', staff: '9 hires' },
              { code: 'GB', curr: 'GBP', amt: '£61,200', staff: '7 hires' },
              { code: 'IN', curr: 'INR', amt: '₹42.6L', staff: '18 hires' },
            ].map((item) => (
              <div
                key={item.curr}
                className="flex items-center justify-between rounded-xl bg-white/[0.04] border border-white/10 px-4 py-2.5"
              >
                <div className="flex items-center gap-3">
                  <CountryFlag code={item.code} />
                  <span className="font-mono text-xs font-bold text-white">
                    {item.curr}
                  </span>
                  <span className="text-xs text-slate-400">· {item.staff}</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-mono text-sm font-semibold text-white">
                    {item.amt}
                  </span>
                  <span className="font-mono text-[10px] text-[#10B981]">
                    {payrollSent ? 'Disbursed' : 'Verified'}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="pb-12">
            <button
              type="button"
              onClick={() => setPayrollSent(!payrollSent)}
              className={`w-full rounded-xl py-2.5 font-mono text-xs font-semibold transition-all ${
                payrollSent
                  ? 'bg-[#10B981]/20 border border-[#10B981]/40 text-[#10B981]'
                  : 'bg-[#6366F1] hover:bg-[#5254e6] text-white'
              }`}
            >
              {payrollSent
                ? '✓ Consolidated Batch Settled in 100+ Currencies'
                : 'Simulate One-Click Payroll Payout →'}
            </button>
          </div>
        </div>
      )

    case 'contractor-management':
      return (
        <div className="p-6 sm:p-8 flex flex-col justify-between h-full">
          <div className="flex items-center justify-between pb-4 border-b border-white/10">
            <div className="flex items-center gap-2.5">
              <div className="h-9 w-9 rounded-xl bg-[#6366F1]/20 border border-[#6366F1]/40 flex items-center justify-center text-[#6366F1]">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <div>
                <div className="font-mono text-[11px] uppercase tracking-wider text-indigo-300">
                  AoR Indemnification Engine
                </div>
                <div className="text-sm font-semibold text-white">
                  $1,000,000 Misclassification Shield
                </div>
              </div>
            </div>
            <span className="rounded-full bg-[#10B981]/15 border border-[#10B981]/30 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#10B981]">
              AUDIT PROTECTED
            </span>
          </div>

          <div className="my-6 space-y-3">
            <div className="rounded-xl bg-white/[0.04] border border-white/10 p-4 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <CountryFlag code="BR" />
                  <span className="text-sm font-semibold text-white">
                    INV-2026-412 · São Paulo, BR
                  </span>
                </div>
                <span className="font-mono text-sm font-bold text-white">
                  $7,400
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2 pt-2 border-t border-white/10 font-mono text-[11px]">
                <div>
                  <div className="text-slate-400">Agreement</div>
                  <div className="text-white">Localized MSA</div>
                </div>
                <div>
                  <div className="text-slate-400">IP Assignment</div>
                  <div className="text-[#10B981]">Locked</div>
                </div>
                <div>
                  <div className="text-slate-400">Tax Form</div>
                  <div className="text-white">W-8BEN Verified</div>
                </div>
              </div>
            </div>

            <div className="rounded-xl bg-[#6366F1]/10 border border-[#6366F1]/30 p-3.5 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <FileCheck2 className="w-4 h-4 text-[#6366F1]" />
                <span className="text-xs text-indigo-100">
                  Convert contractor to full-time EOR anytime
                </span>
              </div>
              <span className="font-mono text-[11px] font-semibold text-[#6366F1]">
                48h Bridge
              </span>
            </div>
          </div>

          <div className="h-8" />
        </div>
      )

    case 'hris':
      return (
        <div className="p-6 sm:p-8 flex flex-col justify-between h-full">
          <div className="flex items-center justify-between pb-4 border-b border-white/10">
            <div className="flex items-center gap-2.5">
              <div className="h-9 w-9 rounded-xl bg-[#6366F1]/20 border border-[#6366F1]/40 flex items-center justify-center text-[#6366F1]">
                <Users className="w-4 h-4" />
              </div>
              <div>
                <div className="font-mono text-[11px] uppercase tracking-wider text-indigo-300">
                  SKYWAY GLOBAL HRIS
                </div>
                <div className="text-sm font-semibold text-white">
                  Unified Workforce Directory
                </div>
              </div>
            </div>
            <span className="font-mono text-xs text-[#10B981]">
              148 Active Team
            </span>
          </div>

          <div className="my-6 grid grid-cols-2 gap-3">
            {[
              {
                label: 'Onboarding Queue',
                val: '98.4%',
                sub: '12 hires active this week',
              },
              {
                label: 'Country Holiday Sync',
                val: '120+',
                sub: 'Auto-mapped PTO calendars',
              },
              {
                label: 'Expense Approvals',
                val: '42 FX',
                sub: 'Same-cycle reimbursement',
              },
              {
                label: 'Document Vault',
                val: '100%',
                sub: 'Visas, contracts & IDs',
              },
            ].map((card) => (
              <div
                key={card.label}
                className="rounded-xl bg-white/[0.04] border border-white/10 p-3.5"
              >
                <div className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                  {card.label}
                </div>
                <div className="mt-1 font-display text-2xl font-bold text-white">
                  {card.val}
                </div>
                <div className="mt-0.5 text-[11px] text-slate-400">
                  {card.sub}
                </div>
              </div>
            ))}
          </div>

          <div className="h-8" />
        </div>
      )

    case 'skyway-ai':
    default:
      return (
        <div className="relative p-6 sm:p-8 flex flex-col justify-between h-full">
          <img
            src="/images/skyway-ai-core.jpg"
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-35 mix-blend-screen"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060714] via-[#060714]/75 to-transparent"
          />

          <div className="relative z-10 flex items-center justify-between pb-4 border-b border-white/10">
            <div className="flex items-center gap-2.5">
              <div className="h-9 w-9 rounded-xl bg-[#6366F1]/25 border border-[#6366F1]/50 flex items-center justify-center text-indigo-200">
                <Bot className="w-4 h-4" />
              </div>
              <div>
                <div className="font-mono text-[11px] uppercase tracking-wider text-indigo-300">
                  Autonomous Compliance Agent
                </div>
                <div className="text-sm font-semibold text-white">
                  24/7 Pre-Payroll &amp; Labor Guard
                </div>
              </div>
            </div>
            <span className="inline-flex items-center gap-1 rounded-full bg-[#6366F1]/25 border border-[#6366F1]/40 px-2.5 py-0.5 font-mono text-[10px] text-indigo-200">
              <Sparkles className="w-3 h-3" />
              ONLINE
            </span>
          </div>

          <div className="relative z-10 my-6 space-y-3">
            <div className="rounded-xl bg-[#060714]/85 backdrop-blur-md border border-white/15 p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#10B981]">
                  ● Live Agent Query
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setAiPromptIdx((prev) => (prev + 1) % aiSamples.length)
                  }
                  className="font-mono text-[11px] text-[#6366F1] hover:text-indigo-300"
                >
                  Next prompt →
                </button>
              </div>
              <div className="text-sm font-medium text-white">
                “{aiSamples[aiPromptIdx].prompt}”
              </div>
              <div className="text-xs text-slate-300 border-l-2 border-[#6366F1] pl-3 leading-relaxed">
                {aiSamples[aiPromptIdx].answer}
              </div>
            </div>
          </div>

          <div className="h-8" />
        </div>
      )
  }
}

export const PlatformPageView: React.FC<PlatformPageViewProps> = ({
  page,
  onNavigate,
  onStartHiring,
  onSecondaryAction,
}) => {
  return (
    <motion.section
      key={page.id}
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      className="relative min-h-[calc(100vh-92px)] bg-[#F8FAFC] text-[#0F1056] overflow-hidden pt-8 pb-20 sm:pt-12 sm:pb-24"
    >
      {/* Subtle Light Mesh Background matching Hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[620px] bg-[radial-gradient(ellipse_75%_60%_at_75%_20%,rgba(99,102,241,0.12),transparent_70%),radial-gradient(ellipse_50%_50%_at_15%_30%,rgba(15,16,86,0.05),transparent_70%)]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Breadcrumb Back Link & Quick Switcher */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => onNavigate('/')}
            className="group inline-flex items-center gap-2 py-1 font-instrument text-xs font-medium text-[#0F1056]/80 hover:text-[#6366F1] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-[#6366F1] transition-transform group-hover:-translate-x-0.5" />
            <span>Back to SKYWAY GLOBAL</span>
          </button>

          <div className="hidden md:flex items-center gap-1.5">
            {PLATFORM_PAGES.map((item) => {
              const active = item.id === page.id
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate(item.route)}
                  className={`rounded-full px-3.5 py-1.5 font-instrument text-[11px] font-medium transition-all ${
                    active
                      ? 'bg-[#6366F1] text-white shadow-sm'
                      : 'bg-white text-[#475569] hover:text-[#0F1056] border border-[#0F1056]/10'
                  }`}
                >
                  {item.shortTitle}
                </button>
              )
            })}
          </div>
        </div>

        {/* 2-Column Split Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column */}
          <div className="lg:col-span-6 space-y-6">
            {/* Eyebrow Badge */}
            <div className="inline-flex items-center gap-2 rounded-full bg-white border border-[#0F1056]/10 px-3.5 py-1.5 shadow-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-[#6366F1]" />
              <span className="font-instrument text-[11px] font-semibold uppercase tracking-wider text-[#0F1056]">
                {page.eyebrow}
              </span>
            </div>

            {/* Headline & Subheadline */}
            <div className="space-y-4">
              <h1 className="font-display text-[1.55rem] sm:text-4xl lg:text-[2.2rem] xl:text-[2.7rem] font-extrabold tracking-tight text-[#0F1056] leading-[1.34] whitespace-nowrap">
                {page.headline}
              </h1>
              <p className="text-base sm:text-lg text-[#475569] leading-relaxed max-w-xl">
                {page.subheadline}
              </p>
            </div>

            {/* Transparent Pricing Pill */}
            <div className="inline-flex items-center rounded-xl bg-white border-2 border-[#6366F1]/25 px-4 py-2.5 font-instrument text-xs sm:text-sm font-semibold text-[#0F1056] shadow-sm">
              {page.pricingPill}
            </div>

            {/* 4 Emerald Checkmarks */}
            <ul className="space-y-3 pt-1">
              {page.checkmarks.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-3 text-sm sm:text-[15px] text-[#0F1056]/90"
                >
                  <CheckCircle2
                    className="w-5 h-5 text-[#10B981] shrink-0 mt-0.5"
                    strokeWidth={2}
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            {/* Dual CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
              <button
                type="button"
                onClick={onStartHiring}
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#6366F1] hover:bg-[#5254e6] px-7 py-3.5 text-sm sm:text-base font-semibold text-white shadow-[0_12px_32px_-8px_rgba(99,102,241,0.65)] transition-all active:scale-[0.98]"
              >
                <span>{page.primaryCta.replace(' →', '')}</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </button>

              <button
                type="button"
                onClick={() => onSecondaryAction(page.secondaryAction)}
                className="inline-flex items-center justify-center rounded-full bg-white hover:bg-slate-50 border border-[#0F1056]/15 px-7 py-3.5 text-sm sm:text-base font-semibold text-[#0F1056] shadow-sm transition-all"
              >
                {page.secondaryCta}
              </button>
            </div>
          </div>

          {/* Right Column: High-Contrast Dark Showcase Card + Bottom-Left Floating Status Bar */}
          <div className="lg:col-span-6">
            <div className="relative rounded-2xl bg-gradient-to-br from-[#0F1056] via-[#0B0D44] to-[#07082E] border border-[#0F1056]/15 shadow-[0_24px_64px_-16px_rgba(15,16,86,0.35)] overflow-hidden min-h-[380px] sm:min-h-[430px] flex flex-col justify-between text-white">
              <PageVisualPreview page={page} />

              {/* Bottom-Left Floating Dark Glass Status Bar */}
              <div className="absolute bottom-4 left-4 right-4 sm:right-auto sm:max-w-[92%] z-20 rounded-xl bg-[#07082E]/90 backdrop-blur-xl border border-white/15 px-4 py-2.5 shadow-lg">
                <span className="font-mono text-[11px] sm:text-xs font-medium text-slate-200">
                  {page.floatingBadge}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom 3-Step Process Strip */}
        <div className="mt-16 sm:mt-20 pt-12 border-t border-[#0F1056]/[0.08]">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {page.steps.map((step) => (
              <div
                key={step.number}
                className="rounded-2xl bg-white border-2 border-[#0F1056]/[0.14] p-6 hover:border-[#6366F1]/55 hover:-translate-y-0.5 hover:shadow-[0_16px_40px_-14px_rgba(99,102,241,0.2)] transition-all duration-200"
              >
                <div className="font-instrument text-xs font-semibold uppercase tracking-wider text-[#6366F1] mb-3">
                  {step.number} / {step.title}
                </div>
                <p className="text-sm text-[#475569] leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.section>
  )
}
