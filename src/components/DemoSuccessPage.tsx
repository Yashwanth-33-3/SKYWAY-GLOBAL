import React, { useMemo } from 'react'
import { motion } from 'framer-motion'
import { ArrowLeft } from 'lucide-react'
import { DemoBookingPayload, loadDemoBooking } from '../data/bookingStorage'
import { DemoConfirmationCard } from './DemoConfirmationCard'

interface DemoSuccessPageProps {
  booking?: DemoBookingPayload | null
  onNavigate: (route: string) => void
}

export const DemoSuccessPage: React.FC<DemoSuccessPageProps> = ({
  booking,
  onNavigate,
}) => {
  const resolvedBooking = useMemo(
    () => booking || loadDemoBooking(),
    [booking]
  )

  const handleBackHome = () => {
    onNavigate('/')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0F1056] relative overflow-hidden">
      {/* Subtle Light Mesh Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 h-[440px] w-[720px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(99,102,241,0.14)_0%,rgba(15,16,86,0.05)_45%,transparent_72%)] blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 h-80 w-80 rounded-full bg-[#6366F1]/[0.08] blur-[110px]"
      />

      {/* Minimal Top Header */}
      <header className="relative z-10 w-full px-6 py-6 sm:px-10">
        <div className="mx-auto max-w-6xl flex items-center justify-between">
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
        </div>
      </header>

      {/* Centered Confirmation Workspace */}
      <main className="relative z-10 flex-1 flex items-center justify-center px-4 py-8 sm:px-6 sm:py-12">
        {!resolvedBooking ? (
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="max-w-xl w-full mx-auto bg-white border-2 border-[#0F1056]/[0.14] rounded-3xl p-8 md:p-10 text-center shadow-[0_24px_60px_-15px_rgba(15,16,86,0.12)] space-y-6"
          >
            <div className="inline-flex items-center gap-2 rounded-full bg-[#F8FAFC] border border-[#0F1056]/10 px-3.5 py-1.5 font-instrument text-[11px] font-semibold uppercase tracking-wider text-[#0F1056]">
              <span>Booking Status</span>
            </div>

            <div>
              <h1 className="font-display text-2xl sm:text-3xl font-extrabold leading-[1.3] text-[#0F1056]">
                No active booking found
              </h1>
              <p className="mt-2.5 text-sm text-[#475569] max-w-md mx-auto leading-relaxed">
                It looks like you navigated here directly or your session
                expired. Schedule a 30-minute walkthrough or return to the home
                page.
              </p>
            </div>

            <div className="flex flex-col items-center gap-3 pt-2">
              <button
                type="button"
                onClick={handleBackHome}
                className="w-full sm:w-auto min-w-[220px] bg-[#6366F1] hover:bg-[#5254e6] text-white rounded-full px-8 py-3.5 text-sm font-semibold shadow-[0_12px_32px_-8px_rgba(99,102,241,0.55)] transition-all"
              >
                Back to Home
              </button>

              <button
                type="button"
                onClick={() => onNavigate('/book-a-demo')}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#6366F1] hover:text-[#4F46E5] transition-colors py-1.5"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Schedule a Demo</span>
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
            className="max-w-xl w-full mx-auto"
          >
            <DemoConfirmationCard
              booking={resolvedBooking}
              onBackHome={handleBackHome}
            />
          </motion.div>
        )}
      </main>
    </div>
  )
}
