import React, { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Bot,
  Briefcase,
  Building2,
  ChevronDown,
  FileText,
  Menu,
  ShieldCheck,
  Users,
  Wallet,
  X,
} from 'lucide-react'

export type ModalType =
  | null
  | 'demo'
  | 'sales'
  | 'login'
  | 'pricing'
  | 'resources-blog'
  | 'resources-careers'
  | 'cost-breakdown'
  | 'quiz'
  | 'ai-copilot'

interface NavbarProps {
  currentPath: string
  onNavigate: (route: string) => void
  onOpenModal: (modal: ModalType) => void
  onScrollToSection: (sectionId: string) => void
}

const PLATFORM_ITEMS = [
  {
    id: 'eor',
    route: '/platform/eor',
    title: 'Employer of Record',
    desc: 'Hire legally in 120+ countries without local entities',
    icon: Building2,
  },
  {
    id: 'global-payroll',
    route: '/platform/global-payroll',
    title: 'Global Payroll',
    desc: 'One-click local currency payroll across entities',
    icon: Wallet,
  },
  {
    id: 'contractor-management',
    route: '/platform/contractor-management',
    aliases: ['/platform/aor'],
    title: 'Contractor Management',
    desc: 'Automated invoicing & misclassification shield',
    icon: ShieldCheck,
  },
  {
    id: 'hris',
    route: '/platform/hris',
    title: 'Skyway Global HRIS',
    desc: 'Unified onboarding, PTO, expenses & benefits',
    icon: Users,
  },
  {
    id: 'skyway-ai',
    route: '/platform/skyway-ai',
    title: 'Skyway AI',
    desc: '24/7 autonomous HR & compliance intelligence',
    icon: Bot,
  },
]

