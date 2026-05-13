import type { IconType } from 'react-icons'
import type { ReactNode } from 'react'

interface MetricCardProps {
  readonly label: string
  readonly value: string
  readonly hint?: string
  readonly icon?: IconType
  readonly trend?: ReactNode
}

export function MetricCard(props: MetricCardProps): React.ReactElement {
  const { label, value, hint, icon: Icon, trend } = props
  return (
    <div className="rounded-xl border border-slate-200/80 bg-white/90 p-4 shadow-sm shadow-slate-200/50 backdrop-blur-sm">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
            {label}
          </p>
          <p className="mt-2 text-2xl font-semibold tracking-tight text-slate-900">{value}</p>
          {hint ? <p className="mt-1 text-xs text-slate-500">{hint}</p> : null}
        </div>
        {Icon ? (
          <div className="flex size-10 items-center justify-center rounded-lg bg-indigo-50 text-indigo-700 ring-1 ring-indigo-600/10">
            <Icon className="text-lg" aria-hidden />
          </div>
        ) : null}
      </div>
      {trend ? <div className="mt-3 border-t border-slate-100 pt-3">{trend}</div> : null}
    </div>
  )
}
