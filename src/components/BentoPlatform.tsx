import React from 'react'
import { motion } from 'framer-motion'
import {
  ArrowUpRight,
  Bot,
  Building2,
  type LucideIcon,
  Receipt,
  Sparkles,
  Users,
  Wallet,
} from 'lucide-react'

interface BentoPlatformProps {
  highlightedModule: string | null
  onNavigate: (route: string) => void
}

interface PlatformCard {
  id: string
  domId: string
  route: string
  spanClass: string
  surfaceClass: string
  badge: string
  title: string
  description: string
  footerMeta: string
  icon: LucideIcon
  isAiGradient?: boolean
}

const PLATFORM_CARDS: PlatformCard[] = [
  {
    id: 'eor',
    domId: 'module-eor',
    route: '/platform/eor',
    spanClass: 'md:col-span-4',
    // Shade 1 (Darkest - Top Left): Abyssal Midnight Blue (#060826)
    surfaceClass:
      'bg-[#060826] border-white/10 hover:border-[#6366F1]/75 shadow-[0_20px_50px_-15px_rgba(6,8,38,0.55)] hover:shadow-[0_28px_70px_-15px_rgba(99,102,241,0.45)]',
    badge: '120+ Countries',
    title: 'Employer of Record (EOR)',
    description:
      'Hire full-time employees anywhere without opening local entities. We handle localized contracts, statutory taxes, and labor law compliance while saving $100k+ per country.',
    footerMeta: '2–5 business day onboarding',
    icon: Building2,
  },
  {
    id: 'payroll',
    domId: 'module-payroll',
    route: '/platform/global-payroll',
    spanClass: 'md:col-span-2',
    // Shade 2 (Top Right): Deep Midnight Navy (#111663)
    surfaceClass:
      'bg-[#111663] border-white/10 hover:border-[#6366F1]/75 shadow-[0_20px_50px_-15px_rgba(17,22,99,0.5)] hover:shadow-[0_28px_70px_-15px_rgba(99,102,241,0.4)]',
    badge: 'Multi-Currency',
    title: 'Global Payroll',
    description:
      'Consolidate international payroll in one click and pay teams in local currencies across your entities, ours, or a hybrid model.',
    footerMeta: 'Automated FX & tax filings',
    icon: Wallet,
  },
  {
    id: 'contractors',
    domId: 'module-contractors',
    route: '/platform/contractor-management',
    spanClass: 'md:col-span-2',
    // Shade 3 (Bottom Left): Deep Royal Sapphire (#1D2C8A)
    surfaceClass:
      'bg-[#1D2C8A] border-white/15 hover:border-cyan-300/60 shadow-[0_20px_50px_-15px_rgba(29,44,138,0.45)] hover:shadow-[0_28px_70px_-15px_rgba(34,211,238,0.3)]',
    badge: 'Audit Shield',
    title: 'Contractor Management',
    description:
      'Onboard and pay global contractors with automated invoicing, localized agreements, and built-in misclassification protection.',
    footerMeta: 'Instant global payouts',
    icon: Receipt,
  },
  {
    id: 'hris',
    domId: 'module-hris',
    route: '/platform/hris',
    spanClass: 'md:col-span-2',
    // Shade 4 (Bottom Center - Lightest Dark Blue): Rich Cobalt Blue (#2D47B8)
    surfaceClass:
      'bg-[#2D47B8] border-white/20 hover:border-white/60 shadow-[0_20px_50px_-15px_rgba(45,71,184,0.45)] hover:shadow-[0_28px_70px_-15px_rgba(99,102,241,0.5)]',
    badge: 'Unified Core',
    title: 'Skyway Global HRIS',
    description:
      'Complete visibility over your distributed workforce—manage onboarding, time off, expenses, benefits, and reviews in one place.',
    footerMeta: 'Single global source of truth',
    icon: Users,
  },
  {
    id: 'skyway-ai',
    domId: 'module-skyway-ai',
    route: '/platform/skyway-ai',
    spanClass: 'md:col-span-2',
    // Bottom Right: Gradient of Secondary (#0F1056) to Primary (#6366F1)
    surfaceClass:
      'bg-gradient-to-br from-[#0F1056] via-[#3A3DB0] to-[#6366F1] border-[#6366F1]/70 hover:border-white/65 shadow-[0_24px_60px_-12px_rgba(99,102,241,0.55)] hover:shadow-[0_30px_80px_-10px_rgba(99,102,241,0.8)]',
    badge: '24/7 Agent',
    title: 'Skyway AI',
    description:
      'Your always-on digital HR & compliance specialist automating onboarding workflows, payroll checks, and employee support 24/7.',
    footerMeta: 'Zero compliance bottlenecks',
    icon: Bot,
    isAiGradient: true,
  },
]

