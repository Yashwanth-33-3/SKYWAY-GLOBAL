import React, { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, Check, CheckCircle2 } from 'lucide-react'
import { DemoBookingPayload } from '../data/bookingStorage'
import { detectDefaultTimezone } from '../data/countryData'
import { DemoConfirmationCard } from './DemoConfirmationCard'
import { DemoSidebarGraphic } from './DemoSidebarGraphic'
import { DemoFormData, StepOneForm } from './StepOneForm'
import { StepTwoScheduler } from './StepTwoScheduler'

interface BookDemoPageProps {
  onNavigate: (route: string, state?: unknown) => void
}

export const BookDemoPage: React.FC<BookDemoPageProps> = ({ onNavigate }) => {
  const [step, setStep] = useState<1 | 2 | 3>(1)
  const [formData, setFormData] = useState<DemoFormData>({
    workEmail: '',
    firstName: '',
    lastName: '',
    companySize: '',
    countryCode: 'US',
    website: '',
    dialCode: '+1',
    phone: '',
  })
  const [selectedDate, setSelectedDate] = useState<Date | null>(null)
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null)
  const [timezoneId, setTimezoneId] = useState<string>(() =>
    detectDefaultTimezone()
  )
  const [confirmedBooking, setConfirmedBooking] =
    useState<DemoBookingPayload | null>(null)

  const step1Done = step > 1
  const step2Done = step > 2
  const step3Done = step === 3

  const handleScheduleSuccess = (payload: DemoBookingPayload) => {
    setConfirmedBooking(payload)
    setStep(3)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleBackHome = () => {
    onNavigate('/')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="min-h-screen w-full bg-[#F8FAFC] text-[#0F1056] grid grid-cols-1 lg:grid-cols-12">
      {/* Left Panel — 1/3 Showcase */}
      <aside className="lg:col-span-4 relative overflow-hidden bg-gradient-to-b from-white via-[#F8FAFC] to-[#EEF2FF]/60 border-b lg:border-b-0 lg:border-r border-[#0F1056]/10 px-6 py-6 sm:px-8 lg:px-9 lg:py-10 flex flex-col justify-between gap-6">
        {/* Subtle Light Mesh Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-[#6366F1]/10 blur-[95px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 right-0 h-56 w-56 rounded-full bg-[#0F1056]/[0.06] blur-[90px]"
        />

        <div className="relative z-10 space-y-6 lg:space-y-8">
          {/* Top Brand + Back Link */}
          <div className="flex items-center justify-between gap-4">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault()
                handleBackHome()
              }}
              className="inline-flex items-center group"
            >
              <img
                src="/images/logo-navbar.png"
                alt="SKYWAY GLOBAL"
                className="h-10 sm:h-12 w-auto object-contain transition-opacity duration-200 group-hover:opacity-90"
              />
            </a>

            <button
              type="button"
              onClick={handleBackHome}
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#475569] hover:text-[#0F1056] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to site</span>
            </button>
          </div>

          {/* Informative Graphic (Desktop Showcase) */}
          <div className="hidden lg:block">
            <DemoSidebarGraphic />
          </div>

          {/* Eyebrow, Headline & 3 Emerald Check Highlights */}
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full bg-white border border-[#0F1056]/10 px-3.5 py-1.5 shadow-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-[#6366F1]" />
              <span className="font-instrument text-[11px] font-semibold uppercase tracking-wider text-[#0F1056]">
                ✦ PERSONALIZED PLATFORM WALKTHROUGH
              </span>
            </div>

            <h1 className="font-display text-2xl sm:text-3xl lg:text-[1.85rem] font-extrabold tracking-tight text-[#0F1056] leading-[1.28]">
              See How Borderless Hiring Works in Practice
            </h1>

            <ul className="hidden sm:grid lg:grid-cols-1 sm:grid-cols-3 lg:gap-3 gap-2.5 pt-1">
              {[
                'Live walkthrough of EOR, Global Payroll & Skyway AI',
                'Custom landed-cost breakdown for your target countries',
                'Save $100k+ per country with zero local entity setup',
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-xs sm:text-[13px] text-[#475569] leading-relaxed"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Trust Strip */}
        <div className="hidden lg:flex relative z-10 items-center justify-between pt-5 border-t border-[#0F1056]/10 font-instrument text-xs font-medium text-[#475569]">
          <span>120+ Countries</span>
          <span className="text-slate-300">·</span>
          <span>48h Onboarding</span>
          <span className="text-slate-300">·</span>
          <span>$0 Salary Deposits</span>
        </div>
      </aside>

      {/* Right Panel — 2/3 Form, Scheduler & Confirmation Workspace */}
      <main className="lg:col-span-8 relative flex items-center justify-center px-4 py-8 sm:px-8 sm:py-12 lg:px-12 bg-[#F8FAFC]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 right-0 h-96 w-96 rounded-full bg-[#6366F1]/[0.08] blur-[120px]"
        />

        <div className="relative z-10 w-full max-w-2xl mx-auto">
          {/* Top Horizontal 3-Step Progress Slider */}
          <div className="mb-6 sm:mb-8 flex items-center gap-2 sm:gap-3">
            {/* Step 1 */}
            <div className="flex items-center gap-2 shrink-0">
              <span
                className={`flex h-7 w-7 items-center justify-center rounded-full font-instrument text-[11px] font-bold transition-colors ${
                  step1Done
                    ? 'bg-emerald-50 text-[#10B981] border border-emerald-200'
                    : 'bg-[#6366F1] text-white shadow-[0_6px_18px_-4px_rgba(99,102,241,0.55)]'
                }`}
              >
                {step1Done ? <Check className="w-3.5 h-3.5" /> : '01'}
              </span>
              <span
                className={`font-instrument text-[11px] sm:text-xs uppercase tracking-wider ${
                  step1Done ? 'text-[#10B981] font-semibold' : 'text-[#0F1056] font-semibold'
                }`}
              >
                <span className="hidden sm:inline">01 / </span>Your Details
              </span>
            </div>

            {/* Connector 1 -> 2 */}
            <div className="flex-1 h-0.5 rounded-full bg-[#0F1056]/10 overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-300 ${
                  step1Done ? 'w-full bg-[#10B981]' : 'w-1/2 bg-[#6366F1]'
                }`}
              />
            </div>

            {/* Step 2 */}
            <div className="flex items-center gap-2 shrink-0">
              <span
                className={`flex h-7 w-7 items-center justify-center rounded-full font-instrument text-[11px] font-bold transition-colors ${
                  step2Done
                    ? 'bg-emerald-50 text-[#10B981] border border-emerald-200'
                    : step === 2
                      ? 'bg-[#6366F1] text-white shadow-[0_6px_18px_-4px_rgba(99,102,241,0.55)]'
                      : 'bg-white text-[#64748B] border border-[#0F1056]/15'
                }`}
              >
                {step2Done ? <Check className="w-3.5 h-3.5" /> : '02'}
              </span>
              <span
                className={`font-instrument text-[11px] sm:text-xs uppercase tracking-wider ${
                  step2Done
                    ? 'text-[#10B981] font-semibold'
                    : step === 2
                      ? 'text-[#0F1056] font-semibold'
                      : 'text-[#64748B]'
                }`}
              >
                <span className="hidden sm:inline">02 / </span>Date &amp; Time
              </span>
            </div>

            {/* Connector 2 -> 3 */}
            <div className="flex-1 h-0.5 rounded-full bg-[#0F1056]/10 overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-300 ${
                  step3Done
                    ? 'w-full bg-[#10B981]'
                    : step === 2
                      ? 'w-1/2 bg-[#6366F1]'
                      : 'w-0'
                }`}
              />
            </div>

            {/* Step 3 */}
            <div className="flex items-center gap-2 shrink-0">
              <span
                className={`flex h-7 w-7 items-center justify-center rounded-full font-instrument text-[11px] font-bold transition-colors ${
                  step3Done
                    ? 'bg-[#10B981] text-white shadow-[0_6px_18px_-4px_rgba(16,185,129,0.5)]'
                    : 'bg-white text-[#64748B] border border-[#0F1056]/15'
                }`}
              >
                {step3Done ? <Check className="w-3.5 h-3.5" /> : '03'}
              </span>
              <span
                className={`font-instrument text-[11px] sm:text-xs uppercase tracking-wider ${
                  step3Done ? 'text-[#10B981] font-semibold' : 'text-[#64748B]'
                }`}
              >
                <span className="hidden sm:inline">03 / </span>Confirmed
              </span>
            </div>
          </div>

          {/* Animated 3-Step Content */}
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div
                key="demo-step-1"
                initial={{ opacity: 0, x: -14 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -14 }}
                transition={{ duration: 0.22, ease: 'easeOut' }}
              >
                <StepOneForm
                  formData={formData}
                  onChange={setFormData}
                  onNext={() => setStep(2)}
                />
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="demo-step-2"
                initial={{ opacity: 0, x: 14 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -14 }}
                transition={{ duration: 0.22, ease: 'easeOut' }}
              >
                <StepTwoScheduler
                  formData={formData}
                  selectedDate={selectedDate}
                  selectedSlot={selectedSlot}
                  timezoneId={timezoneId}
                  onSelectDate={setSelectedDate}
                  onSelectSlot={setSelectedSlot}
                  onChangeTimezone={setTimezoneId}
                  onBack={() => setStep(1)}
                  onScheduleSuccess={handleScheduleSuccess}
                />
              </motion.div>
            )}

            {step === 3 && confirmedBooking && (
              <motion.div
                key="demo-step-3"
                initial={{ opacity: 0, x: 14 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25, ease: 'easeOut' }}
              >
                <DemoConfirmationCard
                  booking={confirmedBooking}
                  onBackHome={handleBackHome}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>
    </div>
  )
}
