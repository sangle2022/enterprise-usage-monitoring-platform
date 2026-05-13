import { Sidebar } from '@/components/layout/Sidebar'
import { useAuth } from '@/hooks/useAuth'
import { useRecentActivityQuery } from '@/hooks/queries/useRecentActivityQuery'
import { Outlet } from 'react-router-dom'

export function DashboardLayout(): React.ReactElement | null {
  const { session, executeLogout } = useAuth()
  const activityQuery = useRecentActivityQuery()
  if (!session) {
    return null
  }
  return (
    <div className="flex min-h-svh bg-slate-50">
      <div className="hidden w-72 shrink-0 lg:block">
        <div className="sticky top-0 h-svh">
          <Sidebar
            displayName={session.displayName}
            email={session.email}
            onLogout={executeLogout}
            recentActivity={activityQuery.data}
            isActivityLoading={activityQuery.isLoading}
          />
        </div>
      </div>
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="border-b border-slate-200 bg-slate-950 px-4 py-3 text-white lg:hidden">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-sm font-semibold">Enterprise Monitor</p>
              <p className="text-xs text-slate-400">{session.email}</p>
            </div>
            <button
              type="button"
              onClick={executeLogout}
              className="rounded-lg bg-white/10 px-3 py-2 text-xs font-semibold ring-1 ring-white/10"
            >
              Log out
            </button>
          </div>
        </div>
        <main className="flex-1">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
