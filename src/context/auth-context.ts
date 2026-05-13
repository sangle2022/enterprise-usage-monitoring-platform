import { createContext } from 'react'
import type { AuthSession, LoginCredentials } from '@/types/auth.types'

export interface AuthContextValue {
  session: AuthSession | null
  executeLogin: (credentials: LoginCredentials) => Promise<void>
  executeLogout: () => void
}

export const AuthContext = createContext<AuthContextValue | undefined>(undefined)
