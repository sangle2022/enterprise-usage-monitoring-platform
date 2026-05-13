export interface ChartPoint {
  name: string
  value: number
}

export interface DashboardSummary {
  id: number
  totalUsers: number
  activeSessions: number
  apiRequests24h: number
  errorLogs24h: number
  systemHealthPercent: number
  memoryUsagePercent: number
  requestsLine: ChartPoint[]
  orgUsageBars: ChartPoint[]
  statusSlices: ChartPoint[]
}

export interface RecentActivityItem {
  id: number
  title: string
  detail: string
  time: string
  variant: 'info' | 'success' | 'warning' | 'error'
}
