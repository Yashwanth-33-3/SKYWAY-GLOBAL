import React from 'react'
import { motion } from 'framer-motion'
import { Laptop, Plane, ScanFace, ShieldAlert } from 'lucide-react'

const SAFEGUARDS = [
  {
    id: 'misclassification',
    icon: ShieldAlert,
    tag: 'Risk Indemnification',
    title: 'Misclassification Risk Shield',
    description:
      'Accurate worker classification audits where Skyway Global assumes cross-border misclassification risk.',
    detail: 'Automated 28-point local labor test + instant contractor-to-EOR conversion.',
  },
  {
    id: 'equipment',
    icon: Laptop,
    tag: '120+ Country Logistics',
    title: 'Global IT & Equipment Logistics',
    description:
      'International procurement, doorstep delivery of laptops/gear, and guaranteed device collection upon offboarding.',
    detail: 'Zero-touch MDM enrollment & local customs clearance handled end-to-end.',
  },
  {
    id: 'screening',
    icon: ScanFace,
    tag: 'SOC2 & GDPR Compliant',
    title: 'Integrated Background Checks',
    description:
      'Fast, compliant global background screening for EOR hires, contractors, and local employees directly inside the platform.',
    detail: 'Identity, criminal, education & sanctions checks completed in 24–72h.',
  },
  {
    id: 'visas',
    icon: Plane,
    tag: 'Global Mobility',
    title: 'Visa Sponsorship & Global Mobility',
    description:
      'End-to-end administrative handling for work permits, visa sponsorships, and international relocation logistics.',
    detail: 'Dedicated immigration counsel across US, EU Blue Card, UK, SG & UAE.',
  },
]

export const Safeguards: React.FC = () => {
  return (
    <section className="py-20 sm:py-24 bg-white border-y border-[#0F1056]/[0.07]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.45 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12"
        >
          <div>
            <span className="font-instrument text-[11px] font-semibold uppercase tracking-[0.16em] text-[#6366F1]">
              Enterprise Safeguards &amp; Add-Ons
            </span>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold text-[#0F1056] leading-[1.35]">
              Built-In Protection Beyond Payroll
            </h2>
          </div>
          <p className="max-w-md text-sm sm:text-base text-[#475569]">
            Every operational edge case—from hardware customs to cross-border
            worker classification—is native to your Skyway workspace.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {SAFEGUARDS.map((item, idx) => {
            const Icon = item.icon
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="group relative overflow-hidden text-left rounded-2xl p-6 bg-white border-2 border-[#0F1056]/[0.14] hover:border-[#6366F1]/55 hover:bg-[#F8FAFC] hover:-translate-y-1 hover:shadow-[0_16px_40px_-14px_rgba(99,102,241,0.24)] transition-all duration-300 flex flex-col justify-between select-text"
              >
                {/* Static Related Watermark Logo Appearing on Hover */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-5 -bottom-5 text-[#6366F1]/[0.09] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                >
                  <Icon className="w-36 h-36" strokeWidth={1.15} />
                </div>

                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-5">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0F1056]/[0.05] text-[#0F1056] group-hover:bg-[#6366F1] group-hover:text-white group-hover:shadow-sm transition-colors duration-300">
                      <Icon className="w-5 h-5" strokeWidth={1.75} />
                    </div>
                    <span className="font-instrument text-[10px] font-medium uppercase tracking-wider text-[#475569]">
                      {item.tag}
                    </span>
                  </div>

                  <h3 className="font-display text-lg font-bold text-[#0F1056] leading-[1.4]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-[#475569] leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="relative z-10 mt-5 pt-3 border-t border-[#0F1056]/[0.08]">
                  <span className="text-xs font-medium text-[#6366F1]">
                    {item.detail}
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
