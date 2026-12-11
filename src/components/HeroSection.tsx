import React from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, CheckCircle2, Globe2, Sparkles } from 'lucide-react'
import { InteractiveGlobe } from './InteractiveGlobe'
import { ModalType } from './Navbar'

interface HeroSectionProps {
  onOpenModal: (modal: ModalType) => void
  onSelectForCalculator: (countryId: string) => void
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onOpenModal,
  onSelectForCalculator,
}) => {
  const scrollToCoverage = () => {
    const el = document.getElementById('platform-suite')
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="top"
      className="relative overflow-hidden pt-10 pb-16 sm:pt-14 sm:pb-24"
    >
      {/* Subtle Light Mesh Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-40 -z-10 h-[620px] bg-[radial-gradient(ellipse_75%_60%_at_70%_20%,rgba(99,102,241,0.12),transparent_70%),radial-gradient(ellipse_50%_50%_at_15%_30%,rgba(15,16,86,0.05),transparent_70%)]"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,430px)_minmax(0,1fr)] xl:grid-cols-[minmax(0,480px)_minmax(0,1fr)] gap-12 lg:gap-10 xl:gap-14 items-center">
          {/* Left Copy Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
            className="space-y-7"
          >
            {/* Eyebrow Pill */}
            <div className="inline-flex items-center gap-2 rounded-full bg-white border border-[#0F1056]/10 px-3.5 py-1.5 shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-[#6366F1]" />
              <span className="text-xs sm:text-[13px] font-semibold tracking-tight text-[#0F1056]">
                ✦ Global EOR &amp; AI Workforce Infrastructure
              </span>
            </div>

            {/* H1 Headline */}
            <h1 className="font-display text-[1.55rem] sm:text-[2.15rem] lg:text-[2.15rem] xl:text-[2.5rem] font-extrabold tracking-[-0.025em] text-[#0F1056] leading-[1.15]">
              <span className="block whitespace-nowrap leading-[1.12]">
                Hire Anyone, Anywhere.
              </span>
              <span className="block my-0.5">
                <span className="inline-block py-0.5 text-[2.5rem] sm:text-[3.2rem] lg:text-[3.35rem] xl:text-[3.9rem] font-extrabold leading-[1.05] tracking-[-0.02em] bg-gradient-to-r from-[#0F1056] via-[#6366F1] to-[#4F46E5] bg-clip-text text-transparent">
                  ZERO
                </span>
              </span>
              <span className="inline-block whitespace-nowrap pb-1 leading-[1.15] bg-gradient-to-r from-[#0F1056] via-[#6366F1] to-[#4F46E5] bg-clip-text text-transparent">
                Local Entities Required.
              </span>
            </h1>

            {/* Subheadline */}
            <p className="max-w-xl text-base sm:text-lg text-[#475569] leading-relaxed">
              Onboard, manage, and pay international employees and contractors in{' '}
              <span className="font-semibold text-[#0F1056]">120+ countries</span>{' '}
              from one unified platform. Save up to{' '}
              <span className="font-semibold text-[#0F1056]">$100,000</span>{' '}
              per country in entity setup costs while staying 100% compliant.
            </p>

            {/* Primary CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => onOpenModal('demo')}
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#6366F1] hover:bg-[#5254e6] px-5 xl:px-6 py-3.5 text-sm xl:text-[15px] font-semibold text-white shadow-[0_12px_32px_-8px_rgba(99,102,241,0.65)] hover:shadow-[0_16px_38px_-6px_rgba(99,102,241,0.75)] transition-all duration-200 active:scale-[0.98]"
              >
                <span>Book a Demo</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </button>

              <button
                type="button"
                onClick={scrollToCoverage}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white hover:bg-slate-50 border border-[#0F1056]/15 px-5 xl:px-6 py-3.5 text-sm xl:text-[15px] font-semibold text-[#0F1056] shadow-sm transition-all duration-200"
              >
                <Globe2 className="w-4 h-4 text-[#6366F1]" />
                <span>Explore Global Coverage</span>
              </button>
            </div>

            {/* Trust Micro-metrics */}
            <div className="pt-1 flex flex-wrap sm:flex-nowrap items-center gap-x-2.5 sm:gap-x-3 lg:gap-x-2 xl:gap-x-3 gap-y-2 text-xs sm:text-[13px] lg:text-[11px] xl:text-[13px] text-[#475569]">
              <div className="inline-flex items-center gap-1.5 whitespace-nowrap">
                <CheckCircle2 className="w-4 h-4 text-[#6366F1] shrink-0" strokeWidth={2} />
                <span className="font-instrument font-medium text-[#0F1056]">
                  120+ Countries
                </span>
              </div>
              <span className="text-slate-300 hidden sm:inline">•</span>
              <div className="inline-flex items-center gap-1.5 whitespace-nowrap">
                <CheckCircle2 className="w-4 h-4 text-[#6366F1] shrink-0" strokeWidth={2} />
                <span className="font-instrument font-medium text-[#0F1056]">
                  Save up to $100k/entity
                </span>
              </div>
              <span className="text-slate-300 hidden sm:inline">•</span>
              <div className="inline-flex items-center gap-1.5 whitespace-nowrap">
                <CheckCircle2 className="w-4 h-4 text-[#6366F1] shrink-0" strokeWidth={2} />
                <span className="font-instrument font-medium text-[#0F1056]">
                  24/7 AI Compliance
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Interactive 3D EOR Globe Artifact */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1, ease: 'easeOut' }}
            className="w-full"
          >
            <InteractiveGlobe onSelectForCalculator={onSelectForCalculator} />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
