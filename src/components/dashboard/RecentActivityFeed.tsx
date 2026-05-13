import { Skeleton } from '@/components/common/Skeleton'
import type { RecentActivityItem } from '@/types/dashboard.types'
import { formatRelativeTime } from '@/utils/format'
import { mergeClassNames } from '@/utils/classNames'

interface RecentActivityFeedProps {
  readonly items: RecentActivityItem[] | undefined
  readonly isLoading: boolean
}

const VARIANT_DOT: Record<RecentActivityItem['variant'], string> = {
  info: 'bg-sky-400',
  success: 'bg-emerald-400',
  warning: 'bg-amber-400',
  error: 'bg-rose-400',
}

export function RecentActivityFeed(props: RecentActivityFeedProps): React.ReactElement {
  const { items, isLoading } = props
  if (isLoading) {
    return (
      <div className="space-y-3">
        {Array.from({ length: 4 }).map((_, index) => (
          <Skeleton key={index} className="h-14 w-full" />
        ))}
      </div>
    )
  }
  if (!items || items.length === 0) {
    return (
      <p className="px-2 text-xs text-slate-500">No recent events yet.</p>
    )
  }
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li
          key={item.id}
          className="rounded-lg bg-slate-900/40 px-3 py-2 ring-1 ring-slate-800/80"
        >
          <div className="flex items-start gap-2">
            <span
              className={mergeClassNames(
                'mt-1 inline-block size-2 rounded-full',
                VARIANT_DOT[item.variant],
              )}
              aria-hidden
            />
            <div className="min-w-0 flex-1">
              <p className="text-xs font-semibold text-slate-100">{item.title}</p>
              <p className="mt-0.5 text-[11px] leading-snug text-slate-400">{item.detail}</p>
              <p className="mt-1 text-[10px] font-medium text-slate-500">
                {formatRelativeTime(item.time)}
              </p>
            </div>
          </div>
        </li>
      ))}
    </ul>
  )
}
