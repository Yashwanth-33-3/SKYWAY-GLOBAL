import React, { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { FileCheck2, ShieldCheck, X } from 'lucide-react'

interface LegalHubModalProps {
  open: boolean
  onClose: () => void
}

export const LegalHubModal: React.FC<LegalHubModalProps> = ({
  open,
  onClose,
}) => {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-hub-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#07082E]/70 backdrop-blur-md"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            className="relative z-10 w-full max-w-xl rounded-3xl bg-white border border-[#0F1056]/10 p-6 sm:p-8 text-[#0F1056] shadow-[0_32px_90px_-15px_rgba(7,8,46,0.45)]"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close Legal Hub"
              className="absolute right-5 top-5 rounded-full p-2 text-[#475569] hover:bg-slate-100 hover:text-[#0F1056] transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="inline-flex items-center gap-2 rounded-full bg-[#F8FAFC] border border-[#0F1056]/10 px-3 py-1 mb-4">
              <ShieldCheck className="w-3.5 h-3.5 text-[#6366F1]" />
              <span className="font-instrument text-[11px] font-semibold uppercase tracking-wider text-[#0F1056]">
                SKYWAY GLOBAL LEGAL HUB
              </span>
            </div>

            <h2
              id="legal-hub-title"
              className="font-display text-xl sm:text-2xl font-extrabold leading-[1.3] text-[#0F1056]"
            >
              Platform Terms &amp; Global Compliance Policies
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-[#475569] leading-relaxed">
              Your workspace access and global hiring workflows are governed by
              SKYWAY GLOBAL&apos;s enterprise agreements and regional data
              protection commitments.
            </p>

            <div className="mt-5 space-y-3">
              {[
                {
                  title: 'Master Services & Platform Terms',
                  desc: 'Covers Employer of Record, Global Payroll, Contractor Management (AoR), and HRIS usage across 120+ jurisdictions.',
                },
                {
                  title: 'Global Data Processing & GDPR Addendum',
                  desc: 'SOC2 Type II and ISO 27001 encrypted employee records, payroll ledgers, and cross-border data transfer safeguards.',
                },
                {
                  title: 'Acceptable Use & Skyway AI Safeguards',
                  desc: 'Governs automated compliance checks, document verification, and role-based workspace access controls.',
                },
              ].map((doc) => (
                <div
                  key={doc.title}
                  className="flex items-start gap-3 rounded-xl border-2 border-[#0F1056]/[0.12] bg-[#F8FAFC] p-3.5"
                >
                  <FileCheck2 className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
                  <div>
                    <div className="text-sm font-semibold text-[#0F1056]">
                      {doc.title}
                    </div>
                    <p className="mt-0.5 text-xs text-[#475569] leading-relaxed">
                      {doc.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={onClose}
                className="rounded-full bg-[#6366F1] hover:bg-[#5254e6] px-6 py-2.5 text-sm font-semibold text-white shadow-[0_10px_28px_-6px_rgba(99,102,241,0.55)] transition-colors"
              >
                Close Legal Hub
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