const CardHoverPattern: React.FC<{ id: string }> = ({ id }) => {
  switch (id) {
    case 'eor':
      return (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          {/* Drifting Fine Coordinate Grid on Hover */}
          <div
            className="animate-pattern-drift absolute -inset-12 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
            style={{
              backgroundImage:
                'linear-gradient(to right, rgba(99,102,241,0.16) 1px, transparent 1px), linear-gradient(to bottom, rgba(99,102,241,0.16) 1px, transparent 1px)',
              backgroundSize: '48px 48px',
              maskImage:
                'radial-gradient(ellipse 75% 75% at 75% 35%, black 20%, transparent 90%)',
              WebkitMaskImage:
                'radial-gradient(ellipse 75% 75% at 75% 35%, black 20%, transparent 90%)',
            }}
          />
          {/* Dual Counter-Rotating Orbital Rings */}
          <svg
            viewBox="0 0 360 360"
            className="absolute -right-14 -top-14 h-80 w-80 opacity-45 group-hover:opacity-95 transition-opacity duration-500"
          >
            <defs>
              <radialGradient id="eorCardGlow" cx="65%" cy="35%" r="60%">
                <stop offset="0%" stopColor="#6366F1" stopOpacity="0.42" />
                <stop offset="100%" stopColor="#6366F1" stopOpacity="0" />
              </radialGradient>
            </defs>
            <circle cx="180" cy="180" r="160" fill="url(#eorCardGlow)" />
            <g className="origin-center animate-[spin_28s_linear_infinite]">
              <circle
                cx="180"
                cy="180"
                r="134"
                fill="none"
                stroke="#A5B4FC"
                strokeOpacity="0.22"
                strokeWidth="1.2"
                strokeDasharray="6 8"
              />
              <circle cx="180" cy="46" r="3" fill="#67E8F9" />
            </g>
            <g className="origin-center animate-[spin_18s_linear_infinite_reverse]">
              <circle
                cx="180"
                cy="180"
                r="92"
                fill="none"
                stroke="#6366F1"
                strokeOpacity="0.4"
                strokeWidth="1.2"
                strokeDasharray="10 6"
              />
              <circle cx="272" cy="180" r="2.8" fill="#FFFFFF" />
            </g>
          </svg>
        </div>
      )

    case 'payroll':
      return (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        >
          {/* Drifting Diagonal Stripe Pattern */}
          <div
            className="animate-pattern-diagonal absolute -inset-12"
            style={{
              backgroundImage:
                'repeating-linear-gradient(135deg, rgba(165,180,252,0.12) 0px, rgba(165,180,252,0.12) 1px, transparent 1px, transparent 24px)',
              backgroundSize: '48px 48px',
            }}
          />
          {/* Animated Fintech Ledger Bars */}
          <div className="absolute right-6 bottom-12 flex items-end gap-1.5 h-20">
            {[0.45, 0.78, 0.55, 0.95, 0.65, 0.85].map((h, i) => (
              <span
                key={i}
                className="animate-ledger-pulse w-1.5 rounded-full bg-gradient-to-t from-[#6366F1]/30 to-cyan-300/75"
                style={{
                  height: `${Math.round(h * 100)}%`,
                  animationDelay: `${i * 0.22}s`,
                }}
              />
            ))}
          </div>
        </div>
      )

    case 'contractors':
      return (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        >
          {/* Drifting Diamond Lattice Pattern */}
          <svg
            className="animate-pattern-drift absolute -inset-12 w-[calc(100%+96px)] h-[calc(100%+96px)]"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <pattern
                id="diamondPattern"
                width="48"
                height="48"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M24 2 L46 24 L24 46 L2 24 Z"
                  fill="none"
                  stroke="rgba(165, 180, 252, 0.22)"
                  strokeWidth="1"
                />
                <circle cx="24" cy="24" r="1.5" fill="rgba(103, 232, 249, 0.4)" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#diamondPattern)" />
          </svg>
          <div className="absolute -right-12 -top-12 h-44 w-44 rounded-full bg-cyan-400/20 blur-2xl" />
        </div>
      )

    case 'hris':
      return (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        >
          {/* Drifting Micro-Dot Matrix */}
          <div
            className="animate-pattern-drift absolute -inset-12"
            style={{
              backgroundImage:
                'radial-gradient(rgba(255,255,255,0.28) 1.25px, transparent 1.25px)',
              backgroundSize: '24px 24px',
              maskImage:
                'radial-gradient(circle at 80% 25%, black 15%, transparent 85%)',
              WebkitMaskImage:
                'radial-gradient(circle at 80% 25%, black 15%, transparent 85%)',
            }}
          />
          {/* Floating Constellation Nodes */}
          <svg
            viewBox="0 0 240 180"
            className="animate-float-wave absolute right-2 top-2 h-36 w-48 opacity-75"
          >
            <path
              d="M40 120 L105 55 L175 88 L215 32"
              fill="none"
              stroke="rgba(199, 210, 254, 0.45)"
              strokeWidth="1.2"
              strokeDasharray="4 4"
            />
            <circle cx="40" cy="120" r="3" fill="#A5B4FC" />
            <circle cx="105" cy="55" r="4" fill="#FFFFFF" />
            <circle cx="175" cy="88" r="3.5" fill="#67E8F9" />
            <circle cx="215" cy="32" r="3" fill="#FFFFFF" />
          </svg>
        </div>
      )

    case 'skyway-ai':
    default:
      return (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        >
          {/* Drifting Neural Crosshair Grid */}
          <div
            className="animate-pattern-diagonal absolute -inset-12"
            style={{
              backgroundImage:
                'linear-gradient(to right, rgba(255,255,255,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.12) 1px, transparent 1px)',
              backgroundSize: '36px 36px',
              maskImage:
                'radial-gradient(circle at 75% 30%, black 10%, transparent 85%)',
              WebkitMaskImage:
                'radial-gradient(circle at 75% 30%, black 10%, transparent 85%)',
            }}
          />
          {/* Flowing Aurora Light Ribbons */}
          <svg
            viewBox="0 0 320 220"
            className="animate-float-wave absolute inset-0 h-full w-full"
            preserveAspectRatio="none"
          >
            <path
              d="M-20 175 C 70 110, 160 205, 340 85"
              fill="none"
              stroke="rgba(255,255,255,0.35)"
              strokeWidth="1.5"
            />
            <path
              d="M-20 145 C 90 75, 190 175, 340 45"
              fill="none"
              stroke="rgba(103,232,249,0.4)"
              strokeWidth="1.2"
            />
          </svg>
          <div className="absolute -bottom-16 -right-16 h-56 w-56 rounded-full bg-white/25 blur-3xl" />
        </div>
      )
  }
}

