import React from 'react'
import { Github, Instagram, Linkedin, Youtube } from 'lucide-react'
import { ModalType } from './Navbar'

interface FooterProps {
  onNavigate: (route: string) => void
  onOpenModal: (modal: ModalType) => void
  onScrollToSection: (sectionId: string) => void
}

export const Footer: React.FC<FooterProps> = ({
  onNavigate,
  onOpenModal,
  onScrollToSection,
}) => {

  return (
    <footer className="bg-[#07082E] text-[#CBD5E1] border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Brand Column */}
          <div className="lg:col-span-4 flex flex-col items-start text-left space-y-5">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault()
                onNavigate('/')
              }}
              className="inline-flex items-center"
            >
              <img
                src="/images/logo-footer.png"
                alt="SKYWAY GLOBAL"
                className="h-14 sm:h-16 w-auto object-contain object-left"
              />
            </a>

            <p className="max-w-sm text-sm text-slate-400 leading-relaxed">
              The enterprise Employer of Record, Global Payroll, and 24/7 AI
              workforce operating system for borderless teams in 120+
              countries.
            </p>

            <div className="space-y-3 pt-1">
              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href="https://www.linkedin.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="SKYWAY GLOBAL on LinkedIn"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-white/[0.06] border border-white/10 text-slate-300 hover:text-white hover:border-[#6366F1]/50 hover:bg-[#6366F1]/20 transition-colors"
                >
                  <Linkedin className="w-4 h-4" />
                </a>

                <a
                  href="https://x.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="SKYWAY GLOBAL on X"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-white/[0.06] border border-white/10 text-slate-300 hover:text-white hover:border-[#6366F1]/50 hover:bg-[#6366F1]/20 transition-colors"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="w-3.5 h-3.5"
                    aria-hidden="true"
                  >
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                </a>

                <a
                  href="https://www.instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="SKYWAY GLOBAL on Instagram"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-white/[0.06] border border-white/10 text-slate-300 hover:text-white hover:border-[#6366F1]/50 hover:bg-[#6366F1]/20 transition-colors"
                >
                  <Instagram className="w-4 h-4" />
                </a>

                <a
                  href="https://www.youtube.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="SKYWAY GLOBAL on YouTube"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-white/[0.06] border border-white/10 text-slate-300 hover:text-white hover:border-[#6366F1]/50 hover:bg-[#6366F1]/20 transition-colors"
                >
                  <Youtube className="w-4 h-4" />
                </a>

                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="SKYWAY GLOBAL on GitHub"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-white/[0.06] border border-white/10 text-slate-300 hover:text-white hover:border-[#6366F1]/50 hover:bg-[#6366F1]/20 transition-colors"
                >
                  <Github className="w-4 h-4" />
                </a>
              </div>

              <div className="font-instrument text-[11px] text-slate-400">
                SOC2 Type II · ISO 27001 · GDPR
              </div>
            </div>
          </div>

          {/* 4 Link Columns */}
          <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-8 lg:pt-1">
            <div className="text-left">
              <h4 className="font-display text-xs font-bold uppercase tracking-wider text-white mb-4">
                Platform
              </h4>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('/platform/eor')}
                    className="text-left hover:text-white transition-colors"
                  >
                    Employer of Record
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('/platform/global-payroll')}
                    className="text-left hover:text-white transition-colors"
                  >
                    Global Payroll
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('/platform/contractor-management')}
                    className="text-left hover:text-white transition-colors"
                  >
                    Contractor Management
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('/platform/hris')}
                    className="text-left hover:text-white transition-colors"
                  >
                    Skyway Global HRIS
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('/platform/skyway-ai')}
                    className="text-left hover:text-white transition-colors"
                  >
                    Skyway AI
                  </button>
                </li>
              </ul>
            </div>

            <div className="text-left">
              <h4 className="font-display text-xs font-bold uppercase tracking-wider text-white mb-4">
                Solutions
              </h4>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <button
                    type="button"
                    onClick={() => onScrollToSection('cost-calculator')}
                    className="text-left hover:text-white transition-colors"
                  >
                    Employee Cost Calculator
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenModal('pricing')}
                    className="text-left hover:text-white transition-colors"
                  >
                    Transparent Pricing
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenModal('demo')}
                    className="text-left hover:text-white transition-colors"
                  >
                    Misclassification Shield
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenModal('demo')}
                    className="text-left hover:text-white transition-colors"
                  >
                    Visa &amp; Global Mobility
                  </button>
                </li>
              </ul>
            </div>

            <div className="text-left">
              <h4 className="font-display text-xs font-bold uppercase tracking-wider text-white mb-4">
                Resources
              </h4>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenModal('resources-blog')}
                    className="text-left hover:text-white transition-colors"
                  >
                    Global Hiring Guides
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenModal('resources-blog')}
                    className="text-left hover:text-white transition-colors"
                  >
                    Compliance Briefings
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('/')}
                    className="text-left hover:text-white transition-colors"
                  >
                    Country Coverage Map
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenModal('login')}
                    className="text-left hover:text-white transition-colors"
                  >
                    Workspace Login
                  </button>
                </li>
              </ul>
            </div>

            <div className="text-left">
              <h4 className="font-display text-xs font-bold uppercase tracking-wider text-white mb-4">
                Company
              </h4>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenModal('resources-careers')}
                    className="text-left hover:text-white transition-colors"
                  >
                    Careers
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenModal('sales')}
                    className="text-left hover:text-white transition-colors"
                  >
                    Contact Sales
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenModal('demo')}
                    className="text-left hover:text-white transition-colors"
                  >
                    Book a Demo
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenModal('sales')}
                    className="text-left hover:text-white transition-colors"
                  >
                    Trust &amp; Security
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
          <p>© 2026 SKYWAY GLOBAL. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-6">
            <button
              type="button"
              onClick={() => onOpenModal('sales')}
              className="text-left hover:text-white transition-colors"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onOpenModal('sales')}
              className="text-left hover:text-white transition-colors"
            >
              Master Services Agreement
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
