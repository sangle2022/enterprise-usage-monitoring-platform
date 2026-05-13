import { AuthContext, type AuthContextValue } from '@/context/auth-context'
import { useContext } from 'react'

export function useAuthContext(): AuthContextValue {
  const ctx = useContext(AuthContext)
  if (!ctx) {
    throw new Error('useAuthContext must be used within AuthProvider')
  }
  return ctx
}