export const Navbar: React.FC<NavbarProps> = ({
  currentPath,
  onNavigate,
  onOpenModal,
  onScrollToSection,
}) => {
  const [scrolled, setScrolled] = useState(false)
  const [openMenu, setOpenMenu] = useState<'platform' | 'resources' | null>(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const taskbarRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        taskbarRef.current &&
        !taskbarRef.current.contains(e.target as Node)
      ) {
        setOpenMenu(null)
      }
    }
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenMenu(null)
    }
    document.addEventListener('mousedown', handleClickOutside)
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [])

  const handleNavSection = (id: string) => {
    setOpenMenu(null)
    setMobileOpen(false)
    onScrollToSection(id)
  }

  const isRouteActive = (item: (typeof PLATFORM_ITEMS)[number]) => {
    const normalized = currentPath.replace(/\/+$/, '') || '/'
    return (
      normalized === item.route ||
      (item.aliases ? item.aliases.includes(normalized) : false)
    )
  }

  const isPlatformSection = currentPath.startsWith('/platform/')

  return (
    <>
      <AnimatePresence>
        {openMenu && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setOpenMenu(null)}
            aria-hidden="true"
            className="hidden lg:block fixed inset-0 z-40 bg-[#07082E]/20 backdrop-blur-md"
          />
        )}
      </AnimatePresence>

      <header className="sticky top-0 z-50 px-3 sm:px-5 pt-3 pb-2 pointer-events-none">
      <div
        ref={taskbarRef}
        className={`relative pointer-events-auto mx-auto max-w-[1520px] transition-all duration-300 ${
          mobileOpen ? 'rounded-3xl' : 'rounded-full'
        } ${
          scrolled
            ? 'bg-white/85 backdrop-blur-xl shadow-[0_12px_40px_-12px_rgba(15,16,86,0.14)] border border-[#0F1056]/10'
            : 'bg-white/70 backdrop-blur-lg border border-[#0F1056]/[0.07]'
        }`}
      >
        <div className="flex lg:grid lg:grid-cols-[1fr_auto_1fr] h-[74px] items-center justify-between px-6 sm:px-9">
          {/* Left: SKYWAY GLOBAL Logo */}
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault()
              setOpenMenu(null)
              setMobileOpen(false)
              onNavigate('/')
            }}
            className="flex items-center group justify-self-start shrink-0"
          >
            <img
              src="/images/logo-navbar.png"
              alt="SKYWAY GLOBAL"
              className="h-10 sm:h-12 w-auto object-contain transition-opacity duration-200 group-hover:opacity-90"
            />
          </a>

          {/* Center Navigation Links (Desktop - Mathematically Centered) */}
          <nav className="hidden lg:flex items-center justify-center gap-1.5 justify-self-center" aria-label="Main navigation">
            {/* Platform Dropdown Trigger (Click Only) */}
            <button
              type="button"
              onClick={() =>
                setOpenMenu(openMenu === 'platform' ? null : 'platform')
              }
              aria-expanded={openMenu === 'platform'}
              className={`inline-flex items-center gap-1 rounded-xl px-3.5 py-2 text-sm font-medium transition-colors ${
                isPlatformSection || openMenu === 'platform'
                  ? 'text-[#6366F1] bg-[#6366F1]/[0.08]'
                  : 'text-[#0F1056]/85 hover:text-[#0F1056] hover:bg-[#0F1056]/[0.04]'
              }`}
            >
              <span>Platform</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  openMenu === 'platform' ? 'rotate-180 text-[#6366F1]' : ''
                }`}
              />
            </button>

            <button
              type="button"
              onClick={() => handleNavSection('cost-calculator')}
              className="rounded-xl px-3.5 py-2 text-sm font-medium text-[#0F1056]/85 hover:text-[#0F1056] hover:bg-[#0F1056]/[0.04] transition-colors"
            >
              Cost Calculator
            </button>

            <button
              type="button"
              onClick={() => {
                setOpenMenu(null)
                onOpenModal('pricing')
              }}
              className="rounded-xl px-3.5 py-2 text-sm font-medium text-[#0F1056]/85 hover:text-[#0F1056] hover:bg-[#0F1056]/[0.04] transition-colors"
            >
              Pricing
            </button>

            {/* Resources Dropdown Trigger (Click Only) */}
            <button
              type="button"
              onClick={() =>
                setOpenMenu(openMenu === 'resources' ? null : 'resources')
              }
              aria-expanded={openMenu === 'resources'}
              className="inline-flex items-center gap-1 rounded-xl px-3.5 py-2 text-sm font-medium text-[#0F1056]/85 hover:text-[#0F1056] hover:bg-[#0F1056]/[0.04] transition-colors"
            >
              <span>Resources</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  openMenu === 'resources' ? 'rotate-180 text-[#6366F1]' : ''
                }`}
              />
            </button>
          </nav>

          {/* Right CTAs */}
          <div className="hidden lg:flex items-center gap-2.5 justify-self-end">
            <button
              type="button"
              onClick={() => {
                setOpenMenu(null)
                onOpenModal('login')
              }}
              className="rounded-full px-4 py-2 text-sm font-medium text-[#0F1056] hover:bg-[#0F1056]/[0.05] transition-colors"
            >
              Log in
            </button>
            <button
              type="button"
              onClick={() => {
                setOpenMenu(null)
                onOpenModal('demo')
              }}
              className="rounded-full bg-[#6366F1] hover:bg-[#5254e6] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_6px_24px_-4px_rgba(99,102,241,0.55)] hover:shadow-[0_10px_28px_-2px_rgba(99,102,241,0.7)] transition-all duration-200 active:scale-[0.98]"
            >
              Book a Demo
            </button>
          </div>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center rounded-xl p-2 text-[#0F1056] hover:bg-[#0F1056]/[0.06]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Horizontally Centered Desktop Dropdown Cards (Flexbox centered, immune to Framer Motion transform) */}
        <AnimatePresence>
          {openMenu === 'platform' && (
            <div className="hidden lg:flex justify-center absolute inset-x-0 top-full pt-3 z-50 pointer-events-none">
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 6, scale: 0.98 }}
                transition={{ duration: 0.16 }}
                className="pointer-events-auto w-[680px]"
              >
                <div className="rounded-xl bg-white/95 backdrop-blur-xl border border-[#0F1056]/12 p-4 shadow-[0_28px_70px_-15px_rgba(15,16,86,0.22)]">
                  <div className="grid grid-cols-2 gap-2.5">
                    {PLATFORM_ITEMS.map((item) => {
                      const Icon = item.icon
                      const isAi = item.id === 'skyway-ai'
                      const active = isRouteActive(item)
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => {
                            setOpenMenu(null)
                            onNavigate(item.route)
                          }}
                          className={`flex items-start gap-3.5 rounded-xl p-3.5 text-left transition-all group border-2 ${
                            isAi
                              ? active
                                ? 'col-span-2 bg-gradient-to-r from-[#0F1056] via-[#2B2F8F] to-[#6366F1] border-white text-white ring-2 ring-[#6366F1]/50'
                                : 'col-span-2 bg-gradient-to-r from-[#0F1056] via-[#2B2F8F] to-[#6366F1] border-[#6366F1]/55 text-white hover:opacity-95'
                              : active
                                ? 'bg-[#6366F1]/[0.08] border-[#6366F1]'
                                : 'bg-[#F8FAFC]/60 hover:bg-[#F8FAFC] border-[#0F1056]/[0.14] hover:border-[#6366F1]/55'
                          }`}
                        >
                          <div
                            className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg transition-colors ${
                              isAi
                                ? 'bg-white/15 text-white'
                                : active
                                  ? 'bg-[#6366F1] text-white'
                                  : 'bg-[#6366F1]/10 text-[#6366F1] group-hover:bg-[#6366F1] group-hover:text-white'
                            }`}
                          >
                            <Icon className="w-5 h-5" strokeWidth={1.75} />
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center justify-between gap-2">
                              <span
                                className={`text-sm font-semibold ${
                                  isAi
                                    ? 'text-white'
                                    : active
                                      ? 'text-[#6366F1]'
                                      : 'text-[#0F1056]'
                                }`}
                              >
                                {item.title}
                              </span>
                              {active && (
                                <span
                                  className={`font-instrument text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                                    isAi
                                      ? 'bg-white/20 text-white'
                                      : 'bg-[#6366F1]/15 text-[#6366F1]'
                                  }`}
                                >
                                  Active
                                </span>
                              )}
                            </div>
                            <div
                              className={`mt-0.5 text-xs leading-snug ${
                                isAi ? 'text-indigo-100' : 'text-[#475569]'
                              }`}
                            >
                              {item.desc}
                            </div>
                          </div>
                        </button>
                      )
                    })}
                  </div>
                </div>
              </motion.div>
            </div>
          )}

          {openMenu === 'resources' && (
            <div className="hidden lg:flex justify-center absolute inset-x-0 top-full pt-3 z-50 pointer-events-none">
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 6, scale: 0.98 }}
                transition={{ duration: 0.16 }}
                className="pointer-events-auto w-[560px]"
              >
                <div className="rounded-xl bg-white/95 backdrop-blur-xl border border-[#0F1056]/12 p-4 shadow-[0_28px_70px_-15px_rgba(15,16,86,0.22)]">
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        setOpenMenu(null)
                        onOpenModal('resources-blog')
                      }}
                      className="w-full flex items-start gap-3.5 rounded-xl p-4 text-left bg-[#F8FAFC]/60 hover:bg-[#F8FAFC] border-2 border-[#0F1056]/[0.14] hover:border-[#6366F1]/55 transition-all group"
                    >
                      <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#6366F1]/10 text-[#6366F1] group-hover:bg-[#6366F1] group-hover:text-white transition-colors">
                        <FileText className="w-5 h-5" strokeWidth={1.75} />
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-[#0F1056]">
                          Blog &amp; Playbooks
                        </div>
                        <div className="mt-1 text-xs text-[#475569] leading-relaxed">
                          Global hiring guides, tax breakdowns, and compliance
                          briefs.
                        </div>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setOpenMenu(null)
                        onOpenModal('resources-careers')
                      }}
                      className="w-full flex items-start gap-3.5 rounded-xl p-4 text-left bg-[#F8FAFC]/60 hover:bg-[#F8FAFC] border-2 border-[#0F1056]/[0.14] hover:border-[#6366F1]/55 transition-all group"
                    >
                      <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#6366F1]/10 text-[#6366F1] group-hover:bg-[#6366F1] group-hover:text-white transition-colors">
                        <Briefcase className="w-5 h-5" strokeWidth={1.75} />
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-[#0F1056]">
                          Careers
                        </div>
                        <div className="mt-1 text-xs text-[#475569] leading-relaxed">
                          Join our remote-first engineering, AI, and legal
                          teams.
                        </div>
                      </div>
                    </button>
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="lg:hidden overflow-hidden border-t border-[#0F1056]/[0.08]"
            >
              <div className="p-4 space-y-3">
                <div className="space-y-1">
                  <div className="px-2 text-[11px] font-instrument uppercase tracking-wider text-[#475569]">
                    Platform
                  </div>
                  {PLATFORM_ITEMS.map((item) => {
                    const active = isRouteActive(item)
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          setMobileOpen(false)
                          onNavigate(item.route)
                        }}
                        className={`w-full flex items-center justify-between gap-2.5 rounded-xl px-2.5 py-2 text-left text-sm font-medium ${
                          active
                            ? 'bg-[#6366F1]/10 text-[#6366F1]'
                            : 'text-[#0F1056] hover:bg-[#F8FAFC]'
                        }`}
                      >
                        <span className="flex items-center gap-2.5">
                          <item.icon className="w-4 h-4 text-[#6366F1]" />
                          <span>{item.title}</span>
                        </span>
                        {active && (
                          <span className="h-1.5 w-1.5 rounded-full bg-[#6366F1]" />
                        )}
                      </button>
                    )
                  })}
                </div>

                <div className="grid grid-cols-2 gap-2 pt-2 border-t border-[#0F1056]/[0.08]">
                  <button
                    type="button"
                    onClick={() => handleNavSection('cost-calculator')}
                    className="rounded-xl px-3 py-2 text-left text-sm font-medium text-[#0F1056] hover:bg-[#F8FAFC]"
                  >
                    Cost Calculator
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false)
                      onOpenModal('pricing')
                    }}
                    className="rounded-xl px-3 py-2 text-left text-sm font-medium text-[#0F1056] hover:bg-[#F8FAFC]"
                  >
                    Pricing
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false)
                      onOpenModal('resources-blog')
                    }}
                    className="rounded-xl px-3 py-2 text-left text-sm font-medium text-[#0F1056] hover:bg-[#F8FAFC]"
                  >
                    Blog
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false)
                      onOpenModal('resources-careers')
                    }}
                    className="rounded-xl px-3 py-2 text-left text-sm font-medium text-[#0F1056] hover:bg-[#F8FAFC]"
                  >
                    Careers
                  </button>
                </div>

                <div className="flex flex-col sm:flex-row gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false)
                      onOpenModal('login')
                    }}
                    className="w-full rounded-full border border-[#0F1056]/15 px-4 py-2.5 text-sm font-semibold text-[#0F1056]"
                  >
                    Log in
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false)
                      onOpenModal('demo')
                    }}
                    className="w-full rounded-full bg-[#6366F1] px-4 py-2.5 text-sm font-semibold text-white shadow-[0_6px_20px_-4px_rgba(99,102,241,0.5)]"
                  >
                    Book a Demo
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
    </>
  )
}
