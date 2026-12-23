import React, { useCallback, useEffect, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { Navbar, ModalType } from './components/Navbar'
import { HeroSection } from './components/HeroSection'
import { SocialProofMarquee } from './components/SocialProofMarquee'
import { BentoPlatform } from './components/BentoPlatform'
import { Safeguards } from './components/Safeguards'
import { HowItWorks } from './components/HowItWorks'
import { CostCalculatorPreview } from './components/CostCalculatorPreview'
import { FinalCTA } from './components/FinalCTA'
import { Footer } from './components/Footer'
import { InteractiveModals } from './components/InteractiveModals'
import { PlatformPageView } from './components/PlatformPageView'
import { ResourcesPageView } from './components/ResourcesPageView'
import { BookDemoPage } from './components/BookDemoPage'
import { DemoSuccessPage } from './components/DemoSuccessPage'
import { LoginPage } from './components/LoginPage'
import { SignupPage } from './components/SignupPage'
import { DemoBookingPayload, loadDemoBooking } from './data/bookingStorage'
import { COUNTRY_HUBS } from './data/countries'
import {
  getPlatformPageByPath,
  SecondaryActionType,
} from './data/platformPages'

export const App: React.FC = () => {
  const [currentPath, setCurrentPath] = useState<string>(
    () => window.location.pathname || '/'
  )
  const [currentSearch, setCurrentSearch] = useState<string>(
    () => window.location.search || ''
  )
  const [activeModal, setActiveModal] = useState<ModalType>(null)
  const [selectedCountryId, setSelectedCountryId] = useState<string>('germany')
  const [annualSalaryUSD, setAnnualSalaryUSD] = useState<number>(98000)
  const [latestBooking, setLatestBooking] = useState<DemoBookingPayload | null>(
    () => loadDemoBooking()
  )

  useEffect(() => {
    const onPopState = () => {
      setCurrentPath(window.location.pathname || '/')
      setCurrentSearch(window.location.search || '')
      const fromState = loadDemoBooking()
      if (fromState) setLatestBooking(fromState)
    }
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  const navigate = useCallback((route: string, state?: unknown) => {
    const [rawPath, rawQuery] = route.split('?')
    const normalized = rawPath.replace(/\/+$/, '') || '/'
    const nextSearch = rawQuery ? `?${rawQuery}` : ''
    const fullUrl = `${normalized}${nextSearch}`
    if (
      state &&
      typeof state === 'object' &&
      'bookingId' in (state as Record<string, unknown>)
    ) {
      setLatestBooking(state as DemoBookingPayload)
    }
    if (`${window.location.pathname}${window.location.search}` !== fullUrl) {
      window.history.pushState(state ?? null, '', fullUrl)
    }
    setCurrentPath(normalized)
    setCurrentSearch(nextSearch)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  const scrollToSection = useCallback(
    (sectionId: string) => {
      const performScroll = () => {
        const el =
          sectionId === 'cost-calculator'
            ? document.getElementById('cost-calculator-card') ||
              document.getElementById(sectionId)
            : document.getElementById(sectionId)

        if (!el) return false

        if (sectionId === 'cost-calculator') {
          const rect = el.getBoundingClientRect()
          const targetY =
            rect.top +
            window.scrollY +
            rect.height / 2 -
            window.innerHeight / 2
          const maxScrollY = Math.max(
            0,
            document.documentElement.scrollHeight - window.innerHeight
          )
          window.scrollTo({
            top: Math.max(0, Math.min(targetY, maxScrollY)),
            behavior: 'smooth',
          })
        } else {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }
        return true
      }

      if (currentPath !== '/') {
        window.history.pushState({}, '', '/')
        setCurrentPath('/')
        let attempts = 0
        const waitForTarget = () => {
          if (performScroll() || attempts >= 18) return
          attempts += 1
          window.setTimeout(waitForTarget, 40)
        }
        window.setTimeout(waitForTarget, 60)
        return
      }

      performScroll()
    },
    [currentPath]
  )

  const handleSelectForCalculator = (countryId: string) => {
    const match = COUNTRY_HUBS.find((c) => c.id === countryId)
    setSelectedCountryId(countryId)
    if (match) {
      setAnnualSalaryUSD(match.defaultSalaryUSD)
    }
    scrollToSection('cost-calculator')
  }

  const handleOpenModal = useCallback(
    (modal: ModalType) => {
      if (modal === 'demo') {
        setActiveModal(null)
        navigate('/book-a-demo')
        return
      }
      if (modal === 'login') {
        setActiveModal(null)
        navigate('/login')
        return
      }
      setActiveModal(modal)
    },
    [navigate]
  )

  const handleSecondaryPlatformAction = (action: SecondaryActionType) => {
    switch (action) {
      case 'quiz':
        setActiveModal('quiz')
        break
      case 'calculator':
        scrollToSection('cost-calculator')
        break
      case 'ai-copilot':
        setActiveModal('ai-copilot')
        break
      case 'demo':
      default:
        navigate('/book-a-demo')
        break
    }
  }

  const activePlatformPage = getPlatformPageByPath(currentPath)
  const normalizedPath = currentPath.replace(/\/+$/, '') || '/'
  const isBookDemo = normalizedPath === '/book-a-demo'
  const isBookDemoSuccess = normalizedPath === '/book-a-demo/success'
  const isLogin = normalizedPath === '/login'
  const isForgotPassword = normalizedPath === '/forgot-password'
  const isSignup = normalizedPath === '/signup'
  const searchParams = new URLSearchParams(currentSearch)
  const loginRole =
    searchParams.get('role') === 'talent' ? 'talent' : 'company'
  const authEmail = searchParams.get('email') || ''
  const fromSignup = searchParams.get('from') === 'signup'
  const activeResourceSection: 'blog' | 'careers' | null =
    normalizedPath === '/resources/blog'
      ? 'blog'
      : normalizedPath === '/resources/careers'
        ? 'careers'
        : null

  if (isLogin || isForgotPassword) {
    return (
      <LoginPage
        initialRole={loginRole}
        initialEmail={authEmail}
        startAtPassword={fromSignup}
        initialView={isForgotPassword ? 'forgot-password' : 'login'}
        onNavigate={navigate}
      />
    )
  }

  if (isSignup) {
    return (
      <SignupPage
        initialEmail={authEmail}
        initialRole={loginRole}
        onNavigate={navigate}
      />
    )
  }

  if (isBookDemoSuccess) {
    return <DemoSuccessPage booking={latestBooking} onNavigate={navigate} />
  }

  if (isBookDemo) {
    return (
      <>
        <BookDemoPage onNavigate={navigate} />
        <InteractiveModals
          activeModal={activeModal}
          onClose={() => setActiveModal(null)}
          onSwitchModal={handleOpenModal}
          onNavigate={navigate}
          selectedCountryId={selectedCountryId}
          annualSalaryUSD={annualSalaryUSD}
        />
      </>
    )
  }

  return (
    <div className="min-h-screen flex flex-col overflow-x-clip bg-[#F8FAFC] text-[#0F1056]">
      <Navbar
        currentPath={currentPath}
        onNavigate={navigate}
        onOpenModal={handleOpenModal}
        onScrollToSection={scrollToSection}
      />

      <main className="flex-1">
        <AnimatePresence mode="wait">
          {activePlatformPage ? (
            <PlatformPageView
              key={activePlatformPage.id}
              page={activePlatformPage}
              onNavigate={navigate}
              onStartHiring={() => navigate('/book-a-demo')}
              onSecondaryAction={handleSecondaryPlatformAction}
            />
          ) : activeResourceSection ? (
            <ResourcesPageView
              key={`resources-${activeResourceSection}`}
              section={activeResourceSection}
              onNavigate={navigate}
              onApplyRole={() => setActiveModal('sales')}
            />
          ) : (
            <div key="landing-home">
              <HeroSection
                onOpenModal={handleOpenModal}
                onSelectForCalculator={handleSelectForCalculator}
              />

              <SocialProofMarquee />

              <BentoPlatform
                highlightedModule={null}
                onNavigate={navigate}
              />

              <Safeguards />

              <HowItWorks onBookDemo={() => navigate('/book-a-demo')} />

              <CostCalculatorPreview
                selectedCountryId={selectedCountryId}
                onSelectCountryId={setSelectedCountryId}
                annualSalaryUSD={annualSalaryUSD}
                onChangeSalaryUSD={setAnnualSalaryUSD}
                onOpenFullBreakdown={() => setActiveModal('cost-breakdown')}
              />

              <FinalCTA onOpenModal={handleOpenModal} />
            </div>
          )}
        </AnimatePresence>
      </main>

      <Footer
        onNavigate={navigate}
        onOpenModal={handleOpenModal}
        onScrollToSection={scrollToSection}
      />

      <InteractiveModals
        activeModal={activeModal}
        onClose={() => setActiveModal(null)}
        onSwitchModal={handleOpenModal}
        onNavigate={navigate}
        selectedCountryId={selectedCountryId}
        annualSalaryUSD={annualSalaryUSD}
      />
    </div>
  )
}

export default App
