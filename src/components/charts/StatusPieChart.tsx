import type { ChartPoint } from '@/types/dashboard.types'
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts'

interface StatusPieChartProps {
  readonly data: ChartPoint[]
}

const COLORS = ['#22c55e', '#f59e0b', '#ef4444', '#6366f1', '#0ea5e9']

export function StatusPieChart(props: StatusPieChartProps): React.ReactElement {
  const { data } = props
  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            innerRadius={56}
            outerRadius={84}
            paddingAngle={3}
            stroke="#ffffff"
            strokeWidth={2}
          >
            {data.map((entry, index) => (
              <Cell
                key={`${entry.name}-${index}`}
                fill={COLORS[index % COLORS.length] ?? '#94a3b8'}
              />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{
              borderRadius: 12,
              border: '1px solid #e2e8f0',
              fontSize: 12,
            }}
            formatter={(value, _name, item) => {
              const numeric = typeof value === 'number' ? value : Number(value)
              const payload = item.payload as ChartPoint | undefined
              const label = payload?.name ?? 'Segment'
              if (!Number.isFinite(numeric)) {
                return ['', label]
              }
              return [`${numeric}%`, label]
            }}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  )
}
