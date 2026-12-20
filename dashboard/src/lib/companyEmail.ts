// Company-email-only validation, shared by the teardown form (client) and
// the /api/teardown route (server). Mirrors the Telegram bot rule: personal,
// free and disposable inboxes are rejected, company domains pass including
// those on Google Workspace or Microsoft 365.

const BLOCKED_ROOTS = new Set([
  'gmail', 'googlemail', 'yahoo', 'ymail', 'rocketmail', 'outlook', 'hotmail',
  'live', 'msn', 'icloud', 'me', 'mac', 'proton', 'protonmail', 'pm', 'aol',
  'yandex', 'mail', 'gmx', 'zoho', 'tutanota', 'tutamail', 'fastmail',
  'mailru', 'qq', '163', '126', 'naver', 'rediffmail', 'mailinator',
  'yopmail', 'guerrillamail', 'tempmail', 'temp-mail', 'throwawaymail',
  'getnada', 'sharklasers', 'dispostable', 'fakeinbox', 'trashmail',
  'btinternet', 'virginmedia', 'sky', 'talktalk', 'comcast', 'verizon',
  'att', 'sbcglobal', 'cox', 'charter', 'earthlink', 'mtn', 'airtel',
])

export function emailDomain(email: string): string {
  const at = email.trim().toLowerCase().lastIndexOf('@')
  return at < 0 ? '' : email.trim().toLowerCase().slice(at + 1)
}

export function isCompanyEmail(email: string): boolean {
  const value = email.trim().toLowerCase()
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) return false
  const domain = emailDomain(value)
  const parts = domain.split('.')
  if (parts.length < 2) return false
  // Block the provider root and any subdomain of it, e.g. mail.gmail.com.
  return !parts.slice(0, -1).some((part) => BLOCKED_ROOTS.has(part))
}

export const PERSONAL_INBOX_MESSAGE =
  'That looks like a personal inbox. Use your company email so we can match the request to your company.'
