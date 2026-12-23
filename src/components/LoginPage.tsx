import React, { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Building2,
  CheckCircle2,
  ChevronLeft,
  Eye,
  EyeOff,
  KeyRound,
  Loader2,
  UserCheck,
  UserPlus,
} from 'lucide-react'
import {
  findRegisteredAccount,
  isEmailRegistered,
  verifyAccountCredentials,
} from '../data/authStorage'
import {
  AuthShell,
  FloatingInput,
  GoogleGIcon,
  TermsAgreementRow,
} from './AuthShell'

export type AuthRole = 'company' | 'talent'
type LoginView =
  | 'email'
  | 'unregistered'
  | 'password'
  | 'otp'
  | 'forgot'
  | 'authenticated'

interface LoginPageProps {
  initialRole?: AuthRole
  initialEmail?: string
  startAtPassword?: boolean
  initialView?: 'login' | 'forgot-password'
  onNavigate: (route: string) => void
}

function isValidEmail(val: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val.trim())
}

export const LoginPage: React.FC<LoginPageProps> = ({
  initialRole = 'company',
  initialEmail = '',
  startAtPassword = false,
  initialView = 'login',
  onNavigate,
}) => {
  const canStartAtPassword = Boolean(
    startAtPassword && initialEmail && isEmailRegistered(initialEmail)
  )
  const [role, setRole] = useState<AuthRole>(initialRole)
  const [view, setView] = useState<LoginView>(
    initialView === 'forgot-password'
      ? 'forgot'
      : canStartAtPassword
        ? 'password'
        : 'email'
  )
  const [email, setEmail] = useState(initialEmail)
  const [emailTouched, setEmailTouched] = useState(false)
  const [emailError, setEmailError] = useState<string | undefined>()
  const [agreedTerms, setAgreedTerms] = useState(canStartAtPassword)
  const [termsError, setTermsError] = useState<string | undefined>()
  const [accountName, setAccountName] = useState<string>(
    () => findRegisteredAccount(initialEmail)?.fullName || ''
  )

  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [passwordError, setPasswordError] = useState<string | undefined>()
  const [rememberMe, setRememberMe] = useState(true)

  const [otpCode, setOtpCode] = useState('')
  const [otpError, setOtpError] = useState<string | undefined>()
  const [resendSeconds, setResendSeconds] = useState(30)

  const [resetSent, setResetSent] = useState(false)
  const [googleLoading, setGoogleLoading] = useState(false)
  const [authMethod, setAuthMethod] = useState<'email' | 'google'>('email')
  const [legalHubOpen, setLegalHubOpen] = useState(false)

  useEffect(() => {
    setRole(initialRole)
  }, [initialRole])

  useEffect(() => {
    if (initialEmail) {
      setEmail(initialEmail)
      if (startAtPassword && isEmailRegistered(initialEmail)) {
        setAgreedTerms(true)
        setPassword('')
        setPasswordError(undefined)
        setAccountName(findRegisteredAccount(initialEmail)?.fullName || '')
        setView('password')
      }
    }
  }, [initialEmail, startAtPassword])

  useEffect(() => {
    if (initialView === 'forgot-password') {
      setView('forgot')
      setResetSent(false)
    }
  }, [initialView])

  // OTP resend countdown
  useEffect(() => {
    if (view !== 'otp' || resendSeconds <= 0) return
    const timer = window.setTimeout(() => {
      setResendSeconds((prev) => prev - 1)
    }, 1000)
    return () => window.clearTimeout(timer)
  }, [view, resendSeconds])

  const handleBackButton = () => {
    if (view === 'email') {
      if (window.history.length > 1) {
        window.history.back()
      } else {
        onNavigate('/')
      }
      return
    }
    setPasswordError(undefined)
    setOtpError(undefined)
    setResetSent(false)
    setView('email')
  }

  const handleEmailChange = (val: string) => {
    setEmail(val)
    if (emailTouched) {
      setEmailError(
        isValidEmail(val) ? undefined : 'Enter a valid work email address.'
      )
    } else if (emailError) {
      setEmailError(undefined)
    }
  }

  const handleGoogleLogin = () => {
    if (googleLoading) return
    setGoogleLoading(true)
    window.setTimeout(() => {
      setGoogleLoading(false)
      setAuthMethod('google')
      setView('authenticated')
    }, 700)
  }

  const handleEmailStepSubmit = (e: React.FormEvent) => {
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

    const registeredAcc = findRegisteredAccount(email)
    if (!registeredAcc) {
      setView('unregistered')
      return
    }

    setAccountName(registeredAcc.fullName)
    setRole(registeredAcc.role)
    setView('password')
  }

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!password) {
      setPasswordError('Please enter your password.')
      return
    }
    const result = verifyAccountCredentials(email, password)
    if (!result.valid) {
      setPasswordError(
        'Incorrect password. Please try again or reset your password.'
      )
      return
    }
    setPasswordError(undefined)
    if (result.account) {
      setAccountName(result.account.fullName)
      setRole(result.account.role)
    }
    setAuthMethod('email')
    setView('authenticated')
  }

  const handleOtpSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const clean = otpCode.replace(/\D/g, '')
    if (clean.length !== 6) {
      setOtpError('Enter the 6-digit verification code sent to your email.')
      return
    }
    setOtpError(undefined)
    setAuthMethod('email')
    setView('authenticated')
  }

  const handleForgotSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setEmailTouched(true)
    if (!isValidEmail(email)) {
      setEmailError('Enter a valid work email address.')
      return
    }
    setEmailError(undefined)
    setResetSent(true)
  }

  const portalLabel =
    role === 'talent' ? 'Talent / Employee Portal' : 'Company Workspace'

  return (
    <AuthShell
      mode="login"
      onNavigate={onNavigate}
      legalHubOpen={legalHubOpen}
      onOpenLegalHub={() => setLegalHubOpen(true)}
      onCloseLegalHub={() => setLegalHubOpen(false)}
    >
      {/* Top Bar Inside Form Column: Circular Back Button + Role Switcher */}
      {view !== 'authenticated' && (
        <div className="flex flex-wrap items-center justify-between gap-3 mb-7">
          <button
            type="button"
            onClick={handleBackButton}
            aria-label="Go back"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#0F1056]/15 bg-[#F8FAFC] text-[#0F1056] hover:border-[#0F1056]/30 hover:bg-slate-100 transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          {/* Compact Role Pill Switcher */}
          <div
            role="group"
            aria-label="Select login portal type"
            className="inline-flex items-center rounded-full border border-[#0F1056]/10 bg-[#F8FAFC] p-1"
          >
            <button
              type="button"
              onClick={() => setRole('company')}
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition-all ${
                role === 'company'
                  ? 'bg-[#6366F1] text-white shadow-sm'
                  : 'text-[#475569] hover:text-[#0F1056]'
              }`}
            >
              <Building2 className="w-3 h-3" />
              <span>Company</span>
            </button>
            <button
              type="button"
              onClick={() => setRole('talent')}
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition-all ${
                role === 'talent'
                  ? 'bg-[#6366F1] text-white shadow-sm'
                  : 'text-[#475569] hover:text-[#0F1056]'
              }`}
            >
              <UserCheck className="w-3 h-3" />
              <span>Talent / Employee</span>
            </button>
          </div>
        </div>
      )}

      <AnimatePresence mode="wait">
        {/* Step 1 — Work Email & SSO */}
        {view === 'email' && (
          <motion.form
            key="login-step-email"
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -12 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            onSubmit={handleEmailStepSubmit}
            noValidate
            className="space-y-5"
          >
            <div>
              <h1 className="font-display text-2xl sm:text-[1.85rem] font-extrabold leading-[1.28] tracking-tight text-[#0F1056]">
                Log in to your account
              </h1>
              <p className="mt-1.5 text-sm text-[#475569] leading-relaxed">
                Log in using your work email, or the Google account you use at
                work
              </p>
            </div>

            {/* Google SSO Button */}
            <button
              type="button"
              disabled={googleLoading}
              onClick={handleGoogleLogin}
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
                  : 'Log in using Google'}
              </span>
            </button>

            {/* Divider Row */}
            <div className="flex items-center gap-3">
              <div className="h-px flex-1 bg-[#0F1056]/10" />
              <span className="text-xs font-medium text-[#64748B]">or</span>
              <div className="h-px flex-1 bg-[#0F1056]/10" />
            </div>

            {/* Floating-Label Work Email Input */}
            <FloatingInput
              id="login-work-email"
              label="Enter work email *"
              type="email"
              value={email}
              onChange={handleEmailChange}
              placeholder="name@company.com"
              autoComplete="email"
              error={emailError}
            />

            {/* Terms Agreement Checkbox */}
            <TermsAgreementRow
              id="login-terms"
              checked={agreedTerms}
              onChange={(checked) => {
                setAgreedTerms(checked)
                if (checked) setTermsError(undefined)
              }}
              onOpenLegalHub={() => setLegalHubOpen(true)}
              error={termsError}
            />

            {/* Primary Submit Button */}
            <button
              type="submit"
              className="w-full rounded-xl bg-[#6366F1] hover:bg-[#5254e6] py-3.5 text-sm sm:text-base font-semibold text-white shadow-[0_12px_32px_-8px_rgba(99,102,241,0.55)] transition-all active:scale-[0.99]"
            >
              Continue
            </button>
          </motion.form>
        )}

        {/* Unregistered Email Prompt -> Sign Up */}
        {view === 'unregistered' && (
          <motion.div
            key="login-step-unregistered"
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -12 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="space-y-5"
          >
            <div className="inline-flex items-center gap-2 rounded-full bg-indigo-50 border border-[#6366F1]/25 px-3 py-1">
              <UserPlus className="w-3.5 h-3.5 text-[#6366F1]" />
              <span className="font-instrument text-[11px] font-semibold uppercase tracking-wider text-[#6366F1]">
                Account Not Registered
              </span>
            </div>

            <div>
              <h1 className="font-display text-2xl sm:text-[1.85rem] font-extrabold leading-[1.28] tracking-tight text-[#0F1056]">
                No account found for this email
              </h1>
              <p className="mt-2 text-sm text-[#475569] leading-relaxed">
                We couldn&apos;t find a SKYWAY GLOBAL account for{' '}
                <span className="text-[#0F1056] font-semibold break-all">
                  {email}
                </span>
                . Create a new account first, then log in with your email and
                password.
              </p>
            </div>

            <button
              type="button"
              onClick={() =>
                onNavigate(
                  `/signup?email=${encodeURIComponent(email.trim())}&role=${role}`
                )
              }
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#6366F1] hover:bg-[#5254e6] py-3.5 px-5 text-sm sm:text-base font-semibold text-white shadow-[0_12px_32px_-8px_rgba(99,102,241,0.55)] transition-all active:scale-[0.99]"
            >
              <UserPlus className="w-4 h-4" />
              <span>Create a new account</span>
            </button>

            <button
              type="button"
              onClick={() => setView('email')}
              className="w-full rounded-xl border border-[#0F1056]/15 bg-[#F8FAFC] hover:bg-slate-100 py-3 text-xs sm:text-sm font-semibold text-[#0F1056] transition-colors"
            >
              Try a different email
            </button>
          </motion.div>
        )}

        {/* Step 2 — Password Verification */}
        {view === 'password' && (
          <motion.form
            key="login-step-password"
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -12 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            onSubmit={handlePasswordSubmit}
            noValidate
            className="space-y-5"
          >
            <div>
              <h1 className="font-display text-2xl sm:text-[1.85rem] font-extrabold leading-[1.28] tracking-tight text-[#0F1056]">
                Welcome back
              </h1>
              <p className="mt-1 text-sm text-[#475569]">
                Sign in to your {portalLabel}
              </p>
            </div>

            {/* Email Summary Chip */}
            <div className="flex items-center justify-between gap-3 rounded-xl border border-[#0F1056]/10 bg-[#F8FAFC] px-4 py-2.5 text-xs">
              <span className="text-[#0F1056] font-semibold truncate">
                {email}
              </span>
              <button
                type="button"
                onClick={() => setView('email')}
                className="font-semibold text-[#6366F1] hover:text-[#4F46E5] transition-colors shrink-0"
              >
                Change
              </button>
            </div>

            {/* Password Input with Eye Toggle */}
            <FloatingInput
              id="login-password"
              label="Enter password *"
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(val) => {
                setPassword(val)
                if (passwordError) setPasswordError(undefined)
              }}
              placeholder="••••••••••••"
              autoComplete="current-password"
              error={passwordError}
              rightSlot={
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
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

            {/* Utility Row: Remember Me + Forgot Password */}
            <div className="flex items-center justify-between gap-3 text-xs">
              <label className="inline-flex items-center gap-2 text-[#475569] cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="h-4 w-4 rounded border-[#0F1056]/25 bg-white accent-[#6366F1]"
                />
                <span>Remember me</span>
              </label>

              <button
                type="button"
                onClick={() => {
                  setResetSent(false)
                  setView('forgot')
                }}
                className="font-semibold text-[#6366F1] hover:text-[#4F46E5] transition-colors"
              >
                Forgot password?
              </button>
            </div>

            <button
              type="submit"
              className="w-full rounded-xl bg-[#6366F1] hover:bg-[#5254e6] py-3.5 text-sm sm:text-base font-semibold text-white shadow-[0_12px_32px_-8px_rgba(99,102,241,0.55)] transition-all active:scale-[0.99]"
            >
              Log in
            </button>

            <button
              type="button"
              onClick={() => {
                setOtpCode('')
                setOtpError(undefined)
                setResendSeconds(30)
                setView('otp')
              }}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-[#0F1056]/15 bg-[#F8FAFC] hover:bg-slate-100 py-2.5 px-4 text-xs font-semibold text-[#0F1056] transition-colors"
            >
              <KeyRound className="w-3.5 h-3.5 text-[#6366F1]" />
              <span>Log in with a one-time email code instead</span>
            </button>
          </motion.form>
        )}

        {/* Inline 6-Digit OTP Verification */}
        {view === 'otp' && (
          <motion.form
            key="login-step-otp"
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -12 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            onSubmit={handleOtpSubmit}
            noValidate
            className="space-y-5"
          >
            <div>
              <h1 className="font-display text-2xl sm:text-[1.85rem] font-extrabold leading-[1.28] tracking-tight text-[#0F1056]">
                Check your{' '}
                <a
                  href="https://mail.google.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#6366F1] hover:text-[#4F46E5] underline underline-offset-4 transition-colors"
                >
                  inbox
                </a>
              </h1>
              <p className="mt-1.5 text-sm text-[#475569]">
                We sent a 6-digit one-time code to{' '}
                <span className="text-[#0F1056] font-semibold">{email}</span>
              </p>
            </div>

            <FloatingInput
              id="login-otp-code"
              label="Enter 6-digit code *"
              type="text"
              inputMode="numeric"
              maxLength={6}
              value={otpCode}
              onChange={(val) => {
                setOtpCode(val.replace(/\D/g, '').slice(0, 6))
                if (otpError) setOtpError(undefined)
              }}
              placeholder="123456"
              error={otpError}
            />

            <div className="flex items-center justify-between text-xs text-[#475569]">
              <button
                type="button"
                disabled={resendSeconds > 0}
                onClick={() => setResendSeconds(30)}
                className="font-semibold text-[#6366F1] hover:text-[#4F46E5] disabled:text-slate-400 disabled:pointer-events-none transition-colors"
              >
                {resendSeconds > 0
                  ? `Resend code in ${resendSeconds}s`
                  : 'Resend code'}
              </button>

              <button
                type="button"
                onClick={() => setView('password')}
                className="text-[#475569] hover:text-[#0F1056] font-medium transition-colors"
              >
                Use password instead
              </button>
            </div>

            <button
              type="submit"
              className="w-full rounded-xl bg-[#6366F1] hover:bg-[#5254e6] py-3.5 text-sm sm:text-base font-semibold text-white shadow-[0_12px_32px_-8px_rgba(99,102,241,0.55)] transition-all active:scale-[0.99]"
            >
              Verify &amp; Log in
            </button>
          </motion.form>
        )}

        {/* Forgot Password View */}
        {view === 'forgot' && (
          <motion.div
            key="login-step-forgot"
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -12 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="space-y-5"
          >
            <div>
              <h1 className="font-display text-2xl sm:text-[1.85rem] font-extrabold leading-[1.28] tracking-tight text-[#0F1056]">
                Reset your password
              </h1>
              <p className="mt-1.5 text-sm text-[#475569]">
                Enter your work email and we&apos;ll send secure reset
                instructions.
              </p>
            </div>

            {!resetSent ? (
              <form onSubmit={handleForgotSubmit} noValidate className="space-y-5">
                <FloatingInput
                  id="forgot-work-email"
                  label="Enter work email *"
                  type="email"
                  value={email}
                  onChange={handleEmailChange}
                  placeholder="name@company.com"
                  autoComplete="email"
                  error={emailError}
                />

                <button
                  type="submit"
                  className="w-full rounded-xl bg-[#6366F1] hover:bg-[#5254e6] py-3.5 text-sm sm:text-base font-semibold text-white shadow-[0_12px_32px_-8px_rgba(99,102,241,0.55)] transition-all active:scale-[0.99]"
                >
                  Send reset link
                </button>
              </form>
            ) : (
              <div className="space-y-5">
                <div className="flex items-start gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4">
                  <CheckCircle2 className="w-5 h-5 text-[#10B981] shrink-0 mt-0.5" />
                  <div className="text-sm text-emerald-950">
                    Reset link sent to{' '}
                    <span className="font-semibold text-[#0F1056]">{email}</span>.
                    Check your{' '}
                    <a
                      href="https://mail.google.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-[#6366F1] hover:text-[#4F46E5] underline underline-offset-2 transition-colors"
                    >
                      inbox
                    </a>{' '}
                    to finish resetting your password.
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setResetSent(false)
                    setView('email')
                  }}
                  className="w-full rounded-xl bg-[#6366F1] hover:bg-[#5254e6] py-3.5 text-sm sm:text-base font-semibold text-white transition-all"
                >
                  Back to Log in
                </button>
              </div>
            )}
          </motion.div>
        )}

        {/* Post-Login Demo Welcome Screen */}
        {view === 'authenticated' && (
          <motion.div
            key="login-authenticated"
            initial={{ opacity: 0, scale: 0.97, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.24, ease: 'easeOut' }}
            className="space-y-6 py-4"
          >
            <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 border border-emerald-200 px-3.5 py-1">
              <CheckCircle2 className="w-4 h-4 text-[#10B981]" />
              <span className="font-instrument text-[11px] font-semibold uppercase tracking-wider text-emerald-700">
                Authenticated Session Ready
              </span>
            </div>

            <div>
              <h1 className="font-display text-2xl sm:text-3xl font-extrabold leading-[1.28] text-[#0F1056]">
                {accountName
                  ? `Welcome back, ${accountName}!`
                  : `Welcome to ${portalLabel}`}
              </h1>
              <p className="mt-2 text-sm text-[#475569] leading-relaxed">
                Signed in via{' '}
                <span className="text-[#0F1056] font-semibold">
                  {authMethod === 'google'
                    ? 'Google Workspace SSO'
                    : email || 'your work account'}
                </span>
                . Your global payroll, compliance shield, and Skyway AI tools
                are active.
              </p>
            </div>

            <div className="rounded-2xl border border-[#0F1056]/10 bg-[#F8FAFC] p-4 flex items-center justify-between gap-3">
              <div>
                <div className="font-instrument text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                  Active Portal
                </div>
                <div className="mt-0.5 text-sm font-bold text-[#0F1056]">
                  {portalLabel}
                </div>
              </div>
              <span className="rounded-full bg-[#6366F1]/10 border border-[#6366F1]/30 px-3 py-1 font-instrument text-[11px] font-semibold text-[#6366F1]">
                {role === 'talent' ? 'TALENT' : 'ADMIN'}
              </span>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('/')}
              className="w-full rounded-xl bg-[#6366F1] hover:bg-[#5254e6] py-3.5 text-sm sm:text-base font-semibold text-white shadow-[0_12px_32px_-8px_rgba(99,102,241,0.55)] transition-all"
            >
              Back to Home
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </AuthShell>
  )
}
