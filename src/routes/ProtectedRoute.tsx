import { useAuth } from '@/hooks/useAuth'
import { ROUTES } from '@/constants/routes'
import { Navigate, Outlet } from 'react-router-dom'

export function ProtectedRoute(): React.ReactElement {
  const { session } = useAuth()
  if (!session) {
    return <Navigate to={ROUTES.login} replace />
  }
  return <Outlet />
}
