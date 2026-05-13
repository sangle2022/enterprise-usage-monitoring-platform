import { useAuthContext } from '@/hooks/useAuthContext'

export function useAuth(): ReturnType<typeof useAuthContext> {
  return useAuthContext()
}
