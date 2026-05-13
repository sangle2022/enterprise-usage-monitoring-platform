import { Badge } from '@/components/common/Badge'
import { Button } from '@/components/common/Button'
import { Card } from '@/components/common/Card'
import { EmptyState } from '@/components/common/EmptyState'
import { Input } from '@/components/common/Input'
import { Skeleton } from '@/components/common/Skeleton'
import { MONITORING_STATUS_OPTIONS, PAGE_SIZE_OPTIONS } from '@/constants/monitoring'
import { useDebounce } from '@/hooks/useDebounce'
import type { MonitoringRecord, MonitoringSortKey, SortDirection } from '@/types/monitoring.types'
import { buildMonitoringCsv, downloadTextFile } from '@/utils/csv'
import { formatDateTime, formatNumber } from '@/utils/format'
import { useMemo, useState } from 'react'
import { FiChevronLeft, FiChevronRight, FiDownload, FiSearch } from 'react-icons/fi'

interface MonitoringTableProps {
  readonly rows: MonitoringRecord[] | undefined
  readonly isLoading: boolean
  readonly isError: boolean
  readonly onRetry?: () => void
}

function statusTone(status: MonitoringRecord['status']): 'success' | 'warning' | 'danger' {
  if (status === 'active') {
    return 'success'
  }
  if (status === 'warning') {
    return 'warning'
  }
  return 'danger'
}

