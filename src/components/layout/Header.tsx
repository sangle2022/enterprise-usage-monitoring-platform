import { NotificationBell } from '@/components/layout/NotificationBell'
import { Button } from '@/components/common/Button'
import { FiRefreshCw } from 'react-icons/fi'

interface HeaderProps {
  readonly title: string
  readonly subtitle: string
  readonly onRefresh?: () => void
  readonly isRefreshing?: boolean
}

export function Header(props: HeaderProps): React.ReactElement {
  const { title, subtitle, onRefresh, isRefreshing } = props
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-slate-50/80 backdrop-blur-md">
      <div className="flex flex-col gap-4 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <div>
          <h1 className="text-lg font-semibold tracking-tight text-slate-900 sm:text-xl">
            {title}
          </h1>
          <p className="mt-1 max-w-2xl text-xs text-slate-600 sm:text-sm">{subtitle}</p>
        </div>
        <div className="flex items-center gap-2">
          {onRefresh ? (
            <Button
              type="button"
              variant="secondary"
              onClick={onRefresh}
              isLoading={isRefreshing}
              leftIcon={<FiRefreshCw aria-hidden />}
            >
              Refresh data
            </Button>
          ) : null}
          <NotificationBell />
        </div>
      </div>
    </header>
  )
}
