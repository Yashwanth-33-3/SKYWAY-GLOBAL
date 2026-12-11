import React from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, MessageSquare } from 'lucide-react'
import { ModalType } from './Navbar'

interface FinalCTAProps {
  onOpenModal: (modal: ModalType) => void
}

export const FinalCTA: React.FC<FinalCTAProps> = ({ onOpenModal }) => {
  return (
    <>
      {/* Oversized Brand Wordmark Band Above Final CTA */}
      <div className="bg-[#F8FAFC] pt-6 sm:pt-10 pb-4 sm:pb-6 overflow-hidden">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8"
        >
          <img
            src="/images/frame-44-555.png"
            alt="SKYWAY EOR"
            className="w-full h-auto object-contain select-none pointer-events-none"
          />
        </motion.div>
      </div>

      <section className="relative bg-[#0F1056] py-20 sm:py-28 overflow-hidden">
        {/* Aurora Indigo Gradient Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_65%_55%_at_50%_0%,rgba(99,102,241,0.38),transparent_70%),radial-gradient(ellipse_50%_50%_at_80%_100%,rgba(34,211,238,0.16),transparent_70%)]"
        />

        <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-3.5 py-1 font-instrument text-[11px] font-semibold uppercase tracking-wider text-indigo-200">
              120+ Countries · 24/7 AI + Legal Counsel
            </span>

            <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-white leading-[1.34]">
              Ready to Build Your Borderless Workforce?
            </h2>

            <p className="mx-auto max-w-2xl text-base sm:text-lg text-[#CBD5E1] leading-relaxed">
              Onboard, manage, and pay your international team with dedicated
              legal expertise and 24/7 AI support.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-2">
              <button
                type="button"
                onClick={() => onOpenModal('demo')}
                className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#6366F1] hover:bg-[#5254e6] px-8 py-3.5 text-sm sm:text-base font-semibold text-white shadow-[0_12px_36px_-6px_rgba(99,102,241,0.7)] transition-all active:scale-[0.98]"
              >
                <span>Book a Demo</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </button>

              <button
                type="button"
                onClick={() => onOpenModal('sales')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-white/10 hover:bg-white/15 backdrop-blur-md border border-white/20 px-8 py-3.5 text-sm sm:text-base font-semibold text-white transition-all"
              >
                <MessageSquare className="w-4 h-4 text-indigo-200" />
                <span>Contact Sales</span>
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  )
}
