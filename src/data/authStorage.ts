export type StoredAccountRole = 'company' | 'talent'

export interface RegisteredAccount {
  email: string
  password: string
  fullName: string
  role: StoredAccountRole
  createdAt: string
}

const ACCOUNTS_STORAGE_KEY = 'skyway_registered_accounts_v1'

function normalizeEmail(email: string): string {
  return email.trim().toLowerCase()
}

export function loadRegisteredAccounts(): RegisteredAccount[] {
  try {
    const raw = window.localStorage.getItem(ACCOUNTS_STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? (parsed as RegisteredAccount[]) : []
  } catch {
    return []
  }
}

export function findRegisteredAccount(
  email: string
): RegisteredAccount | undefined {
  const target = normalizeEmail(email)
  if (!target) return undefined
  return loadRegisteredAccounts().find(
    (acc) => normalizeEmail(acc.email) === target
  )
}

export function isEmailRegistered(email: string): boolean {
  return Boolean(findRegisteredAccount(email))
}

export function registerAccount(input: {
  email: string
  password: string
  fullName: string
  role: StoredAccountRole
}): RegisteredAccount {
  const normalized = normalizeEmail(input.email)
  const existing = loadRegisteredAccounts().filter(
    (acc) => normalizeEmail(acc.email) !== normalized
  )
  const next: RegisteredAccount = {
    email: input.email.trim(),
    password: input.password,
    fullName: input.fullName.trim(),
    role: input.role,
    createdAt: new Date().toISOString(),
  }
  try {
    window.localStorage.setItem(
      ACCOUNTS_STORAGE_KEY,
      JSON.stringify([next, ...existing])
    )
  } catch {
    // Ignore storage errors in restricted environments
  }
  return next
}

export function verifyAccountCredentials(
  email: string,
  password: string
): { valid: boolean; account?: RegisteredAccount } {
  const account = findRegisteredAccount(email)
  if (!account) return { valid: false }
  return {
    valid: account.password === password,
    account,
  }
}
