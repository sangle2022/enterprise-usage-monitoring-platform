import { ROUTES } from '@/constants/routes'
import { mergeClassNames } from '@/utils/classNames'
import { NavLink } from 'react-router-dom'
import { FiGrid, FiLogOut } from 'react-icons/fi'
import { RecentActivityFeed } from '@/components/dashboard/RecentActivityFeed'
import type { RecentActivityItem } from '@/types/dashboard.types'

interface SidebarProps {
  readonly displayName: string
  readonly email: string
  readonly onLogout: () => void
  readonly recentActivity: RecentActivityItem[] | undefined
  readonly isActivityLoading: boolean
}

export function Sidebar(props: SidebarProps): React.ReactElement {
  const { displayName, email, onLogout, recentActivity, isActivityLoading } = props
  return (
    <aside className="flex h-full w-full flex-col border-r border-slate-800/60 bg-gradient-to-b from-slate-950 via-slate-950 to-slate-900 text-slate-100">
      <div className="border-b border-slate-800/80 px-5 py-6">
        <div className="flex items-center gap-3">
          <div className="flex size-10 items-center justify-center rounded-xl bg-indigo-500/15 text-indigo-200 ring-1 ring-indigo-400/30">
            <FiGrid className="text-lg" aria-hidden />
          </div>
          <div>
            <p className="text-sm font-semibold tracking-tight">Enterprise Monitor</p>
            <p className="text-[11px] text-slate-400">Usage &amp; admin</p>
          </div>
        </div>
      </div>
      <nav className="shrink-0 space-y-1 px-3 py-4">
        <NavLink
          to={ROUTES.dashboard}
          className={({ isActive }) =>
            mergeClassNames(
              'flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
              isActive
                ? 'bg-white/10 text-white ring-1 ring-white/10'
                : 'text-slate-300 hover:bg-white/5 hover:text-white',
            )
          }
          end
        >
          <FiGrid aria-hidden />
          Dashboard
        </NavLink>
      </nav>
      <div className="hidden flex-1 flex-col overflow-hidden border-t border-slate-800/80 px-3 py-4 lg:flex lg:min-h-0">
        <p className="px-2 pb-2 text-[11px] font-semibold uppercase tracking-wide text-slate-500">
          Recent activity
        </p>
        <div className="min-h-0 flex-1 overflow-y-auto pr-1">
          <RecentActivityFeed items={recentActivity} isLoading={isActivityLoading} />
        </div>
      </div>
      <div className="border-t border-slate-800/80 px-4 py-4">
        <div className="rounded-xl bg-white/5 p-3 ring-1 ring-white/10">
          <p className="truncate text-sm font-semibold text-white">{displayName}</p>
          <p className="truncate text-xs text-slate-400">{email}</p>
          <button
            type="button"
            onClick={onLogout}
            className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-white/10 px-3 py-2 text-xs font-semibold text-white ring-1 ring-white/10 transition-colors hover:bg-white/15"
          >
            <FiLogOut aria-hidden />
            Log out
          </button>
        </div>
      </div>
    </aside>
  )
}
