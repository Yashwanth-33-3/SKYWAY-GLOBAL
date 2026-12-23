import React, { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Building2,
  CheckCircle2,
  ChevronLeft,
  Eye,
  EyeOff,
  Loader2,
  Mail,
  UserCheck,
} from 'lucide-react'
import {
  AuthShell,
  FloatingInput,
  GoogleGIcon,
  TermsAgreementRow,
} from './AuthShell'
import { isEmailRegistered, registerAccount } from '../data/authStorage'
import { AuthRole } from './LoginPage'

interface SignupPageProps {
  initialEmail?: string
  initialRole?: AuthRole
  onNavigate: (route: string) => void
}

type SignupStep = 'email' | 'setup' | 'authenticated'

function isValidEmail(val: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val.trim())
}

const EmployeeInviteNotice: React.FC<{ boxed?: boolean }> = ({
  boxed = false,
}) => (
  <div
    className={`flex items-center gap-3.5 text-left ${
      boxed
        ? 'rounded-2xl border-2 border-[#0F1056]/[0.12] bg-[#F8FAFC] p-4'
        : 'pt-4 border-t border-[#0F1056]/10'
    }`}
  >
    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#0F1056]/15 bg-white text-[#64748B]">
      <Mail className="w-4 h-4" strokeWidth={1.75} />
    </div>
    <div className="min-w-0">
      <div className="text-sm font-semibold text-[#0F1056] leading-snug">
        Are you an employee? Check your{' '}
        <a
          href="https://mail.google.com"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#6366F1] hover:text-[#4F46E5] underline underline-offset-2 transition-colors"
        >
          inbox
        </a>
      </div>
      <p className="mt-0.5 text-xs text-[#64748B] leading-relaxed">
        Your employer will send you an email invitation to sign up
      </p>
    </div>
  </div>
)

