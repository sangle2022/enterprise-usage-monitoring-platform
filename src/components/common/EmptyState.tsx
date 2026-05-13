import type { ReactNode } from 'react'

interface EmptyStateProps {
  readonly title: string
  readonly description: string
  readonly icon?: ReactNode
  readonly action?: ReactNode
}

export function EmptyState(props: EmptyStateProps): React.ReactElement {
  const { title, description, icon, action } = props
  return (
    <div className="flex flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-slate-200 bg-slate-50/80 px-6 py-12 text-center">
      {icon ? <div className="text-slate-400">{icon}</div> : null}
      <div>
        <p className="text-sm font-semibold text-slate-800">{title}</p>
        <p className="mt-1 max-w-md text-xs text-slate-500">{description}</p>
      </div>
      {action}
    </div>
  )
}
