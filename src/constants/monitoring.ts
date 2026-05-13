import type { MonitoringStatus } from '@/types/monitoring.types'

export const MONITORING_STATUS_OPTIONS: MonitoringStatus[] = [
  'active',
  'warning',
  'blocked',
]

export const PAGE_SIZE_OPTIONS = [8, 12, 24] as const
