import { Button } from '@/components/common/Button'
import { Card } from '@/components/common/Card'
import { ErrorState } from '@/components/common/ErrorState'
import { Skeleton } from '@/components/common/Skeleton'
import { executeGeminiGenerate } from '@/services/gemini.service'
import type { DashboardSummary } from '@/types/dashboard.types'
import type { MonitoringRecord } from '@/types/monitoring.types'
import { useMutation } from '@tanstack/react-query'
import { FiCpu } from 'react-icons/fi'

interface AIInsightsPanelProps {
  readonly summary: DashboardSummary | undefined
  readonly monitoringSample: MonitoringRecord[] | undefined
}

export function AIInsightsPanel(props: AIInsightsPanelProps): React.ReactElement {
  const { summary, monitoringSample } = props
  const mutation = useMutation({
    mutationFn: async (): Promise<string> => {
      const payload = {
        summary,
        sample: (monitoringSample ?? []).slice(0, 8),
      }
      const prompt = [
        'You are an enterprise observability analyst.',
        'Given the JSON monitoring snapshot, respond with clear sections:',
        '1) Usage summary (bullet points)',
        '2) Anomaly detection (bullet points; if none, say what looks healthy)',
        '3) Recommendations (bullet points)',
        'Keep it concise and actionable. Avoid markdown code fences.',
        '',
        'DATA:',
        JSON.stringify(payload),
      ].join('\n')
      return executeGeminiGenerate({
        contents: [{ role: 'user', parts: [{ text: prompt }] }],
        generationConfig: { temperature: 0.35, maxOutputTokens: 900 },
      })
    },
  })

  return (
    <Card
      title="AI insights"
      description="Gemini analyzes mock telemetry to summarize risk and next steps."
      actions={
        <Button
          type="button"
          variant="primary"
          leftIcon={<FiCpu aria-hidden />}
          isLoading={mutation.isPending}
          onClick={() => mutation.mutate()}
          disabled={!summary || !monitoringSample}
        >
          Generate AI insights
        </Button>
      }
    >
      {!summary || !monitoringSample ? (
        <Skeleton className="h-28 w-full" />
      ) : null}

      {mutation.isError ? (
        <div className="mt-4 min-w-0 max-w-full">
          <ErrorState
            title="AI generation failed"
            message={
              mutation.error instanceof Error
                ? mutation.error.message
                : 'Unexpected error while calling Gemini.'
            }
            onRetry={() => mutation.mutate()}
          />
        </div>
      ) : null}

      {mutation.isPending ? (
        <div className="mt-4 space-y-2">
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-3/4" />
        </div>
      ) : null}

      {mutation.data ? (
        <div className="mt-4 rounded-xl border border-indigo-100 bg-gradient-to-b from-white to-indigo-50/40 p-4 ring-1 ring-indigo-100">
          <p className="text-[11px] font-semibold uppercase tracking-wide text-indigo-700">
            Model output
          </p>
          <pre className="mt-3 max-w-full whitespace-pre-wrap break-words font-sans text-xs leading-relaxed text-slate-800 [overflow-wrap:anywhere]">
            {mutation.data}
          </pre>
        </div>
      ) : null}

      {!mutation.data && !mutation.isPending && !mutation.isError ? (
        <p className="text-xs text-slate-500">
          Tip: this uses your Gemini key via the Vite dev proxy (see README). In production,
          route AI calls through a backend proxy.
        </p>
      ) : null}
    </Card>
  )
}