export const BentoPlatform: React.FC<BentoPlatformProps> = ({
  highlightedModule,
  onNavigate,
}) => {
  const cardHighlightClass = (id: string) =>
    highlightedModule === id
      ? 'ring-2 ring-[#6366F1] ring-offset-2 ring-offset-[#F8FAFC]'
      : ''

  return (
    <section
      id="platform-suite"
      className="relative overflow-hidden py-20 sm:py-28 bg-[#F8FAFC]"
    >
      {/* Background Corner Graphic (Top-Left, 3/4 Visible, 25% Opacity) */}
      <img
        src="/images/frame-50.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none select-none absolute top-0 left-0 z-0 w-[420px] sm:w-[540px] lg:w-[660px] h-auto -translate-x-[13%] -translate-y-[13%] opacity-25"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="mb-12 sm:mb-14"
        >
          <div className="inline-flex items-center gap-2 rounded-full bg-white border border-[#0F1056]/10 px-3 py-1 mb-4">
            <span className="h-1.5 w-1.5 rounded-full bg-[#6366F1]" />
            <span className="font-instrument text-[11px] font-semibold uppercase tracking-wider text-[#0F1056]">
              Unified Operating System
            </span>
          </div>
          <h2 className="max-w-2xl font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-[#0F1056] leading-[1.35]">
            Everything You Need to Scale Borderless Teams
          </h2>
          <p className="mt-4 text-base md:text-[15px] lg:text-lg text-[#475569] leading-relaxed md:whitespace-nowrap">
            Replace fragmented local vendors with one intelligent operating system
            for global employment.
          </p>
        </motion.div>

        {/* 5-Card Sleek Asymmetric Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-6 gap-5">
          {PLATFORM_CARDS.map((card, idx) => {
            const Icon = card.icon
            const isFeatured = card.id === 'eor'

            return (
              <motion.div
                key={card.id}
                id={card.domId}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                onClick={() => onNavigate(card.route)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    onNavigate(card.route)
                  }
                }}
                className={`${card.spanClass} ${card.surfaceClass} ${cardHighlightClass(
                  card.id
                )} group relative cursor-pointer rounded-3xl border p-7 sm:p-8 text-white overflow-hidden flex flex-col justify-between min-h-[250px] transition-all duration-300 hover:-translate-y-1.5 hover:scale-[1.01] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6366F1]`}
              >
                {/* Animated Domain-Specific Background Pattern on Hover */}
                <CardHoverPattern id={card.id} />

                {/* Diagonal Specular Glass Sheen Sweep on Hover */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 skew-x-[-22deg] bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-[360%] transition-transform duration-1000 ease-out"
                />

                {/* Top Row: Icon & Tag */}
                <div className="relative z-10 flex items-center justify-between gap-3 mb-8">
                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-2xl border backdrop-blur-md transition-all duration-300 group-hover:scale-110 group-hover:rotate-3 ${
                      card.isAiGradient
                        ? 'bg-white/15 border-white/30 text-white group-hover:bg-white/25'
                        : 'bg-white/[0.08] border-white/15 text-indigo-200 group-hover:bg-[#6366F1] group-hover:border-[#6366F1] group-hover:text-white'
                    }`}
                  >
                    <Icon className="w-5 h-5" strokeWidth={1.75} />
                  </div>

                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-instrument text-[11px] font-medium border transition-colors duration-300 ${
                      card.isAiGradient
                        ? 'bg-white/15 border-white/25 text-white group-hover:bg-white/25'
                        : 'bg-white/[0.06] border-white/10 text-indigo-200 group-hover:bg-white/15 group-hover:text-white'
                    }`}
                  >
                    {card.isAiGradient && (
                      <Sparkles className="w-3 h-3 text-indigo-100" />
                    )}
                    {card.badge}
                  </span>
                </div>

                {/* Middle: Service Name & Concise Description */}
                <div className="relative z-10 space-y-2.5">
                  <h3
                    className={`font-display font-bold tracking-tight leading-[1.4] text-white ${
                      isFeatured ? 'text-2xl sm:text-[1.7rem]' : 'text-xl sm:text-[1.35rem]'
                    }`}
                  >
                    {card.title}
                  </h3>
                  <p
                    className={`text-sm leading-relaxed ${
                      isFeatured ? 'max-w-xl sm:text-[15px]' : ''
                    } ${card.isAiGradient ? 'text-indigo-50/95' : 'text-slate-200/90'}`}
                  >
                    {card.description}
                  </p>
                </div>

                {/* Bottom Subtle Footer & Action Cue */}
                <div
                  className={`relative z-10 mt-7 pt-4 border-t flex items-center justify-between text-xs ${
                    card.isAiGradient ? 'border-white/20' : 'border-white/15'
                  }`}
                >
                  <span
                    className={`font-instrument text-[11px] ${
                      card.isAiGradient ? 'text-indigo-100' : 'text-indigo-100/75'
                    }`}
                  >
                    {card.footerMeta}
                  </span>
                  <span className="inline-flex items-center gap-1 font-semibold text-white/90 group-hover:text-white transition-colors">
                    <span>Explore</span>
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
