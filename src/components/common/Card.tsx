import { mergeClassNames } from '@/utils/classNames'
import type { HTMLAttributes, ReactNode } from 'react'

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  readonly title?: string
  readonly description?: string
  readonly actions?: ReactNode
}

export function Card(props: CardProps): React.ReactElement {
  const { title, description, actions, className, children, ...rest } = props
  return (
    <div
      className={mergeClassNames(
        'rounded-xl border border-slate-200/80 bg-white/90 shadow-sm shadow-slate-200/60 backdrop-blur-sm',
        className,
      )}
      {...rest}
    >
      {(title ?? description ?? actions) && (
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 px-5 py-4">
          <div>
            {title ? (
              <h3 className="text-sm font-semibold tracking-tight text-slate-900">
                {title}
              </h3>
            ) : null}
            {description ? (
              <p className="mt-1 text-xs text-slate-500">{description}</p>
            ) : null}
          </div>
          {actions ? <div className="flex items-center gap-2">{actions}</div> : null}
        </div>
      )}
      <div className="min-w-0 px-5 py-4">{children}</div>
    </div>
  )
}