export const SignupPage: React.FC<SignupPageProps> = ({
  initialEmail = '',
  initialRole = 'company',
  onNavigate,
}) => {
  const [step, setStep] = useState<SignupStep>('email')
  const [role, setRole] = useState<AuthRole>(initialRole)
  const [email, setEmail] = useState(initialEmail)
  const [emailTouched, setEmailTouched] = useState(false)
  const [emailError, setEmailError] = useState<string | undefined>()
  const [alreadyExists, setAlreadyExists] = useState(false)
  const [agreedTerms, setAgreedTerms] = useState(false)
  const [termsError, setTermsError] = useState<string | undefined>()

  const [fullName, setFullName] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [setupError, setSetupError] = useState<string | undefined>()

  const [googleLoading, setGoogleLoading] = useState(false)
  const [authMethod, setAuthMethod] = useState<'email' | 'google'>('email')
  const [legalHubOpen, setLegalHubOpen] = useState(false)

  const handleBack = () => {
    if (step === 'email') {
      if (window.history.length > 1) {
        window.history.back()
      } else {
        onNavigate('/')
      }
      return
    }
    setSetupError(undefined)
    setStep('email')
  }

  const handleEmailChange = (val: string) => {
    setEmail(val)
    setAlreadyExists(false)
    if (emailTouched) {
      setEmailError(
        isValidEmail(val) ? undefined : 'Enter a valid work email address.'
      )
    } else if (emailError) {
      setEmailError(undefined)
    }
  }

  const handleGoogleSignup = () => {
    if (googleLoading) return
    setGoogleLoading(true)
    window.setTimeout(() => {
      setGoogleLoading(false)
      setAuthMethod('google')
      setStep('authenticated')
    }, 700)
  }

  const handleStepOneSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setEmailTouched(true)
    let valid = true

    if (!isValidEmail(email)) {
      setEmailError('Enter a valid work email address.')
      valid = false
    } else {
      setEmailError(undefined)
    }

    if (!agreedTerms) {
      setTermsError('Please accept the Skyway Global Legal Hub terms to continue.')
      valid = false
    } else {
      setTermsError(undefined)
    }

    if (!valid) return

    if (isEmailRegistered(email)) {
      setAlreadyExists(true)
      setEmailError('An account with this work email is already registered.')
      return
    }

    setStep('setup')
  }

  const handleSetupSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!fullName.trim()) {
      setSetupError('Please enter your full name.')
      return
    }
    if (password.trim().length < 8) {
      setSetupError('Password must be at least 8 characters.')
      return
    }
    registerAccount({
      email,
      password,
      fullName,
      role,
    })
    setSetupError(undefined)
    setAuthMethod('email')
    setStep('authenticated')
  }

  const portalLabel =
    role === 'talent' ? 'Talent / Employee Portal' : 'Company Workspace'

  return (
    <AuthShell
      mode="signup"
      onNavigate={onNavigate}
      legalHubOpen={legalHubOpen}
      onOpenLegalHub={() => setLegalHubOpen(true)}
      onCloseLegalHub={() => setLegalHubOpen(false)}
    >
      {step !== 'authenticated' && (
        <div className="mb-7">
          <button
            type="button"
            onClick={handleBack}
            aria-label="Go back"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#0F1056]/15 bg-[#F8FAFC] text-[#0F1056] hover:border-[#0F1056]/30 hover:bg-slate-100 transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
        </div>
      )}

      <AnimatePresence mode="wait">
        {/* Step 1 — Create Your Account */}
        {step === 'email' && (
          <motion.form
            key="signup-step-email"
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -12 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            onSubmit={handleStepOneSubmit}
            noValidate
            className="space-y-5"
          >
            <div>
              <h1 className="font-display text-2xl sm:text-[1.85rem] font-extrabold leading-[1.28] tracking-tight text-[#0F1056]">
                Create your account
              </h1>
              <p className="mt-1.5 text-sm text-[#475569] leading-relaxed">
                Sign up using your work email, or the Google account you use at
                work
              </p>
            </div>

            {/* Google SSO Button */}
            <button
              type="button"
              disabled={googleLoading}
              onClick={handleGoogleSignup}
              className="w-full inline-flex items-center justify-center gap-2.5 rounded-xl border border-[#0F1056]/15 bg-[#F8FAFC] hover:bg-slate-100 hover:border-[#0F1056]/25 py-3 px-4 text-sm font-semibold text-[#0F1056] transition-all disabled:opacity-60"
            >
              {googleLoading ? (
                <Loader2 className="w-4 h-4 animate-spin text-[#6366F1]" />
              ) : (
                <GoogleGIcon />
              )}
              <span>
                {googleLoading
                  ? 'Connecting Google workspace...'
                  : 'Sign up using Google'}
              </span>
            </button>

            {/* Divider Row */}
            <div className="flex items-center gap-3">
              <div className="h-px flex-1 bg-[#0F1056]/10" />
              <span className="text-xs font-medium text-[#64748B]">or</span>
              <div className="h-px flex-1 bg-[#0F1056]/10" />
            </div>

            {/* Floating-Label Work Email Input */}
            <div>
              <FloatingInput
                id="signup-work-email"
                label="Enter work email *"
                type="email"
                value={email}
                onChange={handleEmailChange}
                placeholder="name@company.com"
                autoComplete="email"
                error={emailError}
              />
              {alreadyExists && (
                <button
                  type="button"
                  onClick={() =>
                    onNavigate(
                      `/login?email=${encodeURIComponent(email.trim())}&from=signup`
                    )
                  }
                  className="mt-1.5 text-xs font-semibold text-[#6366F1] hover:text-[#4F46E5] transition-colors"
                >
                  Log in with this email instead →
                </button>
              )}
            </div>

            {/* Terms Agreement Checkbox */}
            <TermsAgreementRow
              id="signup-terms"
              checked={agreedTerms}
              onChange={(checked) => {
                setAgreedTerms(checked)
                if (checked) setTermsError(undefined)
              }}
              onOpenLegalHub={() => setLegalHubOpen(true)}
              error={termsError}
            />

            {/* Primary Button */}
            <button
              type="submit"
              className="w-full rounded-xl bg-[#6366F1] hover:bg-[#5254e6] py-3.5 text-sm sm:text-base font-semibold text-white shadow-[0_12px_32px_-8px_rgba(99,102,241,0.55)] transition-all active:scale-[0.99]"
            >
              Continue
            </button>

            <EmployeeInviteNotice />
          </motion.form>
        )}

        {/* Step 2 — Minimal Account Setup */}
        {step === 'setup' && (
          <motion.form
            key="signup-step-setup"
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -12 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            onSubmit={handleSetupSubmit}
            noValidate
            className="space-y-5"
          >
            <div>
              <h1 className="font-display text-2xl sm:text-[1.85rem] font-extrabold leading-[1.28] tracking-tight text-[#0F1056]">
                Complete your profile
              </h1>
              <p className="mt-1 text-sm text-[#475569]">
                Setting up account for{' '}
                <span className="text-[#0F1056] font-semibold">{email}</span>
              </p>
            </div>

            {/* Account Type Selector */}
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => setRole('company')}
                className={`flex items-center justify-center gap-2 rounded-xl border py-2.5 px-3 text-xs font-semibold transition-all ${
                  role === 'company'
                    ? 'border-[#6366F1] bg-[#6366F1]/10 text-[#0F1056]'
                    : 'border-[#0F1056]/15 bg-[#F8FAFC] text-[#475569] hover:text-[#0F1056]'
                }`}
              >
                <Building2 className="w-3.5 h-3.5 text-[#6366F1]" />
                <span>Company</span>
              </button>
              <button
                type="button"
                onClick={() => setRole('talent')}
                className={`flex items-center justify-center gap-2 rounded-xl border py-2.5 px-3 text-xs font-semibold transition-all ${
                  role === 'talent'
                    ? 'border-[#6366F1] bg-[#6366F1]/10 text-[#0F1056]'
                    : 'border-[#0F1056]/15 bg-[#F8FAFC] text-[#475569] hover:text-[#0F1056]'
                }`}
              >
                <UserCheck className="w-3.5 h-3.5 text-[#6366F1]" />
                <span>Talent / Employee</span>
              </button>
            </div>

            {role === 'talent' ? (
              <div className="space-y-4 pt-1">
                <EmployeeInviteNotice boxed />
                <button
                  type="button"
                  onClick={() => onNavigate('/login?role=talent')}
                  className="w-full rounded-xl bg-[#6366F1] hover:bg-[#5254e6] py-3.5 text-sm sm:text-base font-semibold text-white shadow-[0_12px_32px_-8px_rgba(99,102,241,0.55)] transition-all active:scale-[0.99]"
                >
                  Go to Talent / Employee Login
                </button>
              </div>
            ) : (
              <>
                <FloatingInput
                  id="signup-full-name"
                  label="Full name *"
                  type="text"
                  value={fullName}
                  onChange={(val) => {
                    setFullName(val)
                    if (setupError) setSetupError(undefined)
                  }}
                  placeholder="Alex Morgan"
                  autoComplete="name"
                />

                <FloatingInput
                  id="signup-password"
                  label="Create password *"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(val) => {
                    setPassword(val)
                    if (setupError) setSetupError(undefined)
                  }}
                  placeholder="At least 8 characters"
                  autoComplete="new-password"
                  rightSlot={
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={
                        showPassword ? 'Hide password' : 'Show password'
                      }
                      className="p-1 text-[#64748B] hover:text-[#0F1056] transition-colors"
                    >
                      {showPassword ? (
                        <EyeOff className="w-4 h-4" />
                      ) : (
                        <Eye className="w-4 h-4" />
                      )}
                    </button>
                  }
                />

                {setupError && (
                  <p className="text-xs text-rose-600">{setupError}</p>
                )}

                <button
                  type="submit"
                  className="w-full rounded-xl bg-[#6366F1] hover:bg-[#5254e6] py-3.5 text-sm sm:text-base font-semibold text-white shadow-[0_12px_32px_-8px_rgba(99,102,241,0.55)] transition-all active:scale-[0.99]"
                >
                  Create Account
                </button>
              </>
            )}
          </motion.form>
        )}

        {/* Authenticated Post-Signup Screen */}
        {step === 'authenticated' && (
          <motion.div
            key="signup-authenticated"
            initial={{ opacity: 0, scale: 0.97, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.24, ease: 'easeOut' }}
            className="space-y-6 py-4"
          >
            <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 border border-emerald-200 px-3.5 py-1">
              <CheckCircle2 className="w-4 h-4 text-[#10B981]" />
              <span className="font-instrument text-[11px] font-semibold uppercase tracking-wider text-emerald-700">
                Account Created
              </span>
            </div>

            <div>
              <h1 className="font-display text-2xl sm:text-3xl font-extrabold leading-[1.28] text-[#0F1056]">
                {fullName ? `Welcome, ${fullName}!` : 'Your Account Is Ready'}
              </h1>
              <p className="mt-2 text-sm text-[#475569] leading-relaxed">
                Your {portalLabel} is provisioned via{' '}
                <span className="text-[#0F1056] font-semibold">
                  {authMethod === 'google'
                    ? 'Google Workspace SSO'
                    : email || 'your work account'}
                </span>
                .{' '}
                {authMethod === 'email' &&
                  'Use your registered email and password to sign in.'}
              </p>
            </div>

            {authMethod === 'email' ? (
              <div className="space-y-3">
                <button
                  type="button"
                  onClick={() =>
                    onNavigate(
                      `/login?email=${encodeURIComponent(email.trim())}&role=${role}&from=signup`
                    )
                  }
                  className="w-full rounded-xl bg-[#6366F1] hover:bg-[#5254e6] py-3.5 text-sm sm:text-base font-semibold text-white shadow-[0_12px_32px_-8px_rgba(99,102,241,0.55)] transition-all"
                >
                  Log in now
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/')}
                  className="w-full rounded-xl border border-[#0F1056]/15 bg-[#F8FAFC] hover:bg-slate-100 py-3 text-xs sm:text-sm font-semibold text-[#0F1056] transition-colors"
                >
                  Back to Home
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => onNavigate('/')}
                className="w-full rounded-xl bg-[#6366F1] hover:bg-[#5254e6] py-3.5 text-sm sm:text-base font-semibold text-white shadow-[0_12px_32px_-8px_rgba(99,102,241,0.55)] transition-all"
              >
                Back to Home
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </AuthShell>
  )
}
