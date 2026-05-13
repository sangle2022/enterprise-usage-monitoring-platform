import { useQuery } from '@tanstack/react-query'
import { apiClient } from '@/api/axios-instance'
import { API_ENDPOINTS } from '@/api/endpoints'
import type { MonitoringRecord } from '@/types/monitoring.types'

async function fetchMonitoringRecords(): Promise<MonitoringRecord[]> {
  const { data } = await apiClient.get<MonitoringRecord[]>(
    API_ENDPOINTS.monitoringRecords,
  )
  return data
}

export function useMonitoringRecordsQuery(): ReturnType<
  typeof useQuery<MonitoringRecord[]>
> {
  return useQuery({
    queryKey: ['monitoringRecords'],
    queryFn: fetchMonitoringRecords,
    staleTime: 30_000,
  })
}
