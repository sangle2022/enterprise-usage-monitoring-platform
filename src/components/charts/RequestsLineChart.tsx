import type { ChartPoint } from '@/types/dashboard.types'
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'

interface RequestsLineChartProps {
  readonly data: ChartPoint[]
}

export function RequestsLineChart(props: RequestsLineChartProps): React.ReactElement {
  const { data } = props
  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ left: 0, right: 8, top: 8, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
          <XAxis dataKey="name" tick={{ fill: '#64748b', fontSize: 12 }} axisLine={false} />
          <YAxis
            tick={{ fill: '#64748b', fontSize: 12 }}
            tickFormatter={(value: number) => `${Math.round(value / 1_000_000)}M`}
            axisLine={false}
          />
          <Tooltip
            cursor={{ stroke: '#c7d2fe' }}
            contentStyle={{
              borderRadius: 12,
              border: '1px solid #e2e8f0',
              fontSize: 12,
            }}
            formatter={(value) => {
              const numeric = typeof value === 'number' ? value : Number(value)
              if (!Number.isFinite(numeric)) {
                return ['', 'Requests']
              }
              return [formatCompact(numeric), 'Requests']
            }}
          />
          <Line
            type="monotone"
            dataKey="value"
            stroke="#4f46e5"
            strokeWidth={2}
            dot={{ r: 3, strokeWidth: 2, fill: '#eef2ff' }}
            activeDot={{ r: 5 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}

function formatCompact(value: number): string {
  return new Intl.NumberFormat('en-US', {
    notation: 'compact',
    compactDisplay: 'short',
    maximumFractionDigits: 1,
  }).format(value)
}
