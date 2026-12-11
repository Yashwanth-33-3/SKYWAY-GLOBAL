import React from 'react'

const ENTERPRISE_LOGOS = [
  {
    name: 'Kinetix',
    mark: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
        <path
          d="M4 4L12 12L4 20M12 12L20 4M12 12L20 20"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    name: 'Veloce AI',
    mark: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
        <path
          d="M4 5L12 19L20 5"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="12" cy="8" r="2" fill="currentColor" />
      </svg>
    ),
  },
  {
    name: 'NordicGrid',
    mark: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
        <rect x="4" y="4" width="6.5" height="6.5" rx="1.5" stroke="currentColor" strokeWidth="2" />
        <rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5" stroke="currentColor" strokeWidth="2" />
        <rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5" stroke="currentColor" strokeWidth="2" />
        <rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5" fill="currentColor" />
      </svg>
    ),
  },
  {
    name: 'AetherPay',
    mark: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="2" />
        <path d="M8 12H16M12 8V16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: 'StrataCloud',
    mark: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
        <path
          d="M4 8L12 4L20 8L12 12L4 8Z"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path
          d="M4 13L12 17L20 13M4 17.5L12 21.5L20 17.5"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    name: 'LumenBio',
    mark: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
        <path
          d="M12 3V21M5.6 6.6L18.4 17.4M18.4 6.6L5.6 17.4"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    name: 'PulseOps',
    mark: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
        <path
          d="M3 12H7L10 5L14 19L17 12H21"
          stroke="currentColor"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    name: 'VertexLab',
    mark: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
        <polygon
          points="12,3 21,19 3,19"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
]

export const SocialProofMarquee: React.FC = () => {
  const repeated = [...ENTERPRISE_LOGOS, ...ENTERPRISE_LOGOS]

  return (
    <section className="border-y border-[#0F1056]/[0.07] bg-white py-9 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mb-6 text-center">
        <p className="font-instrument text-[11px] font-medium uppercase tracking-[0.18em] text-[#475569]">
          TRUSTED BY HIGH-GROWTH STARTUPS &amp; GLOBAL ENTERPRISES
        </p>
      </div>

      <div className="relative mx-auto max-w-7xl overflow-hidden">
        {/* Edge fades */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 bg-gradient-to-r from-white to-transparent z-10"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 bg-gradient-to-l from-white to-transparent z-10"
        />

        <div className="flex w-max animate-marquee marquee-track">
          {repeated.map((logo, idx) => (
            <div
              key={`${logo.name}-${idx}`}
              className="mx-6 sm:mx-10 flex items-center gap-2.5 text-[#0F1056]/40 hover:text-[#0F1056] transition-colors duration-200 cursor-default select-none"
            >
              {logo.mark}
              <span className="font-display text-base sm:text-lg font-bold tracking-tight">
                {logo.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
