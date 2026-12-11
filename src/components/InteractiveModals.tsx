import React, { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowRight,
  Bot,
  Briefcase,
  CheckCircle2,
  FileText,
  Globe,
  Lock,
  ShieldAlert,
  Sparkles,
  X,
} from 'lucide-react'
import { COUNTRY_HUBS } from '../data/countries'
import { BLOG_POSTS, CAREER_ROLES } from '../data/resourcesData'
import { formatCurrency } from './CostCalculatorPreview'
import { CountryFlag } from './CountryFlag'
import { ModalType } from './Navbar'

interface InteractiveModalsProps {
  activeModal: ModalType
  onClose: () => void
  onSwitchModal: (next: ModalType) => void
  onNavigate: (route: string) => void
  selectedCountryId: string
  annualSalaryUSD: number
}

export const InteractiveModals: React.FC<InteractiveModalsProps> = ({
  activeModal,
  onClose,
  onSwitchModal,
  onNavigate,
  selectedCountryId,
  annualSalaryUSD,
}) => {
  const [submitted, setSubmitted] = useState(false)
  const [email, setEmail] = useState('')
  const [company, setCompany] = useState('')
  const [hireCount, setHireCount] = useState('2–10 global hires')
  const [quizAnswers, setQuizAnswers] = useState<boolean[]>([false, false, false])
  const [aiQuestion, setAiQuestion] = useState('')
  const [aiResponse, setAiResponse] = useState(
    'Ask me about statutory notice periods, employer taxes, visa rules, or contractor misclassification in 120+ countries.'
  )

  useEffect(() => {
    setSubmitted(false)
  }, [activeModal])

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    if (activeModal) {
      window.addEventListener('keydown', onKeyDown)
      document.body.style.overflow = 'hidden'
    }
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = ''
    }
  }, [activeModal, onClose])

  const country =
    COUNTRY_HUBS.find((c) => c.id === selectedCountryId) ?? COUNTRY_HUBS[2]
  const safeSalary = Math.max(15000, Math.min(500000, annualSalaryUSD || 0))
  const annualTax = safeSalary * country.employerTaxRate
  const totalAnnual = safeSalary + annualTax

  return (
    <AnimatePresence>
      {activeModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#07082E]/70 backdrop-blur-md"
          />

          {/* Modal Surface */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className={`relative z-10 w-full max-h-[88vh] overflow-y-auto rounded-3xl bg-white border border-[#0F1056]/10 shadow-[0_32px_90px_-15px_rgba(7,8,46,0.45)] ${
              activeModal === 'pricing'
                ? 'max-w-5xl p-5 sm:p-7 lg:p-8'
                : 'max-w-2xl p-6 sm:p-8'
            }`}
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="absolute right-5 top-5 rounded-full p-2 text-[#475569] hover:bg-slate-100 hover:text-[#0F1056] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Demo / Contact Sales */}
            {(activeModal === 'demo' || activeModal === 'sales') && (
              <div>
                <div className="inline-flex items-center gap-2 rounded-full bg-[#6366F1]/10 px-3 py-1 mb-4">
                  <Sparkles className="w-3.5 h-3.5 text-[#6366F1]" />
                  <span className="font-instrument text-[11px] font-semibold uppercase tracking-wider text-[#6366F1]">
                    {activeModal === 'demo'
                      ? 'Executive Platform Walkthrough'
                      : 'Global Expansion Advisory'}
                  </span>
                </div>

                {!submitted ? (
                  <>
                    <h3 className="font-display text-2xl sm:text-3xl font-extrabold leading-[1.35] text-[#0F1056]">
                      {activeModal === 'demo'
                        ? 'Book Your SKYWAY GLOBAL Demo'
                        : 'Talk With Our Global Sales Team'}
                    </h3>
                    <p className="mt-2 text-sm text-[#475569]">
                      See how to onboard full-time employees and contractors in
                      120+ countries within 2–5 business days.
                    </p>

                    <form
                      onSubmit={(e) => {
                        e.preventDefault()
                        setSubmitted(true)
                      }}
                      className="mt-6 space-y-4"
                    >
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-semibold text-[#0F1056] mb-1.5">
                            Work Email
                          </label>
                          <input
                            type="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="alex@company.com"
                            className="w-full rounded-xl border border-[#0F1056]/15 px-3.5 py-2.5 text-sm text-[#0F1056] focus:outline-none focus:ring-2 focus:ring-[#6366F1]"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-[#0F1056] mb-1.5">
                            Company Name
                          </label>
                          <input
                            type="text"
                            required
                            value={company}
                            onChange={(e) => setCompany(e.target.value)}
                            placeholder="Acme Technologies"
                            className="w-full rounded-xl border border-[#0F1056]/15 px-3.5 py-2.5 text-sm text-[#0F1056] focus:outline-none focus:ring-2 focus:ring-[#6366F1]"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-[#0F1056] mb-1.5">
                          Planned International Team Size
                        </label>
                        <select
                          value={hireCount}
                          onChange={(e) => setHireCount(e.target.value)}
                          className="w-full rounded-xl border border-[#0F1056]/15 px-3.5 py-2.5 text-sm text-[#0F1056] bg-white focus:outline-none focus:ring-2 focus:ring-[#6366F1]"
                        >
                          <option>1 global hire (Testing market)</option>
                          <option>2–10 global hires</option>
                          <option>11–50 global hires</option>
                          <option>50+ Enterprise hybrid payroll</option>
                        </select>
                      </div>

                      <button
                        type="submit"
                        className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#6366F1] hover:bg-[#5254e6] px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_28px_-6px_rgba(99,102,241,0.6)] transition-all"
                      >
                        <span>
                          {activeModal === 'demo'
                            ? 'Confirm Demo Request'
                            : 'Connect With Specialist'}
                        </span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </form>
                  </>
                ) : (
                  <div className="py-6 text-center space-y-3">
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                      <CheckCircle2 className="w-6 h-6" />
                    </div>
                    <h3 className="font-display text-2xl font-bold leading-[1.35] text-[#0F1056]">
                      Strategy Session Scheduled
                    </h3>
                    <p className="text-sm text-[#475569] max-w-md mx-auto">
                      We&apos;ve sent a calendar invite and custom country
                      compliance brief to{' '}
                      <span className="font-semibold text-[#0F1056]">
                        {email || 'your inbox'}
                      </span>{' '}
                      for{' '}
                      <span className="font-semibold text-[#0F1056]">
                        {company || 'your team'}
                      </span>{' '}
                      ({hireCount}).
                    </p>
                    <button
                      type="button"
                      onClick={onClose}
                      className="mt-2 rounded-full bg-[#0F1056] px-6 py-2.5 text-xs font-semibold text-white"
                    >
                      Back to SKYWAY GLOBAL
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* Login Modal */}
            {activeModal === 'login' && (
              <div className="space-y-5">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#0F1056] text-white">
                    <Globe className="w-4 h-4 text-[#6366F1]" />
                  </div>
                  <span className="font-display text-lg font-extrabold text-[#0F1056]">
                    SKYWAY <span className="text-[#6366F1]">GLOBAL</span>
                  </span>
                </div>

                <div>
                  <h3 className="font-display text-2xl font-bold leading-[1.35] text-[#0F1056]">
                    Sign in to your workspace
                  </h3>
                  <p className="mt-1 text-sm text-[#475569]">
                    Access global payroll runs, active EOR contracts, and Skyway
                    AI.
                  </p>
                </div>

                {!submitted ? (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault()
                      setSubmitted(true)
                    }}
                    className="space-y-4"
                  >
                    <div>
                      <label className="block text-xs font-semibold text-[#0F1056] mb-1.5">
                        Work Email
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@company.com"
                        className="w-full rounded-xl border border-[#0F1056]/15 px-3.5 py-2.5 text-sm text-[#0F1056] focus:outline-none focus:ring-2 focus:ring-[#6366F1]"
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#0F1056] hover:bg-[#191b7a] px-6 py-3 text-sm font-semibold text-white transition-colors"
                    >
                      <Lock className="w-4 h-4 text-[#6366F1]" />
                      <span>Continue with SSO / Magic Link</span>
                    </button>
                  </form>
                ) : (
                  <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-4 text-sm text-emerald-900">
                    One-time sign-in link dispatched to{' '}
                    <span className="font-semibold">{email}</span>.
                  </div>
                )}
              </div>
            )}

            {/* Pricing Modal */}
            {activeModal === 'pricing' && (
              <div>
                {/* Header */}
                <div className="w-full mb-5 sm:mb-6">
                  <div className="inline-flex items-center gap-2 rounded-full bg-[#F8FAFC] border border-[#0F1056]/10 px-3 py-1 mb-2.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#6366F1]" />
                    <span className="font-instrument text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0F1056]">
                      Transparent Flat-Fee Pricing
                    </span>
                  </div>
                  <h3 className="pr-10 font-display text-2xl sm:text-3xl font-extrabold leading-[1.28] text-[#0F1056]">
                    Simple, Predictable Global Employment
                  </h3>
                  <p className="mt-1.5 w-full text-sm text-[#475569] leading-relaxed">
                    Zero entity setup retainers, zero hidden FX markups, and zero
                    upfront salary deposits. Skyway Global HRIS and 24/7 Skyway AI
                    are included across every plan.
                  </p>
                </div>

                {/* 3 Spacious Tier Cards */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 pt-2.5">
                  {/* Contractor Management */}
                  <div className="rounded-2xl border-2 border-[#0F1056]/[0.14] hover:border-[#6366F1]/55 bg-[#F8FAFC]/70 hover:bg-white p-5 sm:p-6 flex flex-col justify-between transition-all duration-200">
                    <div>
                      <span className="font-instrument text-[11px] font-semibold uppercase tracking-[0.12em] text-[#6366F1]">
                        Contractor &amp; AoR
                      </span>
                      <h4 className="mt-1.5 font-display text-lg font-bold leading-[1.3] text-[#0F1056]">
                        Contractor Management
                      </h4>

                      <div className="mt-3 flex items-baseline gap-1.5">
                        <span className="font-display text-3xl sm:text-[2rem] font-extrabold tracking-tight text-[#0F1056]">
                          $49
                        </span>
                        <span className="text-xs sm:text-sm font-medium text-[#475569]">
                          / contractor / mo
                        </span>
                      </div>
                      <p className="mt-1 text-xs font-medium text-[#64748B]">
                        Or $149/mo with $1M AoR Shield
                      </p>

                      <ul className="mt-4 pt-4 border-t border-[#0F1056]/10 space-y-2">
                        {[
                          'Automated global contractor invoicing',
                          'Localized agreements & IP assignment',
                          'One-click payouts in 100+ currencies',
                          '48-hour upgrade to full-time EOR',
                        ].map((feat) => (
                          <li
                            key={feat}
                            className="flex items-start gap-2 text-[13px] text-[#475569]"
                          >
                            <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <button
                      type="button"
                      onClick={() => onSwitchModal('demo')}
                      className="mt-5 w-full inline-flex items-center justify-center gap-2 rounded-full border-2 border-[#0F1056]/15 bg-white hover:bg-[#0F1056]/[0.04] hover:border-[#0F1056]/30 py-2.5 px-5 text-sm font-semibold text-[#0F1056] transition-all"
                    >
                      <span>Get Started</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Employer of Record (Featured Navy/Indigo Card) */}
                  <div className="relative rounded-2xl border-2 border-[#6366F1] bg-gradient-to-br from-[#0F1056] via-[#191C7A] to-[#07082E] p-5 sm:p-6 text-white flex flex-col justify-between shadow-[0_24px_60px_-15px_rgba(99,102,241,0.45)]">
                    <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#6366F1] border border-indigo-300/35 px-3.5 py-0.5 font-instrument text-[10px] font-semibold uppercase tracking-[0.14em] text-white shadow-[0_8px_20px_-4px_rgba(99,102,241,0.75)]">
                      Most Popular
                    </span>
                    <div>
                      <span className="font-instrument text-[11px] font-semibold uppercase tracking-[0.12em] text-indigo-200">
                        Core Platform · EOR
                      </span>
                      <h4 className="mt-1.5 font-display text-lg font-bold leading-[1.3] text-white">
                        Employer of Record
                      </h4>

                      <div className="mt-3 flex items-baseline gap-1.5">
                        <span className="font-display text-3xl sm:text-[2rem] font-extrabold tracking-tight text-white">
                          $349
                        </span>
                        <span className="text-xs sm:text-sm font-medium text-indigo-200">
                          / employee / mo
                        </span>
                      </div>
                      <p className="mt-1 text-xs font-medium text-indigo-200/80">
                        Bypass $100k+ local entity setup costs
                      </p>

                      <ul className="mt-4 pt-4 border-t border-white/15 space-y-2">
                        {[
                          'Legal employment across 120+ countries',
                          '48-hour labor-law compliant contracts',
                          'Statutory taxes, payroll & local benefits',
                          'Skyway HRIS & 24/7 Skyway AI included',
                        ].map((feat) => (
                          <li
                            key={feat}
                            className="flex items-start gap-2 text-[13px] text-slate-200"
                          >
                            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <button
                      type="button"
                      onClick={() => onSwitchModal('demo')}
                      className="mt-5 w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#6366F1] hover:bg-[#5254e6] py-2.5 px-5 text-sm font-semibold text-white shadow-[0_12px_30px_-6px_rgba(99,102,241,0.65)] transition-all"
                    >
                      <span>Start Hiring Free</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Global Payroll */}
                  <div className="rounded-2xl border-2 border-[#0F1056]/[0.14] hover:border-[#6366F1]/55 bg-[#F8FAFC]/70 hover:bg-white p-5 sm:p-6 flex flex-col justify-between transition-all duration-200">
                    <div>
                      <span className="font-instrument text-[11px] font-semibold uppercase tracking-[0.12em] text-[#6366F1]">
                        Unified Treasury
                      </span>
                      <h4 className="mt-1.5 font-display text-lg font-bold leading-[1.3] text-[#0F1056]">
                        Global Payroll
                      </h4>

                      <div className="mt-3 flex items-baseline gap-1.5">
                        <span className="font-display text-3xl sm:text-[2rem] font-extrabold tracking-tight text-[#0F1056]">
                          $29
                        </span>
                        <span className="text-xs sm:text-sm font-medium text-[#475569]">
                          / employee / mo
                        </span>
                      </div>
                      <p className="mt-1 text-xs font-medium text-[#64748B]">
                        For owned, EOR, or hybrid entities
                      </p>

                      <ul className="mt-4 pt-4 border-t border-[#0F1056]/10 space-y-2">
                        {[
                          'One-click multi-country payroll runs',
                          'Real-time FX across 100+ currencies',
                          'Automated statutory filings & payslips',
                          'NetSuite, Xero & QuickBooks sync',
                        ].map((feat) => (
                          <li
                            key={feat}
                            className="flex items-start gap-2 text-[13px] text-[#475569]"
                          >
                            <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <button
                      type="button"
                      onClick={() => onSwitchModal('sales')}
                      className="mt-5 w-full inline-flex items-center justify-center gap-2 rounded-full border-2 border-[#0F1056]/15 bg-white hover:bg-[#0F1056]/[0.04] hover:border-[#0F1056]/30 py-2.5 px-5 text-sm font-semibold text-[#0F1056] transition-all"
                    >
                      <span>Contact Sales</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Bottom Included Strip */}
                <div className="mt-5 pt-4 border-t border-[#0F1056]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs sm:text-[13px] text-[#475569]">
                    <span className="inline-flex items-center gap-1.5 font-medium text-[#0F1056]">
                      <CheckCircle2 className="w-4 h-4 text-[#6366F1]" />
                      Skyway HRIS &amp; 24/7 AI included
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-medium text-[#0F1056]">
                      <CheckCircle2 className="w-4 h-4 text-[#6366F1]" />
                      No salary deposits
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-medium text-[#0F1056]">
                      <CheckCircle2 className="w-4 h-4 text-[#6366F1]" />
                      Cancel anytime
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSwitchModal('sales')}
                    className="inline-flex items-center gap-1.5 text-xs sm:text-[13px] font-semibold text-[#6366F1] hover:text-[#4F46E5] transition-colors shrink-0 self-start sm:self-auto"
                  >
                    <span>Need custom enterprise volume? Talk to Sales</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* Cost Breakdown Modal */}
            {activeModal === 'cost-breakdown' && (
              <div className="space-y-5">
                <div className="flex items-center gap-3">
                  <CountryFlag
                    code={country.code}
                    className="w-10 h-7 rounded-md shrink-0 overflow-hidden shadow-sm ring-1 ring-[#0F1056]/15"
                  />
                  <div>
                    <span className="font-instrument text-[11px] font-semibold uppercase tracking-wider text-[#6366F1]">
                      Itemized EOR Cost Breakdown
                    </span>
                    <h3 className="font-display text-2xl font-extrabold leading-[1.35] text-[#0F1056]">
                      {country.name} · {formatCurrency(safeSalary)} Gross / yr
                    </h3>
                  </div>
                </div>

                <div className="rounded-2xl border border-[#0F1056]/10 bg-[#F8FAFC] divide-y divide-[#0F1056]/[0.07]">
                  <div className="flex items-center justify-between px-4 py-3 text-sm">
                    <span className="font-medium text-[#0F1056]">
                      Base Gross Annual Salary
                    </span>
                    <span className="font-instrument font-semibold text-[#0F1056]">
                      {formatCurrency(safeSalary)}
                    </span>
                  </div>
                  {country.taxBreakdown.map((item) => (
                    <div
                      key={item.label}
                      className="flex items-center justify-between px-4 py-2.5 text-xs sm:text-sm"
                    >
                      <span className="text-[#475569]">
                        {item.label}{' '}
                        <span className="font-instrument text-[11px] text-[#6366F1]">
                          ({(item.rate * 100).toFixed(2)}%)
                        </span>
                      </span>
                      <span className="font-instrument font-medium text-[#0F1056]">
                        {formatCurrency(safeSalary * item.rate)}
                      </span>
                    </div>
                  ))}
                  <div className="flex items-center justify-between px-4 py-3.5 bg-[#0F1056] text-white rounded-b-2xl">
                    <div>
                      <div className="text-xs text-indigo-200">
                        Total Annual Employment Cost
                      </div>
                      <div className="font-instrument text-[11px] text-emerald-300">
                        Saves $100,000+ vs. incorporating a local entity
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-instrument text-lg font-bold">
                        {formatCurrency(totalAnnual)} / yr
                      </div>
                      <div className="font-instrument text-xs text-indigo-200">
                        {formatCurrency(totalAnnual / 12)} / mo
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => onSwitchModal('demo')}
                    className="inline-flex items-center gap-2 rounded-full bg-[#6366F1] hover:bg-[#5254e6] px-6 py-2.5 text-sm font-semibold text-white"
                  >
                    <span>Hire in {country.name}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* Resources: Blog */}
            {activeModal === 'resources-blog' && (
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 text-[#6366F1] font-instrument text-xs font-semibold uppercase">
                  <FileText className="w-4 h-4" />
                  <span>SKYWAY Intelligence Briefings</span>
                </div>
                <h3 className="font-display text-2xl font-extrabold leading-[1.35] text-[#0F1056]">
                  Global Hiring Playbooks &amp; Legal Updates
                </h3>
                <div className="space-y-3">
                  {BLOG_POSTS.map((post) => (
                    <div
                      key={post.title}
                      className="rounded-2xl border border-[#0F1056]/10 bg-[#F8FAFC] p-4 hover:border-[#6366F1]/40 transition-colors"
                    >
                      <div className="flex items-center justify-between font-instrument text-[11px] text-[#6366F1] mb-1">
                        <span>{post.tag}</span>
                        <span className="text-[#475569]">{post.read}</span>
                      </div>
                      <div className="font-display text-sm font-bold text-[#0F1056]">
                        {post.title}
                      </div>
                    </div>
                  ))}
                </div>
                <div className="pt-2 flex justify-end">
                  <button
                    type="button"
                    onClick={() => {
                      onClose()
                      onNavigate('/resources/blog')
                    }}
                    className="group inline-flex items-center gap-2 rounded-full bg-[#0F1056] hover:bg-[#6366F1] px-5 py-2.5 text-xs sm:text-sm font-semibold text-white transition-colors"
                  >
                    <span>View More</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                  </button>
                </div>
              </div>
            )}

            {/* Resources: Careers */}
            {activeModal === 'resources-careers' && (
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 text-[#6366F1] font-instrument text-xs font-semibold uppercase">
                  <Briefcase className="w-4 h-4" />
                  <span>Remote-First Across 40+ Countries</span>
                </div>
                <h3 className="font-display text-2xl font-extrabold leading-[1.35] text-[#0F1056]">
                  Build the Infrastructure for Borderless Work
                </h3>
                <div className="space-y-2.5">
                  {CAREER_ROLES.map((job) => (
                    <div
                      key={job.role}
                      className="flex items-center justify-between gap-4 rounded-2xl border border-[#0F1056]/10 bg-[#F8FAFC] p-4"
                    >
                      <div>
                        <div className="font-display text-sm font-bold text-[#0F1056]">
                          {job.role}
                        </div>
                        <div className="text-xs text-[#475569]">{job.loc}</div>
                      </div>
                      <button
                        type="button"
                        onClick={() => onSwitchModal('sales')}
                        className="shrink-0 rounded-full bg-[#0F1056] px-4 py-1.5 text-xs font-semibold text-white hover:bg-[#6366F1] transition-colors"
                      >
                        Apply
                      </button>
                    </div>
                  ))}
                </div>
                <div className="pt-2 flex justify-end">
                  <button
                    type="button"
                    onClick={() => {
                      onClose()
                      onNavigate('/resources/careers')
                    }}
                    className="group inline-flex items-center gap-2 rounded-full bg-[#0F1056] hover:bg-[#6366F1] px-5 py-2.5 text-xs sm:text-sm font-semibold text-white transition-colors"
                  >
                    <span>View All</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                  </button>
                </div>
              </div>
            )}

            {/* 2-Min Misclassification Risk Quiz */}
            {activeModal === 'quiz' && (() => {
              const riskScore = quizAnswers.filter(Boolean).length
              const riskLabel =
                riskScore >= 2
                  ? 'High Misclassification Risk — EOR Recommended ($349/mo)'
                  : riskScore === 1
                    ? 'Moderate Risk — $1M AoR Shield Recommended ($149/mo)'
                    : 'Low Risk — Standard Contractor Plan ($49/mo)'
              return (
                <div className="space-y-5">
                  <div className="inline-flex items-center gap-2 rounded-full bg-[#6366F1]/10 px-3 py-1">
                    <ShieldAlert className="w-3.5 h-3.5 text-[#6366F1]" />
                    <span className="font-instrument text-[11px] font-semibold uppercase tracking-wider text-[#6366F1]">
                      2-Min Misclassification Risk Quiz
                    </span>
                  </div>
                  <div>
                    <h3 className="font-display text-2xl font-extrabold leading-[1.35] text-[#0F1056]">
                      Assess Your Cross-Border Worker Classification
                    </h3>
                    <p className="mt-1 text-sm text-[#475569]">
                      Toggle the conditions that apply to your international hire.
                    </p>
                  </div>
                  <div className="space-y-2.5">
                    {[
                      'Does the worker work exclusively for your company on fixed full-time hours?',
                      'Do you provide company laptops, mandatory schedules, or direct day-to-day supervision?',
                      'Is their role core to your ongoing product or business operations?',
                    ].map((question, idx) => (
                      <button
                        key={question}
                        type="button"
                        onClick={() =>
                          setQuizAnswers((prev) =>
                            prev.map((v, i) => (i === idx ? !v : v))
                          )
                        }
                        className={`w-full flex items-center justify-between gap-3 rounded-xl border-2 p-3.5 text-left text-sm transition-all ${
                          quizAnswers[idx]
                            ? 'border-[#6366F1] bg-[#6366F1]/5 text-[#0F1056] font-medium'
                            : 'border-[#0F1056]/10 bg-[#F8FAFC] text-[#475569]'
                        }`}
                      >
                        <span>{question}</span>
                        <span
                          className={`shrink-0 rounded-full px-2.5 py-0.5 font-instrument text-[11px] font-semibold ${
                            quizAnswers[idx]
                              ? 'bg-[#6366F1] text-white'
                              : 'bg-white border border-[#0F1056]/15 text-[#475569]'
                          }`}
                        >
                          {quizAnswers[idx] ? 'YES' : 'NO'}
                        </span>
                      </button>
                    ))}
                  </div>
                  <div className="rounded-2xl bg-[#0F1056] text-white p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <div className="font-instrument text-[10px] uppercase tracking-wider text-indigo-200">
                        SKYWAY GLOBAL Assessment
                      </div>
                      <div className="text-sm font-bold text-white mt-0.5">
                        {riskLabel}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => onSwitchModal('demo')}
                      className="shrink-0 rounded-full bg-[#6366F1] hover:bg-[#5254e6] px-5 py-2 text-xs font-semibold text-white"
                    >
                      Start Hiring Free →
                    </button>
                  </div>
                </div>
              )
            })()}

            {/* Try Skyway AI Interactive Co-Pilot */}
            {activeModal === 'ai-copilot' && (
              <div className="space-y-5">
                <div className="inline-flex items-center gap-2 rounded-full bg-[#6366F1]/10 px-3 py-1">
                  <Bot className="w-3.5 h-3.5 text-[#6366F1]" />
                  <span className="font-instrument text-[11px] font-semibold uppercase tracking-wider text-[#6366F1]">
                    24/7 Skyway AI Compliance Co-Pilot
                  </span>
                </div>
                <div>
                  <h3 className="font-display text-2xl font-extrabold leading-[1.35] text-[#0F1056]">
                    Try Skyway AI
                  </h3>
                  <p className="mt-1 text-sm text-[#475569]">
                    Test instant labor-law, payroll, and visa compliance queries.
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {[
                    {
                      q: 'Statutory benefits in India?',
                      a: 'India requires EPF (12% employer contribution capped or full basic), statutory Gratuity reserve (4.81%), and ESIC where applicable. SKYWAY GLOBAL handles all monthly challans automatically.',
                    },
                    {
                      q: 'Germany AUG EOR rules?',
                      a: 'Germany requires an AUG-licensed Employer of Record with a 18-month maximum assignment cap per entity. SKYWAY GmbH holds active AUG licensing and manages statutory pension, health, and care insurance.',
                    },
                    {
                      q: '13th month pay in Brazil?',
                      a: 'Brazil mandates a 13th-month salary (paid in Nov/Dec) plus 8% FGTS severance deposits and 20% INSS. SKYWAY GLOBAL accrues these provisions monthly so there are zero year-end surprises.',
                    },
                  ].map((sample) => (
                    <button
                      key={sample.q}
                      type="button"
                      onClick={() => {
                        setAiQuestion(sample.q)
                        setAiResponse(sample.a)
                      }}
                      className="rounded-full border border-[#0F1056]/15 bg-[#F8FAFC] hover:border-[#6366F1] px-3 py-1.5 text-xs font-medium text-[#0F1056] transition-colors"
                    >
                      {sample.q}
                    </button>
                  ))}
                </div>

                <form
                  onSubmit={(e) => {
                    e.preventDefault()
                    if (!aiQuestion.trim()) return
                    setAiResponse(
                      `SKYWAY AI Analysis for "${aiQuestion.trim()}": Statutory rules, local payroll withholdings, and compliant contract templates are ready across 120+ countries. Book a live walkthrough to run this workflow on your team.`
                    )
                  }}
                  className="flex gap-2"
                >
                  <input
                    type="text"
                    value={aiQuestion}
                    onChange={(e) => setAiQuestion(e.target.value)}
                    placeholder="Ask about any country's labor laws or payroll..."
                    className="flex-1 rounded-xl border border-[#0F1056]/15 px-3.5 py-2.5 text-sm text-[#0F1056] focus:outline-none focus:ring-2 focus:ring-[#6366F1]"
                  />
                  <button
                    type="submit"
                    className="rounded-xl bg-[#6366F1] hover:bg-[#5254e6] px-4 py-2.5 text-xs font-semibold text-white"
                  >
                    Ask AI
                  </button>
                </form>

                <div className="rounded-2xl bg-[#0F1056] text-white p-4 text-sm leading-relaxed border border-[#6366F1]/40">
                  <div className="font-instrument text-[10px] uppercase tracking-wider text-emerald-300 mb-1.5">
                    ● Skyway AI Response
                  </div>
                  {aiResponse}
                </div>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
