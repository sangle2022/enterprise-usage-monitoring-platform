import { mergeClassNames } from '@/utils/classNames'
import type { HTMLAttributes } from 'react'

export function Skeleton(props: HTMLAttributes<HTMLDivElement>): React.ReactElement {
  const { className, ...rest } = props
  return (
    <div
      className={mergeClassNames(
        'animate-pulse rounded-md bg-gradient-to-r from-slate-200 via-slate-100 to-slate-200 bg-[length:200%_100%]',
        className,
      )}
      {...rest}
    />
  )
}