export function MonitoringTable(props: MonitoringTableProps): React.ReactElement {
  const { rows, isLoading, isError, onRetry } = props
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState<string>('all')
  const [sortKey, setSortKey] = useState<MonitoringSortKey>('lastActive')
  const [sortDir, setSortDir] = useState<SortDirection>('desc')
  const [pageIndex, setPageIndex] = useState(0)
  const [pageSize, setPageSize] = useState<number>(PAGE_SIZE_OPTIONS[0])
  const debouncedSearch = useDebounce(search.trim().toLowerCase(), 250)

  const processed = useMemo(() => {
    if (!rows) {
      return []
    }
    const filtered = rows.filter((row) => {
      const matchesSearch =
        debouncedSearch.length === 0 ||
        row.userName.toLowerCase().includes(debouncedSearch) ||
        row.organization.toLowerCase().includes(debouncedSearch)
      const matchesStatus = statusFilter === 'all' || row.status === statusFilter
      return matchesSearch && matchesStatus
    })
    const sorted = [...filtered].sort((a, b) => {
      const dir = sortDir === 'asc' ? 1 : -1
      if (sortKey === 'apiUsage') {
        return (a.apiUsage - b.apiUsage) * dir
      }
      if (sortKey === 'lastActive') {
        return (new Date(a.lastActive).getTime() - new Date(b.lastActive).getTime()) * dir
      }
      const av = String(a[sortKey]).toLowerCase()
      const bv = String(b[sortKey]).toLowerCase()
      if (av < bv) {
        return -1 * dir
      }
      if (av > bv) {
        return 1 * dir
      }
      return 0
    })
    return sorted
  }, [rows, debouncedSearch, statusFilter, sortKey, sortDir])

  const pageCount = Math.max(1, Math.ceil(processed.length / pageSize))
  const safePageIndex = Math.min(pageIndex, pageCount - 1)
  const pageRows = useMemo(() => {
    const start = safePageIndex * pageSize
    return processed.slice(start, start + pageSize)
  }, [processed, safePageIndex, pageSize])

  function toggleSort(nextKey: MonitoringSortKey): void {
    if (sortKey === nextKey) {
      setSortDir((dir) => (dir === 'asc' ? 'desc' : 'asc'))
      return
    }
    setSortKey(nextKey)
    setSortDir(nextKey === 'lastActive' || nextKey === 'apiUsage' ? 'desc' : 'asc')
  }

  function exportCsv(): void {
    const csv = buildMonitoringCsv(processed)
    downloadTextFile(`monitoring-export-${new Date().toISOString().slice(0, 10)}.csv`, csv)
  }

  if (isLoading) {
    return (
      <Card title="Monitoring" description="Users, organizations, and usage signals.">
        <div className="space-y-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <Skeleton key={index} className="h-10 w-full" />
          ))}
        </div>
      </Card>
    )
  }

  if (isError) {
    return (
      <Card title="Monitoring" description="Users, organizations, and usage signals.">
        <EmptyState
          title="Could not load monitoring data"
          description="Check that json-server is running and your API base URL is correct."
          action={
            onRetry ? (
              <Button type="button" variant="secondary" onClick={onRetry}>
                Retry
              </Button>
            ) : null
          }
        />
      </Card>
    )
  }

  return (
    <Card
      title="Monitoring"
      description="Search, filter, sort, and export usage signals across tenants."
      actions={
        <Button type="button" variant="secondary" leftIcon={<FiDownload />} onClick={exportCsv}>
          Export CSV
        </Button>
      }
    >
      <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
        <div className="relative w-full lg:max-w-md">
          <FiSearch className="pointer-events-none absolute left-3 top-[34px] text-slate-400" />
          <Input
            label="Search"
            placeholder="Search by user or organization"
            value={search}
            onChange={(event) => {
              setSearch(event.target.value)
              setPageIndex(0)
            }}
            className="pl-9"
          />
        </div>
        <div className="grid w-full gap-3 sm:grid-cols-2 lg:w-auto lg:grid-cols-2">
          <label className="block w-full">
            <span className="mb-1.5 block text-xs font-medium text-slate-600">Status</span>
            <select
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:ring-2 focus:ring-indigo-200"
              value={statusFilter}
              onChange={(event) => {
                setStatusFilter(event.target.value)
                setPageIndex(0)
              }}
            >
              <option value="all">All</option>
              {MONITORING_STATUS_OPTIONS.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </label>
          <label className="block w-full">
            <span className="mb-1.5 block text-xs font-medium text-slate-600">Page size</span>
            <select
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:ring-2 focus:ring-indigo-200"
              value={pageSize}
              onChange={(event) => {
                setPageSize(Number(event.target.value))
                setPageIndex(0)
              }}
            >
              {PAGE_SIZE_OPTIONS.map((size) => (
                <option key={size} value={size}>
                  {size} / page
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      <div className="mt-5 overflow-x-auto rounded-xl border border-slate-200">
        <table className="min-w-[860px] w-full border-collapse text-left text-sm">
          <thead className="bg-slate-50 text-xs font-semibold uppercase tracking-wide text-slate-600">
            <tr>
              <th className="px-4 py-3">
                <button
                  type="button"
                  className="inline-flex items-center gap-1 hover:text-slate-900"
                  onClick={() => toggleSort('userName')}
                >
                  User name {sortKey === 'userName' ? (sortDir === 'asc' ? '↑' : '↓') : ''}
                </button>
              </th>
              <th className="px-4 py-3">
                <button
                  type="button"
                  className="inline-flex items-center gap-1 hover:text-slate-900"
                  onClick={() => toggleSort('organization')}
                >
                  Organization{' '}
                  {sortKey === 'organization' ? (sortDir === 'asc' ? '↑' : '↓') : ''}
                </button>
              </th>
              <th className="px-4 py-3">
                <button
                  type="button"
                  className="inline-flex items-center gap-1 hover:text-slate-900"
                  onClick={() => toggleSort('apiUsage')}
                >
                  API usage {sortKey === 'apiUsage' ? (sortDir === 'asc' ? '↑' : '↓') : ''}
                </button>
              </th>
              <th className="px-4 py-3">
                <button
                  type="button"
                  className="inline-flex items-center gap-1 hover:text-slate-900"
                  onClick={() => toggleSort('status')}
                >
                  Status {sortKey === 'status' ? (sortDir === 'asc' ? '↑' : '↓') : ''}
                </button>
              </th>
              <th className="px-4 py-3">
                <button
                  type="button"
                  className="inline-flex items-center gap-1 hover:text-slate-900"
                  onClick={() => toggleSort('lastActive')}
                >
                  Last active {sortKey === 'lastActive' ? (sortDir === 'asc' ? '↑' : '↓') : ''}
                </button>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 bg-white">
            {pageRows.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-4 py-10">
                  <EmptyState
                    title="No rows match your filters"
                    description="Try clearing search or changing the status filter."
                  />
                </td>
              </tr>
            ) : (
              pageRows.map((row) => (
                <tr key={row.id} className="hover:bg-slate-50/80">
                  <td className="px-4 py-3 font-medium text-slate-900">{row.userName}</td>
                  <td className="px-4 py-3 text-slate-700">{row.organization}</td>
                  <td className="px-4 py-3 text-slate-700">{formatNumber(row.apiUsage)}</td>
                  <td className="px-4 py-3">
                    <Badge tone={statusTone(row.status)}>{row.status}</Badge>
                  </td>
                  <td className="px-4 py-3 text-slate-600">{formatDateTime(row.lastActive)}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-slate-500">
          Showing{' '}
          <span className="font-semibold text-slate-700">
            {processed.length === 0 ? 0 : safePageIndex * pageSize + 1}-
            {Math.min(processed.length, safePageIndex * pageSize + pageRows.length)}
          </span>{' '}
          of <span className="font-semibold text-slate-700">{processed.length}</span>
        </p>
        <div className="flex items-center gap-2">
          <Button
            type="button"
            variant="secondary"
            onClick={() => setPageIndex((p) => Math.max(0, p - 1))}
            disabled={safePageIndex === 0}
            leftIcon={<FiChevronLeft aria-hidden />}
          >
            Prev
          </Button>
          <span className="text-xs font-medium text-slate-600">
            Page <span className="text-slate-900">{safePageIndex + 1}</span> / {pageCount}
          </span>
          <Button
            type="button"
            variant="secondary"
            onClick={() => setPageIndex((p) => Math.min(pageCount - 1, p + 1))}
            disabled={safePageIndex >= pageCount - 1}
            leftIcon={<FiChevronRight aria-hidden />}
          >
            Next
          </Button>
        </div>
      </div>
    </Card>
  )
}
