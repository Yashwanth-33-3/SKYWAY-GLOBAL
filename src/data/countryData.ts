export interface DemoCountry {
  code: string
  name: string
  dialCode: string
  flag: string
}

export const DEMO_COUNTRIES: DemoCountry[] = [
  { code: 'US', name: 'United States', dialCode: '+1', flag: '🇺🇸' },
  { code: 'GB', name: 'United Kingdom', dialCode: '+44', flag: '🇬🇧' },
  { code: 'IN', name: 'India', dialCode: '+91', flag: '🇮🇳' },
  { code: 'DE', name: 'Germany', dialCode: '+49', flag: '🇩🇪' },
  { code: 'SG', name: 'Singapore', dialCode: '+65', flag: '🇸🇬' },
  { code: 'CA', name: 'Canada', dialCode: '+1', flag: '🇨🇦' },
  { code: 'AU', name: 'Australia', dialCode: '+61', flag: '🇦🇺' },
  { code: 'AE', name: 'United Arab Emirates', dialCode: '+971', flag: '🇦🇪' },
  { code: 'NL', name: 'Netherlands', dialCode: '+31', flag: '🇳🇱' },
  { code: 'BR', name: 'Brazil', dialCode: '+55', flag: '🇧🇷' },
  { code: 'JP', name: 'Japan', dialCode: '+81', flag: '🇯🇵' },
  { code: 'MX', name: 'Mexico', dialCode: '+52', flag: '🇲🇽' },
  { code: 'FR', name: 'France', dialCode: '+33', flag: '🇫🇷' },
  { code: 'IE', name: 'Ireland', dialCode: '+353', flag: '🇮🇪' },
  { code: 'ES', name: 'Spain', dialCode: '+34', flag: '🇪🇸' },
  { code: 'PL', name: 'Poland', dialCode: '+48', flag: '🇵🇱' },
  { code: 'CH', name: 'Switzerland', dialCode: '+41', flag: '🇨🇭' },
  { code: 'SE', name: 'Sweden', dialCode: '+46', flag: '🇸🇪' },
  { code: 'KR', name: 'South Korea', dialCode: '+82', flag: '🇰🇷' },
  { code: 'PH', name: 'Philippines', dialCode: '+63', flag: '🇵🇭' },
  { code: 'IL', name: 'Israel', dialCode: '+972', flag: '🇮🇱' },
]

export const COMPANY_SIZE_OPTIONS = [
  '1–10',
  '11–50',
  '51–200',
  '201–500',
  '501–1,000',
  '1,000+',
] as const

export const DEMO_TIME_SLOTS = [
  '09:30 AM',
  '10:00 AM',
  '11:30 AM',
  '02:00 PM',
  '03:30 PM',
  '05:00 PM',
] as const

export interface DemoTimezone {
  id: string
  label: string
  offsetMinutes: number
}

export const DEMO_TIMEZONES: DemoTimezone[] = [
  { id: 'IST', label: 'IST (UTC+5:30)', offsetMinutes: 330 },
  { id: 'EST', label: 'EST (UTC-5)', offsetMinutes: -300 },
  { id: 'PST', label: 'PST (UTC-8)', offsetMinutes: -480 },
  { id: 'GMT', label: 'GMT (UTC+0)', offsetMinutes: 0 },
  { id: 'CET', label: 'CET (UTC+1)', offsetMinutes: 60 },
  { id: 'SGT', label: 'SGT (UTC+8)', offsetMinutes: 480 },
  { id: 'AEST', label: 'AEST (UTC+10)', offsetMinutes: 600 },
]

export function detectDefaultTimezone(): string {
  // JS getTimezoneOffset returns minutes behind UTC (e.g. IST UTC+5:30 => -330)
  const localOffsetMinutes = -new Date().getTimezoneOffset()
  let best = DEMO_TIMEZONES[0]
  let smallestDiff = Number.POSITIVE_INFINITY

  for (const tz of DEMO_TIMEZONES) {
    const diff = Math.abs(tz.offsetMinutes - localOffsetMinutes)
    if (diff < smallestDiff) {
      smallestDiff = diff
      best = tz
    }
  }

  return best.id
}
