import React from 'react'
import { ExternalLink, LogIn, UserPlus } from 'lucide-react'
import { AuthSocialPanel } from './AuthSocialPanel'
import { LegalHubModal } from './LegalHubModal'

interface AuthShellProps {
  mode: 'login' | 'signup'
  onNavigate: (route: string) => void
  legalHubOpen: boolean
  onOpenLegalHub: () => void
  onCloseLegalHub: () => void
  children: React.ReactNode
}

export const GoogleGIcon: React.FC = () => (
  <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" aria-hidden="true">
    <path
      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      fill="#4285F4"
    />
    <path
      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      fill="#34A853"
    />
    <path
      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
      fill="#FBBC05"
    />
    <path
      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
      fill="#EA4335"
    />
  </svg>
)

interface FloatingInputProps {
  id: string
  label: string
  type: string
  value: string
  onChange: (val: string) => void
  placeholder?: string
  autoComplete?: string
  error?: string
  rightSlot?: React.ReactNode
  inputMode?: React.HTMLAttributes<HTMLInputElement>['inputMode']
  maxLength?: number
}

export const FloatingInput: React.FC<FloatingInputProps> = ({
  id,
  label,
  type,
  value,
  onChange,
  placeholder,
  autoComplete,
  error,
  rightSlot,
  inputMode,
  maxLength,
}) => {
  return (
    <div>
      <div className="relative">
        <label
          htmlFor={id}
          className="absolute -top-2.5 left-3.5 z-10 rounded bg-white px-1.5 font-sans text-[11px] font-semibold text-[#0F1056]"
        >
          {label}
        </label>
        <input
          id={id}
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          autoComplete={autoComplete}
          inputMode={inputMode}
          maxLength={maxLength}
          className={`w-full rounded-xl bg-[#F8FAFC] border px-4 py-3.5 text-sm text-[#0F1056] placeholder:text-slate-400 transition-colors focus:bg-white focus:outline-none focus:ring-2 ${
            rightSlot ? 'pr-11' : ''
          } ${
            error
              ? 'border-rose-500 focus:border-rose-500 focus:ring-rose-500/20'
              : 'border-[#0F1056]/15 focus:border-[#6366F1] focus:ring-[#6366F1]/20'
          }`}
        />
        {rightSlot && (
          <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center">
            {rightSlot}
          </div>
        )}
      </div>
      {error && <p className="mt-1.5 text-xs text-rose-600">{error}</p>}
    </div>
  )
}

interface TermsAgreementRowProps {
  id: string
  checked: boolean
  onChange: (checked: boolean) => void
  onOpenLegalHub: () => void
  error?: string
}

export const TermsAgreementRow: React.FC<TermsAgreementRowProps> = ({
  id,
  checked,
  onChange,
  onOpenLegalHub,
  error,
}) => (
  <div>
    <div className="flex items-start gap-2.5">
      <input
        id={id}
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="mt-0.5 h-4 w-4 rounded border-[#0F1056]/25 bg-white accent-[#6366F1] cursor-pointer focus:ring-2 focus:ring-[#6366F1]/30"
      />
      <label
        htmlFor={id}
        className="text-xs text-[#475569] leading-relaxed cursor-pointer select-none"
      >
        I have read, understood, and agree to the terms in the{' '}
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault()
            onOpenLegalHub()
          }}
          className="inline-flex items-center gap-0.5 font-semibold text-[#6366F1] hover:text-[#4F46E5] underline-offset-2 hover:underline transition-colors"
        >
          <span>Skyway Global Legal Hub</span>
          <ExternalLink className="w-3 h-3 shrink-0" />
        </button>
      </label>
    </div>
    {error && <p className="mt-1.5 text-xs text-rose-600">{error}</p>}
  </div>
)

export const AuthShell: React.FC<AuthShellProps> = ({
  mode,
  onNavigate,
  legalHubOpen,
  onOpenLegalHub,
  onCloseLegalHub,
  children,
}) => {
  const isLogin = mode === 'login'

  return (
    <div className="min-h-screen flex flex-col justify-between bg-[#F8FAFC] text-[#0F1056] relative overflow-hidden">
      {/* Subtle Light Mesh Background Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[640px] w-[960px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(99,102,241,0.12)_0%,rgba(15,16,86,0.04)_48%,transparent_72%)] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-[#6366F1]/[0.08] blur-[100px]"
      />

      {/* Minimal Top Header Bar */}
      <header className="relative z-20 w-full px-5 py-5 sm:px-8 sm:py-6">
        <div className="mx-auto max-w-6xl flex items-center justify-between gap-4">
          {/* Top-Left Logo */}
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault()
              onNavigate('/')
            }}
            className="inline-flex items-center shrink-0 group"
          >
            <img
              src="/images/logo-navbar.png"
              alt="SKYWAY GLOBAL"
              className="h-10 sm:h-12 w-auto object-contain transition-opacity duration-200 group-hover:opacity-90"
            />
          </a>

          {/* Top-Right Controls */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            <div className="flex items-center gap-2">
              <span className="hidden sm:inline text-xs sm:text-sm text-[#475569]">
                {isLogin
                  ? "Don't have an account?"
                  : 'Already have an account?'}
              </span>
              <button
                type="button"
                onClick={() => onNavigate(isLogin ? '/signup' : '/login')}
                aria-label={isLogin ? 'Go to sign up' : 'Go to log in'}
                title={isLogin ? 'Create account' : 'Log in'}
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#0F1056]/15 bg-white text-[#0F1056] hover:border-[#6366F1]/50 hover:bg-[#6366F1]/[0.06] hover:text-[#6366F1] transition-colors shadow-sm"
              >
                {isLogin ? (
                  <UserPlus className="w-4 h-4" />
                ) : (
                  <LogIn className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Centered Split Card */}
      <main className="relative z-10 flex-1 flex items-center justify-center px-4 py-4 sm:px-6 sm:py-8">
        <div className="max-w-5xl w-full rounded-3xl bg-white border-2 border-[#0F1056]/[0.14] shadow-[0_24px_70px_-15px_rgba(15,16,86,0.14)] p-3 md:p-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 items-stretch">
            {/* Left Column — Light Auth Form (~55% width) */}
            <div className="lg:col-span-7 p-6 sm:p-8 md:p-10 flex flex-col justify-center">
              {children}
            </div>

            {/* Right Column — Deep Blue Gradient Social Proof Card (~45% width) */}
            <div className="lg:col-span-5 flex">
              <div className="w-full">
                <AuthSocialPanel />
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Subtle Bottom Footer Strip */}
      <footer className="relative z-10 px-6 py-4 text-center text-[11px] text-[#64748B]">
        <span>© 2026 SKYWAY GLOBAL · </span>
        <button
          type="button"
          onClick={onOpenLegalHub}
          className="text-[#475569] hover:text-[#6366F1] font-medium transition-colors"
        >
          Skyway Global Legal Hub
        </button>
      </footer>

      <LegalHubModal open={legalHubOpen} onClose={onCloseLegalHub} />
    </div>
  )
}
