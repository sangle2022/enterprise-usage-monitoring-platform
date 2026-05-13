import type {
  GeminiGenerateRequest,
  GeminiGenerateResponse,
} from '@/types/gemini.types'

function getGeminiModel(): string {
  const fromEnv = import.meta.env.VITE_GEMINI_MODEL?.trim()
  return fromEnv && fromEnv.length > 0 ? fromEnv : 'gemini-2.0-flash'
}

function buildGenerateUrl(): string {
  const model = getGeminiModel()
  const path = `/v1beta/models/${model}:generateContent`
  if (import.meta.env.DEV) {
    return `/gemini-proxy${path}`
  }
  const key = import.meta.env.VITE_GEMINI_API_KEY ?? ''
  const query = key.length > 0 ? `?key=${encodeURIComponent(key)}` : ''
  return `https://generativelanguage.googleapis.com${path}${query}`
}

function extractText(payload: GeminiGenerateResponse): string {
  const part = payload.candidates?.[0]?.content?.parts?.[0]
  if (part?.text) {
    return part.text.trim()
  }
  if (payload.error?.message) {
    return `Gemini error: ${payload.error.message}`
  }
  return 'No response text returned from the model.'
}

function hasGeminiApiKey(): boolean {
  return (import.meta.env.VITE_GEMINI_API_KEY ?? '').trim().length > 0
}

function buildHttpErrorMessage(status: number, apiMessage: string | undefined): string {
  if (status === 403) {
    const base =
      apiMessage && apiMessage.length > 0
        ? apiMessage
        : 'Request was rejected (403 Forbidden).'
    return [
      base,
      'Common causes: missing or invalid VITE_GEMINI_API_KEY, Generative Language API not enabled for the key’s project, or API key “Application restrictions” blocking this usage.',
      'Fix: set the key in `.env`, enable “Generative Language API” in Google Cloud / AI Studio, use “Don’t restrict key” (dev only) or correct restrictions, then restart `npm run dev` / `npm run dev:all`.',
      'If the model is unavailable for your key, try `VITE_GEMINI_MODEL=gemini-1.5-flash` in `.env`.',
    ].join(' ')
  }
  if (status === 400 || status === 404) {
    return (
      (apiMessage && apiMessage.length > 0 ? apiMessage : `Gemini request failed (${status}).`) +
      ' Check `VITE_GEMINI_MODEL` matches a model your project can call.'
    )
  }
  return apiMessage && apiMessage.length > 0 ? apiMessage : `Gemini request failed (${status}).`
}

export async function executeGeminiGenerate(
  body: GeminiGenerateRequest,
): Promise<string> {
  if (!import.meta.env.DEV && !hasGeminiApiKey()) {
    throw new Error(
      'Missing VITE_GEMINI_API_KEY. Add it to your .env file for production builds.',
    )
  }
  if (import.meta.env.DEV && !hasGeminiApiKey()) {
    throw new Error(
      'Missing VITE_GEMINI_API_KEY. The Vite proxy cannot add a key for Google. Create `.env` from `.env.example`, set your key, and restart the dev server.',
    )
  }
  const url = buildGenerateUrl()
  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(body),
  })
  const rawText = await response.text()
  let payload: GeminiGenerateResponse = {}
  if (rawText.length > 0) {
    try {
      payload = JSON.parse(rawText) as GeminiGenerateResponse
    } catch {
      throw new Error(
        `Gemini returned a non-JSON response (${response.status}): ${rawText.slice(0, 240)}`,
      )
    }
  }
  if (!response.ok) {
    const apiMessage = payload.error?.message
    throw new Error(buildHttpErrorMessage(response.status, apiMessage))
  }
  return extractText(payload)
}
