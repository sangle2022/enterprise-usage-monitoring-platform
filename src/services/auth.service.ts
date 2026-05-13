import type { AuthSession, LoginCredentials } from '@/types/auth.types'
import { STORAGE_AUTH_PROFILE, STORAGE_AUTH_TOKEN } from '@/constants/storage-keys'

const MOCK_TOKEN_PREFIX = 'mock_jwt_'

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
}

export function executeMockLogin(
  credentials: LoginCredentials,
): Promise<AuthSession> {
  return new Promise((resolve, reject) => {
    window.setTimeout(() => {
      const email = credentials.email.trim()
      const password = credentials.password
      if (!isValidEmail(email)) {
        reject(new Error('Please enter a valid work email address.'))
        return
      }
      if (password.length < 6) {
        reject(new Error('Password must be at least 6 characters.'))
        return
      }
      const displayName = email.split('@')[0]?.replace(/\./g, ' ') ?? 'Admin'
      const token = `${MOCK_TOKEN_PREFIX}${window.btoa(`${email}:${Date.now()}`)}`
      resolve({
        token,
        email,
        displayName:
          displayName.length > 0
            ? `${displayName.charAt(0).toUpperCase()}${displayName.slice(1)}`
            : 'Admin',
      })
    }, 450)
  })
}

export function persistAuthSession(session: AuthSession): void {
  window.localStorage.setItem(STORAGE_AUTH_TOKEN, session.token)
  window.localStorage.setItem(
    STORAGE_AUTH_PROFILE,
    JSON.stringify({ email: session.email, displayName: session.displayName }),
  )
}

export function readAuthSessionFromStorage(): AuthSession | null {
  const token = window.localStorage.getItem(STORAGE_AUTH_TOKEN)
  const rawProfile = window.localStorage.getItem(STORAGE_AUTH_PROFILE)
  if (!token || !rawProfile) {
    return null
  }
  try {
    const profile = JSON.parse(rawProfile) as {
      email: string
      displayName: string
    }
    if (!profile.email || !profile.displayName) {
      return null
    }
    return { token, email: profile.email, displayName: profile.displayName }
  } catch {
    return null
  }
}

export function clearAuthSession(): void {
  window.localStorage.removeItem(STORAGE_AUTH_TOKEN)
  window.localStorage.removeItem(STORAGE_AUTH_PROFILE)
}
