import React from 'react'
import { Star } from 'lucide-react'

// Sample partner marks — swap with verified SKYWAY GLOBAL customer logos in production
const SAMPLE_PARTNERS = [
  {
    name: 'Partner 01',
    label: 'VECTRA LABS',
    mark: (
      <svg viewBox="0 0 24 24" className="w-4 h-4 text-[#0F1056]" fill="none">
        <path
          d="M4 5L12 19L20 5"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="12" cy="8" r="2" fill="#6366F1" />
      </svg>
    ),
  },
  {
    name: 'Partner 02',
    label: 'NORTHSTAR',
    mark: (
      <svg viewBox="0 0 24 24" className="w-4 h-4 text-[#0F1056]" fill="none">
        <path
          d="M12 2L14.8 9.2L22 12L14.8 14.8L12 22L9.2 14.8L2 12L9.2 9.2L12 2Z"
          fill="currentColor"
        />
      </svg>
    ),
  },
  {
    name: 'Partner 03',
    label: 'KINETIC AI',
    mark: (
      <svg viewBox="0 0 24 24" className="w-4 h-4 text-[#0F1056]" fill="none">
        <rect
          x="3.5"
          y="3.5"
          width="7.5"
          height="7.5"
          rx="2"
          fill="currentColor"
        />
        <rect
          x="13"
          y="3.5"
          width="7.5"
          height="7.5"
          rx="2"
          fill="#6366F1"
        />
        <rect
          x="3.5"
          y="13"
          width="17"
          height="7.5"
          rx="2"
          fill="currentColor"
        />
      </svg>
    ),
  },
  {
    name: 'Partner 04',
    label: 'MERIDIAN',
    mark: (
      <svg viewBox="0 0 24 24" className="w-4 h-4 text-[#0F1056]" fill="none">
        <circle
          cx="12"
          cy="12"
          r="8"
          stroke="currentColor"
          strokeWidth="2.4"
        />
        <path
          d="M4.5 12H19.5"
          stroke="#6366F1"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
]

export const AuthSocialPanel: React.FC = () => {
  return (
    <aside className="relative overflow-hidden rounded-2xl bg-[#07082E] bg-[radial-gradient(115%_95%_at_85%_15%,rgba(99,102,241,0.26)_0%,rgba(15,16,86,0.94)_50%,#07082E_100%)] border border-white/10 p-8 sm:p-10 flex flex-col items-center justify-center text-center min-h-[300px] lg:min-h-full">
      {/* Subtle Ambient Indigo Radial Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 -right-20 h-56 w-56 rounded-full bg-[#6366F1]/25 blur-[80px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-16 -left-16 h-48 w-48 rounded-full bg-cyan-400/15 blur-[75px]"
      />

      <div className="relative z-10 w-full flex flex-col items-center">
        {/* Replaceable sample copy */}
        <p className="font-instrument text-[11px] font-semibold uppercase tracking-[0.2em] text-indigo-200/90">
          TRUSTED BY 40,000+ COMPANIES
        </p>

        {/* 2x2 Elevated Logo Tile Grid */}
        <div className="grid grid-cols-2 gap-3.5 max-w-xs w-full mx-auto my-6">
          {SAMPLE_PARTNERS.map((partner) => (
            <div
              key={partner.name}
              className="flex items-center justify-center gap-2 rounded-xl bg-white/95 px-3 py-4 shadow-[0_10px_28px_-10px_rgba(6,7,20,0.65)]"
            >
              {partner.mark}
              <span className="font-display text-[11px] font-extrabold tracking-tight text-[#0F1056]">
                {partner.label}
              </span>
            </div>
          ))}
        </div>

        {/* 5-Star Rating Row */}
        <div
          className="flex items-center justify-center gap-1 mb-2.5"
          aria-label="5 out of 5 stars"
        >
          {Array.from({ length: 5 }).map((_, idx) => (
            <Star
              key={idx}
              className="w-4 h-4 fill-amber-400 text-amber-400"
            />
          ))}
        </div>

        {/* Replaceable sample review caption */}
        <p className="font-instrument text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-300">
          4.8/5 ON G2 · 5,801 REVIEWS
        </p>
      </div>
    </aside>
  )
}
