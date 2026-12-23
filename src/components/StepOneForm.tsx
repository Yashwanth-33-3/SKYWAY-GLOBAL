import React, { useEffect, useMemo, useRef, useState } from 'react'
import { ArrowRight, Check, ChevronDown, Search } from 'lucide-react'
import { COMPANY_SIZE_OPTIONS, DEMO_COUNTRIES } from '../data/countryData'
import { CountryFlag } from './CountryFlag'

export interface DemoFormData {
  workEmail: string
  firstName: string
  lastName: string
  companySize: string
  countryCode: string
  phoneCountryCode: string
  website: string
  dialCode: string
  phone: string
}

interface StepOneFormProps {
  formData: DemoFormData
  onChange: (next: DemoFormData) => void
  onNext: () => void
}

type FormErrors = Partial<Record<keyof DemoFormData, string>>

function formatPhoneDigits(raw: string): string {
  return raw.replace(/[^\d\s-]/g, '').slice(0, 18)
}

function isValidEmail(val: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val.trim())
}

function isValidWebsite(val: string): boolean {
  const trimmed = val.trim()
  if (!trimmed) return false
  const withProto = /^https?:\/\//i.test(trimmed)
    ? trimmed
    : `https://${trimmed}`
  try {
    const parsed = new URL(withProto)
    return parsed.hostname.includes('.')
  } catch {
    return false
  }
}

