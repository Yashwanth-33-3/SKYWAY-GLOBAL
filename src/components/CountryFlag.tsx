import React from 'react'

interface CountryFlagProps {
  code: string
  className?: string
}

export const CountryFlag: React.FC<CountryFlagProps> = ({
  code,
  className = 'w-4 h-3 rounded-[2px] shrink-0 overflow-hidden shadow-sm ring-1 ring-white/15',
}) => {
  switch (code) {
    case 'US':
      return (
        <svg viewBox="0 0 24 16" className={className} aria-hidden="true">
          <rect width="24" height="16" fill="#FFFFFF" />
          <rect y="0" width="24" height="2.3" fill="#B22234" />
          <rect y="4.6" width="24" height="2.3" fill="#B22234" />
          <rect y="9.2" width="24" height="2.3" fill="#B22234" />
          <rect y="13.7" width="24" height="2.3" fill="#B22234" />
          <rect width="11" height="9.2" fill="#3C3B6E" />
          <circle cx="3" cy="2.5" r="0.7" fill="#FFFFFF" />
          <circle cx="6" cy="2.5" r="0.7" fill="#FFFFFF" />
          <circle cx="9" cy="2.5" r="0.7" fill="#FFFFFF" />
          <circle cx="4.5" cy="4.6" r="0.7" fill="#FFFFFF" />
          <circle cx="7.5" cy="4.6" r="0.7" fill="#FFFFFF" />
          <circle cx="3" cy="6.8" r="0.7" fill="#FFFFFF" />
          <circle cx="6" cy="6.8" r="0.7" fill="#FFFFFF" />
          <circle cx="9" cy="6.8" r="0.7" fill="#FFFFFF" />
        </svg>
      )
    case 'GB':
      return (
        <svg viewBox="0 0 24 16" className={className} aria-hidden="true">
          <rect width="24" height="16" fill="#012169" />
          <path d="M0 0L24 16M24 0L0 16" stroke="#FFFFFF" strokeWidth="3.2" />
          <path d="M0 0L24 16M24 0L0 16" stroke="#C8102E" strokeWidth="1.6" />
          <path d="M12 0V16M0 8H24" stroke="#FFFFFF" strokeWidth="5" />
          <path d="M12 0V16M0 8H24" stroke="#C8102E" strokeWidth="3" />
        </svg>
      )
    case 'DE':
      return (
        <svg viewBox="0 0 24 16" className={className} aria-hidden="true">
          <rect y="0" width="24" height="5.34" fill="#111111" />
          <rect y="5.33" width="24" height="5.34" fill="#DD0000" />
          <rect y="10.66" width="24" height="5.34" fill="#FFCE00" />
        </svg>
      )
    case 'IN':
      return (
        <svg viewBox="0 0 24 16" className={className} aria-hidden="true">
          <rect y="0" width="24" height="5.34" fill="#FF9933" />
          <rect y="5.33" width="24" height="5.34" fill="#FFFFFF" />
          <rect y="10.66" width="24" height="5.34" fill="#138808" />
          <circle cx="12" cy="8" r="2" fill="none" stroke="#000080" strokeWidth="0.9" />
          <circle cx="12" cy="8" r="0.6" fill="#000080" />
        </svg>
      )
    case 'SG':
      return (
        <svg viewBox="0 0 24 16" className={className} aria-hidden="true">
          <rect y="0" width="24" height="8" fill="#EF3340" />
          <rect y="8" width="24" height="8" fill="#FFFFFF" />
          <circle cx="6.2" cy="4" r="2.3" fill="#FFFFFF" />
          <circle cx="7.2" cy="4" r="1.9" fill="#EF3340" />
          <circle cx="8.8" cy="3" r="0.45" fill="#FFFFFF" />
          <circle cx="9.8" cy="4.2" r="0.45" fill="#FFFFFF" />
          <circle cx="8.5" cy="5.2" r="0.45" fill="#FFFFFF" />
        </svg>
      )
    case 'BR':
      return (
        <svg viewBox="0 0 24 16" className={className} aria-hidden="true">
          <rect width="24" height="16" fill="#009C3B" />
          <polygon points="12,2 21.5,8 12,14 2.5,8" fill="#FFDF00" />
          <circle cx="12" cy="8" r="3.2" fill="#002776" />
          <path d="M9.2 7.6C11 7 13 7.4 14.8 8.6" stroke="#FFFFFF" strokeWidth="0.7" fill="none" />
        </svg>
      )
    case 'AU':
      return (
        <svg viewBox="0 0 24 16" className={className} aria-hidden="true">
          <rect width="24" height="16" fill="#00008B" />
          <rect width="11" height="8" fill="#012169" />
          <path d="M0 0L11 8M11 0L0 8" stroke="#FFFFFF" strokeWidth="1.5" />
          <path d="M5.5 0V8M0 4H11" stroke="#FFFFFF" strokeWidth="2.4" />
          <path d="M5.5 0V8M0 4H11" stroke="#C8102E" strokeWidth="1.3" />
          <circle cx="5.5" cy="12" r="1.2" fill="#FFFFFF" />
          <circle cx="17.5" cy="4.5" r="0.9" fill="#FFFFFF" />
          <circle cx="20" cy="7.5" r="0.8" fill="#FFFFFF" />
          <circle cx="17" cy="11.5" r="0.9" fill="#FFFFFF" />
        </svg>
      )
    case 'AE':
      return (
        <svg viewBox="0 0 24 16" className={className} aria-hidden="true">
          <rect x="6" y="0" width="18" height="5.34" fill="#00732F" />
          <rect x="6" y="5.33" width="18" height="5.34" fill="#FFFFFF" />
          <rect x="6" y="10.66" width="18" height="5.34" fill="#111111" />
          <rect x="0" y="0" width="6.5" height="16" fill="#FF0000" />
        </svg>
      )
    case 'CA':
      return (
        <svg viewBox="0 0 24 16" className={className} aria-hidden="true">
          <rect width="24" height="16" fill="#FFFFFF" />
          <rect x="0" width="6" height="16" fill="#FF0000" />
          <rect x="18" width="6" height="16" fill="#FF0000" />
          <path
            d="M12 3.5L13 6.2L15.4 5.5L14.2 8L15.8 9.2L13.2 9.8L12.6 12.2H11.4L10.8 9.8L8.2 9.2L9.8 8L8.6 5.5L11 6.2Z"
            fill="#FF0000"
          />
        </svg>
      )
    case 'JP':
      return (
        <svg viewBox="0 0 24 16" className={className} aria-hidden="true">
          <rect width="24" height="16" fill="#FFFFFF" />
          <circle cx="12" cy="8" r="4.2" fill="#BC002D" />
        </svg>
      )
    case 'NL':
      return (
        <svg viewBox="0 0 24 16" className={className} aria-hidden="true">
          <rect y="0" width="24" height="5.34" fill="#AE1C28" />
          <rect y="5.33" width="24" height="5.34" fill="#FFFFFF" />
          <rect y="10.66" width="24" height="5.34" fill="#21468B" />
        </svg>
      )
    case 'MX':
      return (
        <svg viewBox="0 0 24 16" className={className} aria-hidden="true">
          <rect x="0" width="8" height="16" fill="#006847" />
          <rect x="8" width="8" height="16" fill="#FFFFFF" />
          <rect x="16" width="8" height="16" fill="#CE1126" />
          <circle cx="12" cy="8" r="1.7" fill="#8B5A2B" />
        </svg>
      )
    case 'FR':
      return (
        <svg viewBox="0 0 24 16" className={className} aria-hidden="true">
          <rect x="0" width="8" height="16" fill="#002395" />
          <rect x="8" width="8" height="16" fill="#FFFFFF" />
          <rect x="16" width="8" height="16" fill="#ED2939" />
        </svg>
      )
    case 'IE':
      return (
        <svg viewBox="0 0 24 16" className={className} aria-hidden="true">
          <rect x="0" width="8" height="16" fill="#169B62" />
          <rect x="8" width="8" height="16" fill="#FFFFFF" />
          <rect x="16" width="8" height="16" fill="#FF883E" />
        </svg>
      )
    case 'ES':
      return (
        <svg viewBox="0 0 24 16" className={className} aria-hidden="true">
          <rect y="0" width="24" height="4" fill="#AA151B" />
          <rect y="4" width="24" height="8" fill="#F1BF00" />
          <rect y="12" width="24" height="4" fill="#AA151B" />
        </svg>
      )
    case 'PL':
      return (
        <svg viewBox="0 0 24 16" className={className} aria-hidden="true">
          <rect y="0" width="24" height="8" fill="#FFFFFF" />
          <rect y="8" width="24" height="8" fill="#DC143C" />
        </svg>
      )
    case 'CH':
      return (
        <svg viewBox="0 0 24 16" className={className} aria-hidden="true">
          <rect width="24" height="16" fill="#FF0000" />
          <rect x="10.5" y="3" width="3" height="10" fill="#FFFFFF" />
          <rect x="7" y="6.5" width="10" height="3" fill="#FFFFFF" />
        </svg>
      )
    case 'SE':
      return (
        <svg viewBox="0 0 24 16" className={className} aria-hidden="true">
          <rect width="24" height="16" fill="#006AA7" />
          <rect x="7" y="0" width="3" height="16" fill="#FECC00" />
          <rect x="0" y="6.5" width="24" height="3" fill="#FECC00" />
        </svg>
      )
    case 'KR':
      return (
        <svg viewBox="0 0 24 16" className={className} aria-hidden="true">
          <rect width="24" height="16" fill="#FFFFFF" />
          <circle cx="12" cy="8" r="4" fill="#CD2E3A" />
          <path d="M8 8 A4 4 0 0 0 16 8 Z" fill="#0047A0" />
        </svg>
      )
    case 'PH':
      return (
        <svg viewBox="0 0 24 16" className={className} aria-hidden="true">
          <rect y="0" width="24" height="8" fill="#0038A8" />
          <rect y="8" width="24" height="8" fill="#CE1126" />
          <polygon points="0,0 10,8 0,16" fill="#FFFFFF" />
          <circle cx="3.8" cy="8" r="1.5" fill="#FCD116" />
        </svg>
      )
    case 'IL':
      return (
        <svg viewBox="0 0 24 16" className={className} aria-hidden="true">
          <rect width="24" height="16" fill="#FFFFFF" />
          <rect y="2" width="24" height="2.4" fill="#0038B8" />
          <rect y="11.6" width="24" height="2.4" fill="#0038B8" />
          <circle cx="12" cy="8" r="2.1" fill="none" stroke="#0038B8" strokeWidth="1.1" />
        </svg>
      )
    default:
      return (
        <span className="font-mono text-[10px] font-bold text-white">
          {code}
        </span>
      )
  }
}
