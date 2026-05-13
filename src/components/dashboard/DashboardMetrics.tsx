import { MetricCard } from '@/components/dashboard/MetricCard'
import { Skeleton } from '@/components/common/Skeleton'
import { formatCompactNumber, formatNumber } from '@/utils/format'
import type { DashboardSummary } from '@/types/dashboard.types'
import { FiActivity, FiAlertTriangle, FiCpu, FiServer, FiUsers, FiZap } from 'react-icons/fi'

interface DashboardMetricsProps {
  readonly summary: DashboardSummary | undefined
  readonly isLoading: boolean
}

export function DashboardMetrics(props: DashboardMetricsProps): React.ReactElement {
  const { summary, isLoading } = props
  if (isLoading || !summary) {
    return (
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-6">
        {Array.from({ length: 6 }).map((_, index) => (
          <Skeleton key={index} className="h-[118px] w-full" />
        ))}
      </div>
    )
  }
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-6">
      <MetricCard
        label="Total users"
        value={formatCompactNumber(summary.totalUsers)}
        hint="Provisioned identities"
        icon={FiUsers}
      />
      <MetricCard
        label="Active sessions"
        value={formatCompactNumber(summary.activeSessions)}
        hint="Last 15 minutes"
        icon={FiActivity}
      />
      <MetricCard
        label="API requests (24h)"
        value={formatCompactNumber(summary.apiRequests24h)}
        hint="Across all tenants"
        icon={FiZap}
      />
      <MetricCard
        label="Error logs (24h)"
        value={formatCompactNumber(summary.errorLogs24h)}
        hint="5xx + client faults"
        icon={FiAlertTriangle}
      />
      <MetricCard
        label="System health"
        value={`${formatNumber(summary.systemHealthPercent)}%`}
        hint="Synthetic + real probes"
        icon={FiServer}
      />
      <MetricCard
        label="Memory usage"
        value={`${formatNumber(summary.memoryUsagePercent)}%`}
        hint="Aggregated fleet average"
        icon={FiCpu}
      />
    </div>
  )
}
