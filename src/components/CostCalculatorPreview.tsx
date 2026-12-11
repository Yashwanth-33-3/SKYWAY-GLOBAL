import React from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Calculator, DollarSign } from 'lucide-react'
import { COUNTRY_HUBS, CountryHub } from '../data/countries'
import { CountryFlag } from './CountryFlag'

interface CostCalculatorPreviewProps {
  selectedCountryId: string
  onSelectCountryId: (id: string) => void
  annualSalaryUSD: number
  onChangeSalaryUSD: (salary: number) => void
  onOpenFullBreakdown: () => void
}

const EOR_MONTHLY_FEE_USD = 499

export function formatCurrency(amount: number, currency = 'USD'): string {
  try {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency,
      maximumFractionDigits: 0,
    }).format(amount)
  } catch {
    return `$${Math.round(amount).toLocaleString('en-US')}`
  }
}

export const CostCalculatorPreview: React.FC<CostCalculatorPreviewProps> = ({
  selectedCountryId,
  onSelectCountryId,
  annualSalaryUSD,
  onChangeSalaryUSD,
  onOpenFullBreakdown,
}) => {
  const country: CountryHub =
    COUNTRY_HUBS.find((c) => c.id === selectedCountryId) ?? COUNTRY_HUBS[2]

  const safeSalary = Math.max(15000, Math.min(500000, annualSalaryUSD || 0))
  const monthlyGrossUSD = safeSalary / 12
  const monthlyEmployerTaxUSD = (safeSalary * country.employerTaxRate) / 12
  const totalMonthlyCostUSD =
    monthlyGrossUSD + monthlyEmployerTaxUSD + EOR_MONTHLY_FEE_USD
  const totalMonthlyLocal = totalMonthlyCostUSD * country.fxRateFromUSD

  const salaryPct = (monthlyGrossUSD / totalMonthlyCostUSD) * 100
  const taxPct = (monthlyEmployerTaxUSD / totalMonthlyCostUSD) * 100
  const feePct = (EOR_MONTHLY_FEE_USD / totalMonthlyCostUSD) * 100

  const handleCountrySelect = (id: string) => {
    const next = COUNTRY_HUBS.find((c) => c.id === id)
    onSelectCountryId(id)
    if (next) onChangeSalaryUSD(next.defaultSalaryUSD)
  }

  return (
    <section id="cost-calculator" className="py-14 sm:py-20 bg-[#F8FAFC]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          id="cost-calculator-card"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="relative rounded-[32px] bg-[#07082E] bg-[radial-gradient(115%_95%_at_85%_15%,rgba(99,102,241,0.26)_0%,rgba(15,16,86,0.94)_50%,#07082E_100%)] p-8 sm:p-12 lg:p-14 border border-white/10 overflow-hidden"
        >
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left Column: Clean Inputs */}
            <div className="lg:col-span-6 space-y-7">
              <div className="space-y-3">
                <div className="inline-flex items-center gap-2 rounded-full bg-white/[0.08] border border-white/15 px-3 py-1">
                  <Calculator className="w-3.5 h-3.5 text-[#6366F1]" />
                  <span className="font-instrument text-[11px] font-semibold uppercase tracking-wider text-indigo-200">
                    Employer Cost Engine
                  </span>
                </div>

                <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white leading-[1.35]">
                  Estimate Total Hiring Cost in Seconds
                </h2>

                <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-lg">
                  Preview statutory employer contributions, local payroll, and
                  EOR pricing across 120+ countries with zero hidden markups.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="calc-country"
                    className="block font-instrument text-[11px] uppercase tracking-wider text-slate-300 mb-2"
                  >
                    Hiring Country
                  </label>
                  <select
                    id="calc-country"
                    value={country.id}
                    onChange={(e) => handleCountrySelect(e.target.value)}
                    className="w-full rounded-xl bg-white/[0.08] border border-white/15 px-3.5 py-3 text-sm font-medium text-white focus:outline-none focus:ring-2 focus:ring-[#6366F1] cursor-pointer"
                  >
                    {COUNTRY_HUBS.map((c) => (
                      <option
                        key={c.id}
                        value={c.id}
                        className="bg-[#0F1056] text-white"
                      >
                        {c.name} ({c.currency})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="calc-salary"
                    className="block font-instrument text-[11px] uppercase tracking-wider text-slate-300 mb-2"
                  >
                    Gross Annual Salary (USD)
                  </label>
                  <div className="relative">
                    <DollarSign className="w-4 h-4 text-indigo-300 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="calc-salary"
                      type="number"
                      min={15000}
                      max={500000}
                      step={2500}
                      value={annualSalaryUSD}
                      onChange={(e) =>
                        onChangeSalaryUSD(Number(e.target.value))
                      }
                      className="w-full rounded-xl bg-white/[0.08] border border-white/15 pl-8 pr-3.5 py-3 font-instrument text-sm font-semibold text-white focus:outline-none focus:ring-2 focus:ring-[#6366F1]"
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <input
                  type="range"
                  aria-label="Adjust gross annual salary"
                  min={25000}
                  max={250000}
                  step={2500}
                  value={Math.min(250000, Math.max(25000, safeSalary))}
                  onChange={(e) => onChangeSalaryUSD(Number(e.target.value))}
                  className="w-full accent-[#6366F1] cursor-pointer"
                />
                <div className="flex justify-between font-instrument text-[11px] text-slate-400">
                  <span>$25k</span>
                  <span className="text-indigo-200 font-medium">
                    {formatCurrency(safeSalary)} / yr
                  </span>
                  <span>$250k</span>
                </div>
              </div>
            </div>

            {/* Right Column: Clean Airy Summary Card */}
            <div className="lg:col-span-6">
              <div className="rounded-2xl bg-[#0B0D44]/80 backdrop-blur-xl border border-white/15 p-6 sm:p-8 space-y-6">
                {/* Country Header */}
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <CountryFlag
                      code={country.code}
                      className="w-8 h-6 rounded-[4px] shrink-0 overflow-hidden ring-1 ring-white/20"
                    />
                    <div>
                      <div className="font-display text-lg font-bold text-white leading-tight">
                        {country.name}
                      </div>
                      <div className="text-xs text-slate-400">
                        Onboard in {country.onboardingSpeed}
                      </div>
                    </div>
                  </div>
                  <span className="rounded-full bg-white/[0.08] border border-white/10 px-3 py-1 font-instrument text-[11px] font-semibold text-indigo-200">
                    +{(country.employerTaxRate * 100).toFixed(1)}% Taxes
                  </span>
                </div>

                {/* Minimal Animated Proportion Bar */}
                <div className="h-2 w-full rounded-full bg-white/10 overflow-hidden flex gap-0.5">
                  <motion.div
                    className="h-full bg-[#6366F1]"
                    initial={false}
                    animate={{ width: `${salaryPct}%` }}
                    transition={{ duration: 0.35, ease: 'easeOut' }}
                  />
                  <motion.div
                    className="h-full bg-cyan-400"
                    initial={false}
                    animate={{ width: `${taxPct}%` }}
                    transition={{ duration: 0.35, ease: 'easeOut' }}
                  />
                  <motion.div
                    className="h-full bg-emerald-400"
                    initial={false}
                    animate={{ width: `${feePct}%` }}
                    transition={{ duration: 0.35, ease: 'easeOut' }}
                  />
                </div>

                {/* 3 Clean Monthly Lines */}
                <div className="space-y-3 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-2 text-slate-300">
                      <span className="h-2 w-2 rounded-full bg-[#6366F1]" />
                      Base Gross Salary
                    </span>
                    <span className="font-instrument font-semibold text-white">
                      {formatCurrency(monthlyGrossUSD)}
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-2 text-slate-300">
                      <span className="h-2 w-2 rounded-full bg-cyan-400" />
                      Employer Statutory Taxes
                    </span>
                    <span className="font-instrument font-semibold text-white">
                      {formatCurrency(monthlyEmployerTaxUSD)}
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-2 text-slate-300">
                      <span className="h-2 w-2 rounded-full bg-emerald-400" />
                      Skyway EOR Platform
                    </span>
                    <span className="font-instrument font-semibold text-white">
                      {formatCurrency(EOR_MONTHLY_FEE_USD)}
                    </span>
                  </div>
                </div>

                {/* Total Monthly Cost + Action */}
                <div className="pt-5 border-t border-white/10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                  <div>
                    <div className="text-xs text-slate-400">
                      Total Monthly Cost
                    </div>
                    <div className="mt-1 font-instrument text-3xl font-bold text-white leading-none">
                      {formatCurrency(totalMonthlyCostUSD)}
                      <span className="text-sm font-normal text-slate-400">
                        /mo
                      </span>
                    </div>
                    <div className="mt-1.5 font-instrument text-xs text-indigo-200/90">
                      ≈ {formatCurrency(totalMonthlyLocal, country.currency)}/mo ·
                      Saves $100k+ entity setup
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={onOpenFullBreakdown}
                    className="group shrink-0 inline-flex items-center justify-center gap-2 rounded-full bg-[#6366F1] hover:bg-[#5254e6] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_8px_24px_-4px_rgba(99,102,241,0.55)] transition-all"
                  >
                    <span>Full Breakdown</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
