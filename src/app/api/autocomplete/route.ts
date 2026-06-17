import { GoogleGenAI } from '@google/genai'
import { NextResponse } from 'next/server'

const SYSTEM_PROMPT =
  'You are a helpful writing assistant. The user is writing a personal diary entry. Complete their sentence or thought naturally and concisely. Return only the completion text, nothing else.'

const MODELS = ['gemini-2.0-flash-lite', 'gemini-2.0-flash', 'gemini-2.5-flash-lite'] as const

export async function POST(request: Request) {
  try {
    const apiKey = process.env.GEMINI_API_KEY
    console.log('GEMINI_API_KEY present:', !!apiKey)
    console.log('GEMINI_API_KEY length:', apiKey?.length)

    if (!apiKey) {
      return NextResponse.json({ suggestion: '' })
    }

    const body = await request.json().catch(() => null)
    const text = typeof body?.text === 'string' ? body.text : ''

    if (!text.trim()) {
      return NextResponse.json({ suggestion: '' })
    }

    const ai = new GoogleGenAI({ apiKey })
    let suggestion = ''

    for (const model of MODELS) {
      try {
        const response = await ai.models.generateContent({
          model,
          contents: text,
          config: {
            systemInstruction: SYSTEM_PROMPT,
            maxOutputTokens: 40,
            temperature: 0.6,
          },
        })

        console.log(`Model ${model} response:`, response.text)
        suggestion = (response.text ?? '').trim().replace(/^["']|["']$/g, '')
        if (suggestion) break
      } catch (err) {
        console.error(`Model ${model} failed:`, err)
        continue
      }
    }

    console.log('Final suggestion:', suggestion)
    return NextResponse.json({ suggestion })
  } catch (err) {
    console.error('Top level error:', err)
    return NextResponse.json({ suggestion: '' })
  }
}