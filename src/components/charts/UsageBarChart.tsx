import type { ChartPoint } from '@/types/dashboard.types'
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'

interface UsageBarChartProps {
  readonly data: ChartPoint[]
}

export function UsageBarChart(props: UsageBarChartProps): React.ReactElement {
  const { data } = props
  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ left: 0, right: 8, top: 8, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
          <XAxis dataKey="name" tick={{ fill: '#64748b', fontSize: 12 }} axisLine={false} />
          <YAxis
            tick={{ fill: '#64748b', fontSize: 12 }}
            tickFormatter={(value: number) => `${value}%`}
            axisLine={false}
          />
          <Tooltip
            cursor={{ fill: '#eef2ff' }}
            contentStyle={{
              borderRadius: 12,
              border: '1px solid #e2e8f0',
              fontSize: 12,
            }}
            formatter={(value) => {
              const numeric = typeof value === 'number' ? value : Number(value)
              if (!Number.isFinite(numeric)) {
                return ['', 'Share']
              }
              return [`${numeric}%`, 'Share']
            }}
          />
          <Bar dataKey="value" fill="#6366f1" radius={[8, 8, 0, 0]} maxBarSize={36} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
