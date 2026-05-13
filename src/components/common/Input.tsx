import { mergeClassNames } from '@/utils/classNames'
import type { InputHTMLAttributes } from 'react'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  readonly label: string
  readonly hint?: string
  readonly error?: string
}

export function Input(props: InputProps): React.ReactElement {
  const { label, hint, error, id, className, ...rest } = props
  const inputId = id ?? rest.name ?? label.replace(/\s+/g, '-').toLowerCase()
  return (
    <label className="block w-full" htmlFor={inputId}>
      <span className="mb-1.5 block text-xs font-medium text-slate-600">{label}</span>
      <input
        id={inputId}
        className={mergeClassNames(
          'w-full rounded-lg border bg-white px-3 py-2 text-sm text-slate-900 outline-none transition-shadow placeholder:text-slate-400 focus:ring-2',
          error
            ? 'border-rose-300 focus:border-rose-400 focus:ring-rose-200'
            : 'border-slate-200 focus:border-indigo-400 focus:ring-indigo-200',
          className,
        )}
        {...rest}
      />
      {error ? (
        <span className="mt-1 block text-xs text-rose-600">{error}</span>
      ) : hint ? (
        <span className="mt-1 block text-xs text-slate-500">{hint}</span>
      ) : null}
    </label>
  )
}
