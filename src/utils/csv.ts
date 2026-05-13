import type { MonitoringRecord } from '@/types/monitoring.types'

export function buildMonitoringCsv(rows: MonitoringRecord[]): string {
  const header = ['User Name', 'Organization', 'API Usage', 'Status', 'Last Active']
  const lines = rows.map((row) =>
    [
      escapeCsvField(row.userName),
      escapeCsvField(row.organization),
      String(row.apiUsage),
      row.status,
      escapeCsvField(row.lastActive),
    ].join(','),
  )
  return [header.join(','), ...lines].join('\n')
}

function escapeCsvField(value: string): string {
  if (value.includes(',') || value.includes('"') || value.includes('\n')) {
    return `"${value.replace(/"/g, '""')}"`
  }
  return value
}

export function downloadTextFile(filename: string, content: string): void {
  const blob = new Blob([content], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const anchor = document.createElement('a')
  anchor.href = url
  anchor.download = filename
  anchor.click()
  URL.revokeObjectURL(url)
}
