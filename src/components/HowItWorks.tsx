import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, CalendarCheck2, FileSignature, Layers } from 'lucide-react'

interface HowItWorksProps {
  onBookDemo: () => void
}

const STEPS = [
  {
    number: '01',
    title: 'Schedule a Strategy Call',
    icon: CalendarCheck2,
    duration: 'Day 1 · 30 mins',
    description:
      'Meet with our global expansion specialists to map your hiring countries, compliance needs, and activate your Skyway Global workspace.',
    bullets: [
      'Entity & tax cost projection across target markets',
      'Instant workspace provisioning with SSO & RBAC',
    ],
  },
  {
    number: '02',
    title: 'Add Your Global Hires',
    icon: FileSignature,
    duration: 'Day 1–2 · < 5 mins',
    description:
      'Submit candidate details in minutes. We generate locally compliant employment contracts and hire them legally where you have no entity.',
    bullets: [
      'Lawyer-vetted localized contracts in 120+ jurisdictions',
      'Automated KYC, background checks & IP assignment',
    ],
  },
  {
    number: '03',
    title: 'Onboard, Manage & Pay',
    icon: Layers,
    duration: 'Day 3–5 · Ongoing',
    description:
      'Run unified global payroll, administer local benefits, and manage both full-time employees and contractors from one dashboard.',
    bullets: [
      'One consolidated monthly invoice in your home currency',
      '24/7 Skyway AI support for statutory changes & filings',
    ],
  },
]

export const HowItWorks: React.FC<HowItWorksProps> = ({ onBookDemo }) => {
  const [hoveredStep, setHoveredStep] = useState<number | null>(null)

  const progressWidth =
    hoveredStep === null ? '100%' : `${hoveredStep * 50}%`

  return (
    <section className="py-20 sm:py-28 bg-[#F8FAFC]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.45 }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <span className="font-instrument text-[11px] font-semibold uppercase tracking-[0.16em] text-[#6366F1]">
            3-Step Onboarding Workflow
          </span>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-[#0F1056] leading-[1.35]">
            Go Global in Days, Not Months
          </h2>
          <p className="mt-3 text-base text-[#475569]">
            Skip 6–12 months of subsidiary incorporation. Move from offer
            approval to compliant Day-1 onboarding this week.
          </p>
        </motion.div>

        {/* Aligned Horizontal 3-Node Progress Track (Desktop) */}
        <div className="hidden lg:block relative mb-8">
          {/* Connector track spanning center of Card 01 to center of Card 03 */}
          <div className="relative mx-auto h-8">
            <div className="absolute left-[16.6667%] right-[16.6667%] top-1/2 -translate-y-1/2 h-[3px] rounded-full bg-[#0F1056]/10 overflow-hidden">
              <motion.div
                className={`h-full rounded-full ${
                  hoveredStep === null
                    ? 'bg-gradient-to-r from-[#6366F1]/35 via-[#6366F1]/65 to-[#6366F1]'
                    : 'bg-[#6366F1]'
                }`}
                initial={false}
                animate={{ width: progressWidth }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
              />
            </div>

            <div className="relative grid grid-cols-3 gap-6 h-full items-center">
              {STEPS.map((step, idx) => {
                const isLit =
                  hoveredStep === null ? true : idx <= hoveredStep
                const isCurrentHover = hoveredStep === idx
                return (
                  <div key={step.number} className="flex justify-center">
                    <span
                      className={`inline-flex h-7 w-7 items-center justify-center rounded-full font-instrument text-[11px] font-bold border-2 transition-all duration-300 ${
                        isCurrentHover
                          ? 'bg-[#6366F1] border-[#6366F1] text-white scale-110 shadow-[0_0_0_4px_rgba(99,102,241,0.18)]'
                          : isLit
                            ? 'bg-white border-[#6366F1] text-[#0F1056]'
                            : 'bg-white border-[#0F1056]/15 text-[#475569]'
                      }`}
                    >
                      {step.number}
                    </span>
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        {/* 3-Step Cards (No Selection, Matched Border & Smooth Hover) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {STEPS.map((step, idx) => {
            const Icon = step.icon
            return (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                onMouseEnter={() => setHoveredStep(idx)}
                onMouseLeave={() => setHoveredStep(null)}
                className="group rounded-3xl p-7 bg-white border-2 border-[#0F1056]/[0.14] hover:border-[#6366F1]/55 hover:-translate-y-1 hover:shadow-[0_20px_50px_-15px_rgba(99,102,241,0.22)] transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-instrument text-xs font-bold px-3 py-1 rounded-full bg-[#0F1056]/[0.06] text-[#0F1056] group-hover:bg-[#6366F1] group-hover:text-white transition-colors duration-300">
                      {step.number}
                    </span>
                    <span className="font-instrument text-[11px] text-[#475569]">
                      {step.duration}
                    </span>
                  </div>

                  <div className="flex items-center gap-3 mb-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0F1056]/[0.05] text-[#0F1056] group-hover:bg-[#6366F1]/15 group-hover:text-[#6366F1] transition-colors duration-300">
                      <Icon className="w-5 h-5" strokeWidth={1.75} />
                    </div>
                    <h3 className="font-display text-xl font-bold leading-[1.4] text-[#0F1056]">
                      {step.title}
                    </h3>
                  </div>

                  <p className="text-sm text-[#475569] leading-relaxed">
                    {step.description}
                  </p>
                </div>

                <ul className="mt-6 pt-4 border-t border-[#0F1056]/[0.08] space-y-2">
                  {step.bullets.map((b) => (
                    <li
                      key={b}
                      className="flex items-start gap-2 text-xs text-[#0F1056]/85"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#6366F1] shrink-0" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            )
          })}
        </div>

        <div className="mt-10 text-center">
          <button
            type="button"
            onClick={onBookDemo}
            className="inline-flex items-center gap-2 rounded-full bg-[#0F1056] hover:bg-[#1a1c7a] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all"
          >
            <span>Start Step 01 · Book Your Strategy Call</span>
            <ArrowRight className="w-4 h-4 text-[#6366F1]" />
          </button>
        </div>
      </div>
    </section>
  )
}