export const StepOneForm: React.FC<StepOneFormProps> = ({
  formData,
  onChange,
  onNext,
}) => {
  const [errors, setErrors] = useState<FormErrors>({})
  const [countryOpen, setCountryOpen] = useState(false)
  const [countryQuery, setCountryQuery] = useState('')
  const [dialOpen, setDialOpen] = useState(false)

  const countryDropdownRef = useRef<HTMLDivElement | null>(null)
  const dialDropdownRef = useRef<HTMLDivElement | null>(null)
  const searchInputRef = useRef<HTMLInputElement | null>(null)

  const selectedCountry = useMemo(
    () =>
      DEMO_COUNTRIES.find((c) => c.code === formData.countryCode) ||
      DEMO_COUNTRIES[0],
    [formData.countryCode]
  )

  const selectedDialCountry = useMemo(
    () =>
      DEMO_COUNTRIES.find((c) => c.code === formData.phoneCountryCode) ||
      DEMO_COUNTRIES.find((c) => c.dialCode === formData.dialCode) ||
      selectedCountry,
    [formData.phoneCountryCode, formData.dialCode, selectedCountry]
  )

  const filteredCountries = useMemo(() => {
    const q = countryQuery.trim().toLowerCase()
    if (!q) return DEMO_COUNTRIES
    return DEMO_COUNTRIES.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.code.toLowerCase().includes(q) ||
        c.dialCode.includes(q)
    )
  }, [countryQuery])

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (
        countryDropdownRef.current &&
        !countryDropdownRef.current.contains(e.target as Node)
      ) {
        setCountryOpen(false)
      }
      if (
        dialDropdownRef.current &&
        !dialDropdownRef.current.contains(e.target as Node)
      ) {
        setDialOpen(false)
      }
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setCountryOpen(false)
        setDialOpen(false)
      }
    }
    document.addEventListener('mousedown', onDocClick)
    window.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onDocClick)
      window.removeEventListener('keydown', onKey)
    }
  }, [])

  useEffect(() => {
    if (countryOpen) {
      window.setTimeout(() => searchInputRef.current?.focus(), 40)
    } else {
      setCountryQuery('')
    }
  }, [countryOpen])

  const updateField = <K extends keyof DemoFormData>(
    key: K,
    value: DemoFormData[K]
  ) => {
    onChange({ ...formData, [key]: value })
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: undefined }))
    }
  }

  const handleSelectCountry = (code: string) => {
    const match = DEMO_COUNTRIES.find((c) => c.code === code)
    onChange({
      ...formData,
      countryCode: code,
      phoneCountryCode: code,
      dialCode: match ? match.dialCode : formData.dialCode,
    })
    setErrors((prev) => ({ ...prev, countryCode: undefined }))
    setCountryOpen(false)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const nextErrors: FormErrors = {}

    if (!isValidEmail(formData.workEmail)) {
      nextErrors.workEmail = 'Enter a valid work email address.'
    }
    if (!formData.firstName.trim()) {
      nextErrors.firstName = 'First name is required.'
    }
    if (!formData.lastName.trim()) {
      nextErrors.lastName = 'Last name is required.'
    }
    if (!formData.companySize) {
      nextErrors.companySize = 'Select your company headcount.'
    }
    if (!formData.countryCode) {
      nextErrors.countryCode = 'Select a country or region.'
    }
    if (!isValidWebsite(formData.website)) {
      nextErrors.website = 'Enter a valid company website URL.'
    }
    const digitCount = formData.phone.replace(/\D/g, '').length
    if (digitCount < 6) {
      nextErrors.phone = 'Enter a valid phone number.'
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }

    onNext()
  }

  const inputBaseClass =
    'w-full rounded-xl bg-[#F8FAFC] border border-[#0F1056]/15 px-4 py-3 text-sm text-[#0F1056] placeholder:text-slate-400 transition-colors focus:bg-white focus:border-[#6366F1] focus:ring-2 focus:ring-[#6366F1]/20 focus:outline-none'

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-2xl bg-white border-2 border-[#0F1056]/[0.14] p-6 sm:p-8 shadow-[0_20px_50px_-15px_rgba(15,16,86,0.08)] space-y-5"
    >
      <div>
        <h2 className="font-display text-2xl sm:text-[1.75rem] font-extrabold leading-[1.3] tracking-tight text-[#0F1056]">
          Book Your SKYWAY GLOBAL Demo
        </h2>
        <p className="mt-1.5 text-sm text-[#475569]">
          Tell us about your team so we can tailor your global EOR and payroll
          walkthrough.
        </p>
      </div>

      {/* 1. Work Email */}
      <div>
        <label
          htmlFor="demo-work-email"
          className="block text-xs font-semibold text-[#0F1056] mb-1.5"
        >
          Work email <span className="text-[#6366F1]">*</span>
        </label>
        <input
          id="demo-work-email"
          type="email"
          autoComplete="email"
          value={formData.workEmail}
          onChange={(e) => updateField('workEmail', e.target.value)}
          placeholder="name@company.com"
          className={`${inputBaseClass} ${
            errors.workEmail ? 'border-rose-500 focus:border-rose-500' : ''
          }`}
        />
        {errors.workEmail && (
          <p className="mt-1.5 text-xs text-rose-600">{errors.workEmail}</p>
        )}
      </div>

      {/* 2. First Name & Last Name */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="demo-first-name"
            className="block text-xs font-semibold text-[#0F1056] mb-1.5"
          >
            First name <span className="text-[#6366F1]">*</span>
          </label>
          <input
            id="demo-first-name"
            type="text"
            autoComplete="given-name"
            value={formData.firstName}
            onChange={(e) => updateField('firstName', e.target.value)}
            placeholder="Alex"
            className={`${inputBaseClass} ${
              errors.firstName ? 'border-rose-500 focus:border-rose-500' : ''
            }`}
          />
          {errors.firstName && (
            <p className="mt-1.5 text-xs text-rose-600">{errors.firstName}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="demo-last-name"
            className="block text-xs font-semibold text-[#0F1056] mb-1.5"
          >
            Last name <span className="text-[#6366F1]">*</span>
          </label>
          <input
            id="demo-last-name"
            type="text"
            autoComplete="family-name"
            value={formData.lastName}
            onChange={(e) => updateField('lastName', e.target.value)}
            placeholder="Morgan"
            className={`${inputBaseClass} ${
              errors.lastName ? 'border-rose-500 focus:border-rose-500' : ''
            }`}
          />
          {errors.lastName && (
            <p className="mt-1.5 text-xs text-rose-600">{errors.lastName}</p>
          )}
        </div>
      </div>

      {/* 3. Company Size & 4. Region / Country */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="demo-company-size"
            className="block text-xs font-semibold text-[#0F1056] mb-1.5"
          >
            How many people work at your company?{' '}
            <span className="text-[#6366F1]">*</span>
          </label>
          <div className="relative">
            <select
              id="demo-company-size"
              value={formData.companySize}
              onChange={(e) => updateField('companySize', e.target.value)}
              className={`${inputBaseClass} appearance-none pr-10 cursor-pointer ${
                !formData.companySize ? 'text-slate-400' : 'text-[#0F1056]'
              } ${
                errors.companySize
                  ? 'border-rose-500 focus:border-rose-500'
                  : ''
              }`}
            >
              <option value="" className="bg-white text-slate-400">
                Select team size
              </option>
              {COMPANY_SIZE_OPTIONS.map((size) => (
                <option
                  key={size}
                  value={size}
                  className="bg-white text-[#0F1056]"
                >
                  {size} employees
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#475569]" />
          </div>
          {errors.companySize && (
            <p className="mt-1.5 text-xs text-rose-600">{errors.companySize}</p>
          )}
        </div>

        {/* Searchable Region / Country Dropdown */}
        <div ref={countryDropdownRef} className="relative">
          <label
            id="demo-country-label"
            className="block text-xs font-semibold text-[#0F1056] mb-1.5"
          >
            Region / Country <span className="text-[#6366F1]">*</span>
          </label>
          <button
            type="button"
            aria-labelledby="demo-country-label"
            aria-expanded={countryOpen}
            onClick={() => setCountryOpen((prev) => !prev)}
            className={`${inputBaseClass} flex items-center justify-between gap-2 text-left ${
              countryOpen ? 'bg-white border-[#6366F1] ring-2 ring-[#6366F1]/20' : ''
            } ${errors.countryCode ? 'border-rose-500' : ''}`}
          >
            <span className="flex items-center gap-2.5 min-w-0">
              <CountryFlag
                code={selectedCountry.code}
                className="w-4 h-3 rounded-[2px] shrink-0 overflow-hidden shadow-sm ring-1 ring-[#0F1056]/15"
              />
              <span className="truncate text-[#0F1056]">
                {selectedCountry.name}
              </span>
            </span>
            <ChevronDown
              className={`w-4 h-4 text-[#475569] shrink-0 transition-transform ${
                countryOpen ? 'rotate-180 text-[#6366F1]' : ''
              }`}
            />
          </button>

          {countryOpen && (
            <div className="absolute left-0 right-0 top-full z-30 mt-2 rounded-xl border border-[#0F1056]/15 bg-white shadow-[0_24px_60px_-15px_rgba(15,16,86,0.22)] overflow-hidden">
              <div className="flex items-center gap-2 border-b border-[#0F1056]/10 px-3 py-2.5">
                <Search className="w-3.5 h-3.5 text-[#475569] shrink-0" />
                <input
                  ref={searchInputRef}
                  type="text"
                  value={countryQuery}
                  onChange={(e) => setCountryQuery(e.target.value)}
                  placeholder="Search country or code..."
                  className="w-full bg-transparent text-xs text-[#0F1056] placeholder:text-slate-400 focus:outline-none"
                />
              </div>
              <div className="max-h-56 overflow-y-auto p-1.5 space-y-0.5">
                {filteredCountries.length === 0 ? (
                  <div className="px-3 py-2.5 text-xs text-[#475569]">
                    No matching countries
                  </div>
                ) : (
                  filteredCountries.map((country) => {
                    const active = country.code === selectedCountry.code
                    return (
                      <button
                        key={country.code}
                        type="button"
                        onClick={() => handleSelectCountry(country.code)}
                        className={`w-full flex items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-left text-xs transition-colors ${
                          active
                            ? 'bg-[#6366F1]/10 text-[#0F1056] font-semibold'
                            : 'text-[#475569] hover:bg-[#F8FAFC] hover:text-[#0F1056]'
                        }`}
                      >
                        <span className="flex items-center gap-2 min-w-0">
                          <CountryFlag
                            code={country.code}
                            className="w-4 h-3 rounded-[2px] shrink-0 overflow-hidden shadow-sm ring-1 ring-[#0F1056]/15"
                          />
                          <span className="truncate">{country.name}</span>
                        </span>
                        <span className="flex items-center gap-1.5 font-instrument text-[11px] font-medium text-[#475569] shrink-0">
                          <span>{country.dialCode}</span>
                          {active && (
                            <Check className="w-3.5 h-3.5 text-[#10B981]" />
                          )}
                        </span>
                      </button>
                    )
                  })
                )}
              </div>
            </div>
          )}
          {errors.countryCode && (
            <p className="mt-1.5 text-xs text-rose-600">{errors.countryCode}</p>
          )}
        </div>
      </div>

      {/* 5. Company Website */}
      <div>
        <label
          htmlFor="demo-website"
          className="block text-xs font-semibold text-[#0F1056] mb-1.5"
        >
          Company website <span className="text-[#6366F1]">*</span>
        </label>
        <input
          id="demo-website"
          type="url"
          value={formData.website}
          onChange={(e) => updateField('website', e.target.value)}
          placeholder="https://yourcompany.com"
          className={`${inputBaseClass} ${
            errors.website ? 'border-rose-500 focus:border-rose-500' : ''
          }`}
        />
        {errors.website && (
          <p className="mt-1.5 text-xs text-rose-600">{errors.website}</p>
        )}
      </div>

      {/* 6. Combined Phone Number Input Group */}
      <div>
        <label
          htmlFor="demo-phone"
          className="block text-xs font-semibold text-[#0F1056] mb-1.5"
        >
          Phone number <span className="text-[#6366F1]">*</span>
        </label>
        <div
          className={`flex items-stretch rounded-xl bg-[#F8FAFC] border transition-colors focus-within:bg-white focus-within:border-[#6366F1] focus-within:ring-2 focus-within:ring-[#6366F1]/20 ${
            errors.phone ? 'border-rose-500' : 'border-[#0F1056]/15'
          }`}
        >
          {/* Left Prefix Dropdown (auto-synced with Region/Country, manually overrideable) */}
          <div ref={dialDropdownRef} className="relative shrink-0">
            <button
              type="button"
              onClick={() => setDialOpen((prev) => !prev)}
              aria-label="Select country calling code"
              className="h-full inline-flex items-center gap-2 rounded-l-xl border-r border-[#0F1056]/10 bg-white/80 px-3.5 py-3 font-instrument text-xs font-semibold text-[#0F1056] hover:bg-white transition-colors"
            >
              <CountryFlag
                code={selectedDialCountry.code}
                className="w-4 h-3 rounded-[2px] shrink-0 overflow-hidden shadow-sm ring-1 ring-[#0F1056]/15"
              />
              <span>{formData.dialCode}</span>
              <ChevronDown className="w-3.5 h-3.5 text-[#475569]" />
            </button>

            {dialOpen && (
              <div className="absolute left-0 bottom-full mb-2 z-30 w-56 max-h-56 overflow-y-auto rounded-xl border border-[#0F1056]/15 bg-white p-1.5 shadow-[0_24px_60px_-15px_rgba(15,16,86,0.22)] space-y-0.5">
                {DEMO_COUNTRIES.map((country) => (
                  <button
                    key={`dial-${country.code}`}
                    type="button"
                    onClick={() => {
                      onChange({
                        ...formData,
                        dialCode: country.dialCode,
                        phoneCountryCode: country.code,
                      })
                      setDialOpen(false)
                    }}
                    className={`w-full flex items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 text-left text-xs transition-colors ${
                      country.code === selectedDialCountry.code
                        ? 'bg-[#6366F1]/10 text-[#0F1056] font-semibold'
                        : 'text-[#475569] hover:bg-[#F8FAFC] hover:text-[#0F1056]'
                    }`}
                  >
                    <span className="flex items-center gap-2 truncate">
                      <CountryFlag
                        code={country.code}
                        className="w-4 h-3 rounded-[2px] shrink-0 overflow-hidden shadow-sm ring-1 ring-[#0F1056]/15"
                      />
                      <span className="truncate">{country.name}</span>
                    </span>
                    <span className="font-instrument text-[11px] font-semibold text-[#6366F1] shrink-0">
                      {country.dialCode}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right Phone Input */}
          <input
            id="demo-phone"
            type="tel"
            autoComplete="tel-national"
            value={formData.phone}
            onChange={(e) =>
              updateField('phone', formatPhoneDigits(e.target.value))
            }
            placeholder="555 234 5678"
            className="flex-1 min-w-0 bg-transparent px-4 py-3 text-sm text-[#0F1056] placeholder:text-slate-400 focus:outline-none"
          />
        </div>
        {errors.phone && (
          <p className="mt-1.5 text-xs text-rose-600">{errors.phone}</p>
        )}
      </div>

      {/* 7. Primary CTA */}
      <button
        type="submit"
        className="group mt-2 w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#6366F1] hover:bg-[#5254e6] px-6 py-3.5 text-sm sm:text-base font-semibold text-white shadow-[0_12px_34px_-6px_rgba(99,102,241,0.65)] hover:shadow-[0_16px_40px_-4px_rgba(99,102,241,0.8)] transition-all duration-200 active:scale-[0.99]"
      >
        <span>Choose a date and time</span>
        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
      </button>
    </form>
  )
}
