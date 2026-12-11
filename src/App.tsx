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
import { COUNTRY_HUBS } from './data/countries'
import {
  getPlatformPageByPath,
  SecondaryActionType,
} from './data/platformPages'

export const App: React.FC = () => {
  const [currentPath, setCurrentPath] = useState<string>(
    () => window.location.pathname || '/'
  )
  const [activeModal, setActiveModal] = useState<ModalType>(null)
  const [selectedCountryId, setSelectedCountryId] = useState<string>('germany')
  const [annualSalaryUSD, setAnnualSalaryUSD] = useState<number>(98000)

  useEffect(() => {
    const onPopState = () => {
      setCurrentPath(window.location.pathname || '/')
    }
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  const navigate = useCallback((route: string) => {
    const normalized = route.replace(/\/+$/, '') || '/'
    if (window.location.pathname !== normalized) {
      window.history.pushState({}, '', normalized)
    }
    setCurrentPath(normalized)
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
        setActiveModal('demo')
        break
    }
  }

  const activePlatformPage = getPlatformPageByPath(currentPath)
  const normalizedPath = currentPath.replace(/\/+$/, '') || '/'
  const activeResourceSection: 'blog' | 'careers' | null =
    normalizedPath === '/resources/blog'
      ? 'blog'
      : normalizedPath === '/resources/careers'
        ? 'careers'
        : null

  return (
    <div className="min-h-screen flex flex-col overflow-x-clip bg-[#F8FAFC] text-[#0F1056]">
      <Navbar
        currentPath={currentPath}
        onNavigate={navigate}
        onOpenModal={setActiveModal}
        onScrollToSection={scrollToSection}
      />

      <main className="flex-1">
        <AnimatePresence mode="wait">
          {activePlatformPage ? (
            <PlatformPageView
              key={activePlatformPage.id}
              page={activePlatformPage}
              onNavigate={navigate}
              onStartHiring={() => setActiveModal('demo')}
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
                onOpenModal={setActiveModal}
                onSelectForCalculator={handleSelectForCalculator}
              />

              <SocialProofMarquee />

              <BentoPlatform
                highlightedModule={null}
                onNavigate={navigate}
              />

              <Safeguards />

              <HowItWorks onBookDemo={() => setActiveModal('demo')} />

              <CostCalculatorPreview
                selectedCountryId={selectedCountryId}
                onSelectCountryId={setSelectedCountryId}
                annualSalaryUSD={annualSalaryUSD}
                onChangeSalaryUSD={setAnnualSalaryUSD}
                onOpenFullBreakdown={() => setActiveModal('cost-breakdown')}
              />

              <FinalCTA onOpenModal={setActiveModal} />
            </div>
          )}
        </AnimatePresence>
      </main>

      <Footer
        onNavigate={navigate}
        onOpenModal={setActiveModal}
        onScrollToSection={scrollToSection}
      />

      <InteractiveModals
        activeModal={activeModal}
        onClose={() => setActiveModal(null)}
        onSwitchModal={setActiveModal}
        onNavigate={navigate}
        selectedCountryId={selectedCountryId}
        annualSalaryUSD={annualSalaryUSD}
      />
    </div>
  )
}

export default App
