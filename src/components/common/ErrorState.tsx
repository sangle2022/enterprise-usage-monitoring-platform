import { Button } from '@/components/common/Button'

interface ErrorStateProps {
  readonly title: string
  readonly message: string
  readonly onRetry?: () => void
}

export function ErrorState(props: ErrorStateProps): React.ReactElement {
  const { title, message, onRetry } = props
  return (
    <div className="min-w-0 max-w-full overflow-x-hidden rounded-xl border border-rose-100 bg-rose-50/70 px-5 py-6">
      <p className="text-sm font-semibold text-rose-800">{title}</p>
      <p className="mt-1 max-w-full text-xs leading-relaxed text-rose-700/90 [overflow-wrap:anywhere] break-words">
        {message}
      </p>
      {onRetry ? (
        <div className="mt-4">
          <Button type="button" variant="secondary" onClick={onRetry}>
            Try again
          </Button>
        </div>
      ) : null}
    </div>
  )
}
