import { mergeClassNames } from '@/utils/classNames'
import type { HTMLAttributes } from 'react'

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  readonly tone: 'success' | 'warning' | 'danger' | 'neutral'
}

const TONE_CLASSES: Record<BadgeProps['tone'], string> = {
  success: 'bg-emerald-50 text-emerald-800 ring-emerald-600/15',
  warning: 'bg-amber-50 text-amber-900 ring-amber-600/15',
  danger: 'bg-rose-50 text-rose-800 ring-rose-600/15',
  neutral: 'bg-slate-50 text-slate-700 ring-slate-600/10',
}

export function Badge(props: BadgeProps): React.ReactElement {
  const { tone, className, children, ...rest } = props
  return (
    <span
      className={mergeClassNames(
        'inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide ring-1 ring-inset',
        TONE_CLASSES[tone],
        className,
      )}
      {...rest}
    >
      {children}
    </span>
  )
}
