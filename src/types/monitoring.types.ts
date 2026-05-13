export type MonitoringStatus = 'active' | 'warning' | 'blocked'

export interface MonitoringRecord {
  id: number
  userName: string
  organization: string
  apiUsage: number
  status: MonitoringStatus
  lastActive: string
}

export type MonitoringSortKey =
  | 'userName'
  | 'organization'
  | 'apiUsage'
  | 'status'
  | 'lastActive'

export type SortDirection = 'asc' | 'desc'
