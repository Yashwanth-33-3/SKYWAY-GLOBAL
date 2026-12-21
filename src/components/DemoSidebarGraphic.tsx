import React from 'react'
import { motion } from 'framer-motion'
import { Globe2, ShieldCheck } from 'lucide-react'

const ACTIVE_HUBS = [
  { code: 'US', label: 'San Francisco', x: '24%', y: '38%' },
  { code: 'UK', label: 'London', x: '48%', y: '28%' },
  { code: 'DE', label: 'Berlin', x: '56%', y: '33%' },
  { code: 'IN', label: 'Bengaluru', x: '69%', y: '52%' },
  { code: 'SG', label: 'Singapore', x: '77%', y: '64%' },
]

export const DemoSidebarGraphic: React.FC = () => {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#08091A]/80 p-4 backdrop-blur-xl shadow-[0_18px_50px_-15px_rgba(0,0,0,0.65)]">
      {/* Ambient Indigo Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-[#6366F1]/30 blur-2xl"
      />

      {/* Header Row */}
      <div className="relative z-10 flex items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10B981] opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#10B981]" />
          </span>
          <span className="font-mono text-[10px] uppercase tracking-wider text-emerald-300">
            Live Global Hiring Snapshot
          </span>
        </div>
        <Globe2 className="w-3.5 h-3.5 text-[#6366F1] shrink-0" />
      </div>

      {/* Lightweight Glowing Orbital Network SVG */}
      <div className="relative h-28 w-full overflow-hidden rounded-xl border border-white/[0.07] bg-gradient-to-br from-[#0F1056]/80 via-[#08091A] to-[#060714]">
        <svg
          viewBox="0 0 320 112"
          fill="none"
          className="absolute inset-0 h-full w-full"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="demoOrbGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#6366F1" stopOpacity="0.32" />
              <stop offset="100%" stopColor="#6366F1" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="demoArcGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#6366F1" stopOpacity="0.2" />
              <stop offset="50%" stopColor="#818CF8" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#10B981" stopOpacity="0.7" />
            </linearGradient>
          </defs>

          <circle cx="160" cy="56" r="78" fill="url(#demoOrbGlow)" />
          <ellipse
            cx="160"
            cy="56"
            rx="128"
            ry="38"
            stroke="rgba(99,102,241,0.22)"
            strokeDasharray="3 4"
          />
          <ellipse
            cx="160"
            cy="56"
            rx="84"
            ry="44"
            stroke="rgba(255,255,255,0.08)"
          />
          <path
            d="M77 42 Q115 16 154 31"
            stroke="url(#demoArcGrad)"
            strokeWidth="1.5"
          />
          <path
            d="M154 31 Q188 22 221 58"
            stroke="url(#demoArcGrad)"
            strokeWidth="1.5"
          />
          <path
            d="M179 37 Q214 44 246 72"
            stroke="url(#demoArcGrad)"
            strokeWidth="1.5"
          />
        </svg>

        {ACTIVE_HUBS.map((hub, idx) => (
          <motion.div
            key={hub.code}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.35, delay: idx * 0.06 }}
            style={{ left: hub.x, top: hub.y }}
            className="absolute -translate-x-1/2 -translate-y-1/2 flex items-center gap-1 rounded-full bg-[#0F1056]/95 border border-[#6366F1]/50 px-1.5 py-0.5 shadow-sm"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" />
            <span className="font-mono text-[9px] font-semibold text-white">
              {hub.code}
            </span>
          </motion.div>
        ))}
      </div>

      {/* Bottom Hub Strip */}
      <div className="relative z-10 mt-3 flex items-center justify-between gap-2 text-[11px] text-slate-300">
        <span className="font-mono text-[10.5px] text-slate-300 truncate">
          ● US · UK · IN · DE · SG — 48h Onboarding
        </span>
        <span className="inline-flex items-center gap-1 font-mono text-[10px] text-indigo-300 shrink-0">
          <ShieldCheck className="w-3 h-3 text-[#10B981]" />
          Active
        </span>
      </div>
    </div>
  )
}
