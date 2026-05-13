import { useQuery } from '@tanstack/react-query'
import { apiClient } from '@/api/axios-instance'
import { API_ENDPOINTS } from '@/api/endpoints'
import type { RecentActivityItem } from '@/types/dashboard.types'

async function fetchRecentActivity(): Promise<RecentActivityItem[]> {
  const { data } = await apiClient.get<RecentActivityItem[]>(
    API_ENDPOINTS.recentActivity,
  )
  return data
}

export function useRecentActivityQuery(): ReturnType<
  typeof useQuery<RecentActivityItem[]>
> {
  return useQuery({
    queryKey: ['recentActivity'],
    queryFn: fetchRecentActivity,
    staleTime: 60_000,
  })
}
