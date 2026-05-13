import { AuthContext, type AuthContextValue } from '@/context/auth-context'
import {
  clearAuthSession,
  executeMockLogin,
  persistAuthSession,
  readAuthSessionFromStorage,
} from '@/services/auth.service'
import type { LoginCredentials } from '@/types/auth.types'
import { useCallback, useMemo, useState, type ReactNode } from 'react'

export function AuthProvider(props: { readonly children: ReactNode }): React.ReactElement {
  const { children } = props
  const [session, setSession] = useState<AuthContextValue['session']>(() =>
    readAuthSessionFromStorage(),
  )

  const executeLogin = useCallback(async (credentials: LoginCredentials) => {
    const nextSession = await executeMockLogin(credentials)
    persistAuthSession(nextSession)
    setSession(nextSession)
  }, [])

  const executeLogout = useCallback(() => {
    clearAuthSession()
    setSession(null)
  }, [])

  const value = useMemo<AuthContextValue>(
    () => ({
      session,
      executeLogin,
      executeLogout,
    }),
    [session, executeLogin, executeLogout],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
