import { useQuery } from '@tanstack/react-query'
import { apiClient } from '@/api/axios-instance'
import { API_ENDPOINTS } from '@/api/endpoints'
import type { DashboardSummary } from '@/types/dashboard.types'

async function fetchDashboardSummary(): Promise<DashboardSummary> {
  const { data } = await apiClient.get<DashboardSummary>(`${API_ENDPOINTS.summary}/1`)
  return data
}

export function useDashboardSummaryQuery(): ReturnType<typeof useQuery<DashboardSummary>> {
  return useQuery({
    queryKey: ['dashboardSummary'],
    queryFn: fetchDashboardSummary,
    staleTime: 60_000,
  })
}
