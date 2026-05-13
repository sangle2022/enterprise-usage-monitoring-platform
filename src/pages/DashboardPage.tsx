import { AIChatAssistant } from '@/components/ai/AIChatAssistant'
import { AIInsightsPanel } from '@/components/ai/AIInsightsPanel'
import { Card } from '@/components/common/Card'
import { ErrorState } from '@/components/common/ErrorState'
import { Skeleton } from '@/components/common/Skeleton'
import { RequestsLineChart } from '@/components/charts/RequestsLineChart'
import { StatusPieChart } from '@/components/charts/StatusPieChart'
import { UsageBarChart } from '@/components/charts/UsageBarChart'
import { DashboardMetrics } from '@/components/dashboard/DashboardMetrics'
import { Header } from '@/components/layout/Header'
import { MonitoringTable } from '@/components/tables/MonitoringTable'
import { useDashboardSummaryQuery } from '@/hooks/queries/useDashboardSummaryQuery'
import { useMonitoringRecordsQuery } from '@/hooks/queries/useMonitoringRecordsQuery'
import { useQueryClient } from '@tanstack/react-query'

export function DashboardPage(): React.ReactElement {
  const queryClient = useQueryClient()
  const summaryQuery = useDashboardSummaryQuery()
  const monitoringQuery = useMonitoringRecordsQuery()

  const isRefreshing = summaryQuery.isFetching || monitoringQuery.isFetching

  async function handleRefresh(): Promise<void> {
    await Promise.all([
      queryClient.invalidateQueries({ queryKey: ['dashboardSummary'] }),
      queryClient.invalidateQueries({ queryKey: ['monitoringRecords'] }),
    ])
  }

  return (
    <div className="pb-28 lg:pb-10">
      <Header
        title="Operations overview"
        subtitle="A frontend-first enterprise monitoring experience with mock APIs, charts, tables, and Gemini-assisted analysis."
        onRefresh={() => void handleRefresh()}
        isRefreshing={isRefreshing}
      />

      <div className="space-y-6 px-4 py-6 sm:px-6 lg:px-8">
        {summaryQuery.isError ? (
          <ErrorState
            title="Dashboard metrics unavailable"
            message="Unable to load summary data from json-server."
            onRetry={() => void summaryQuery.refetch()}
          />
        ) : null}

        <DashboardMetrics summary={summaryQuery.data} isLoading={summaryQuery.isLoading} />

        <div className="grid gap-4 xl:grid-cols-3">
          <Card title="API traffic (7d)" description="Normalized request volume trend.">
            {summaryQuery.isLoading ? (
              <Skeleton className="h-64 w-full" />
            ) : summaryQuery.data ? (
              <RequestsLineChart data={summaryQuery.data.requestsLine} />
            ) : (
              <Skeleton className="h-64 w-full" />
            )}
          </Card>
          <Card title="Top organizations" description="Relative share of API usage.">
            {summaryQuery.isLoading ? (
              <Skeleton className="h-64 w-full" />
            ) : summaryQuery.data ? (
              <UsageBarChart data={summaryQuery.data.orgUsageBars} />
            ) : (
              <Skeleton className="h-64 w-full" />
            )}
          </Card>
          <Card title="Fleet posture" description="Aggregated health distribution.">
            {summaryQuery.isLoading ? (
              <Skeleton className="h-64 w-full" />
            ) : summaryQuery.data ? (
              <StatusPieChart data={summaryQuery.data.statusSlices} />
            ) : (
              <Skeleton className="h-64 w-full" />
            )}
          </Card>
        </div>

        <div className="grid gap-4 xl:grid-cols-3">
          <div className="space-y-4 xl:col-span-2">
            <MonitoringTable
              rows={monitoringQuery.data}
              isLoading={monitoringQuery.isLoading}
              isError={monitoringQuery.isError}
              onRetry={() => void monitoringQuery.refetch()}
            />
          </div>
          <div className="space-y-4">
            <AIInsightsPanel
              summary={summaryQuery.data}
              monitoringSample={monitoringQuery.data}
            />
          </div>
        </div>
      </div>

      <AIChatAssistant />
    </div>
  )
}
