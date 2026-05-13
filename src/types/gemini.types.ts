export interface GeminiContentPart {
  text: string
}

export interface GeminiContent {
  role: 'user' | 'model'
  parts: GeminiContentPart[]
}

export interface GeminiGenerateRequest {
  contents: GeminiContent[]
  generationConfig?: {
    temperature?: number
    maxOutputTokens?: number
  }
}

export interface GeminiCandidate {
  content?: {
    parts?: GeminiContentPart[]
  }
}

export interface GeminiGenerateResponse {
  candidates?: GeminiCandidate[]
  error?: {
    message: string
    code?: number
  }
}
