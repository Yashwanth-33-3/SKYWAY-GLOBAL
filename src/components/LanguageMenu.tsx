import React, { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, Globe } from 'lucide-react'

const LANGUAGES = [
  { code: 'en', label: 'English (Global)' },
  { code: 'es', label: 'Español' },
  { code: 'fr', label: 'Français' },
  { code: 'de', label: 'Deutsch' },
  { code: 'hi', label: 'हिन्दी' },
] as const

export const LanguageMenu: React.FC = () => {
  const [open, setOpen] = useState(false)
  const [selected, setSelected] = useState<string>('en')
  const menuRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('mousedown', onDocClick)
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('mousedown', onDocClick)
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [])

  return (
    <div ref={menuRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label="Select language"
        aria-expanded={open}
        className={`flex h-9 w-9 items-center justify-center rounded-full border transition-colors ${
          open
            ? 'border-[#6366F1] bg-[#6366F1]/10 text-[#6366F1]'
            : 'border-[#0F1056]/15 bg-white text-[#0F1056]/80 hover:border-[#6366F1]/50 hover:text-[#0F1056]'
        }`}
      >
        <Globe className="w-4 h-4" />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.97 }}
            transition={{ duration: 0.14 }}
            className="absolute right-0 top-full mt-2 z-50 w-48 rounded-xl border border-[#0F1056]/15 bg-white p-1.5 shadow-[0_20px_50px_-12px_rgba(15,16,86,0.2)]"
          >
            {LANGUAGES.map((lang) => {
              const active = lang.code === selected
              return (
                <button
                  key={lang.code}
                  type="button"
                  onClick={() => {
                    setSelected(lang.code)
                    setOpen(false)
                  }}
                  className={`w-full flex items-center justify-between gap-2 rounded-lg px-3 py-2 text-left text-xs transition-colors ${
                    active
                      ? 'bg-[#6366F1]/10 text-[#0F1056] font-semibold'
                      : 'text-[#475569] hover:bg-[#F8FAFC] hover:text-[#0F1056]'
                  }`}
                >
                  <span>{lang.label}</span>
                  {active && <Check className="w-3.5 h-3.5 text-[#10B981]" />}
                </button>
              )
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
