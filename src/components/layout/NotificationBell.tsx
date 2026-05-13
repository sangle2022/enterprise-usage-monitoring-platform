import { Button } from '@/components/common/Button'
import { useEffect, useRef, useState } from 'react'
import { FiBell } from 'react-icons/fi'

interface NotificationItem {
  readonly id: string
  readonly title: string
  readonly body: string
  readonly time: string
}

const MOCK_NOTIFICATIONS: NotificationItem[] = [
  {
    id: '1',
    title: 'Usage spike detected',
    body: 'Northwind exceeded baseline by 18% in the last hour.',
    time: '12m ago',
  },
  {
    id: '2',
    title: 'Policy update published',
    body: 'Enterprise retention defaults were updated for all tenants.',
    time: '1h ago',
  },
  {
    id: '3',
    title: 'Integration health',
    body: 'All monitored connectors are reporting healthy heartbeats.',
    time: '3h ago',
  },
]

export function NotificationBell(): React.ReactElement {
  const [isOpen, setIsOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    if (!isOpen) {
      return
    }
    function handlePointerDown(event: MouseEvent): void {
      if (!rootRef.current) {
        return
      }
      if (rootRef.current.contains(event.target as Node)) {
        return
      }
      setIsOpen(false)
    }
    document.addEventListener('mousedown', handlePointerDown)
    return () => document.removeEventListener('mousedown', handlePointerDown)
  }, [isOpen])

  return (
    <div className="relative" ref={rootRef}>
      <button
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        className="relative inline-flex size-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 shadow-sm transition-colors hover:bg-slate-50"
        aria-expanded={isOpen}
        aria-haspopup="true"
        aria-label="Notifications"
      >
        <FiBell className="text-lg" aria-hidden />
        <span className="absolute right-2 top-2 inline-block size-2 rounded-full bg-indigo-500 ring-2 ring-white" />
      </button>
      {isOpen ? (
        <div className="absolute right-0 z-50 mt-2 w-[min(92vw,360px)] overflow-hidden rounded-xl border border-slate-200 bg-white shadow-lg shadow-slate-300/40">
          <div className="border-b border-slate-100 px-4 py-3">
            <p className="text-sm font-semibold text-slate-900">Notifications</p>
            <p className="text-xs text-slate-500">Mock alerts for this assignment UI.</p>
          </div>
          <ul className="max-h-80 divide-y divide-slate-100 overflow-y-auto">
            {MOCK_NOTIFICATIONS.map((item) => (
              <li key={item.id} className="px-4 py-3">
                <p className="text-sm font-semibold text-slate-900">{item.title}</p>
                <p className="mt-1 text-xs text-slate-600">{item.body}</p>
                <p className="mt-2 text-[11px] font-medium text-slate-400">{item.time}</p>
              </li>
            ))}
          </ul>
          <div className="border-t border-slate-100 px-4 py-3">
            <Button
              type="button"
              variant="secondary"
              className="w-full"
              onClick={() => setIsOpen(false)}
            >
              Close
            </Button>
          </div>
        </div>
      ) : null}
    </div>
  )
}
