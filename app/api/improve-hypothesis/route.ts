import { NextRequest, NextResponse } from 'next/server'
import { improveHypothesis } from '@/lib/ai/openai'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { hypothesis } = body

    if (!hypothesis || typeof hypothesis !== 'string') {
      return NextResponse.json(
        { error: 'Hypothesis is required' },
        { status: 400 }
      )
    }

    if (hypothesis.length < 10) {
      return NextResponse.json(
        { error: 'Hypothesis must be at least 10 characters' },
        { status: 400 }
      )
    }

    const result = await improveHypothesis(hypothesis)

    return NextResponse.json(result)
  } catch (error) {
    console.error('Error improving hypothesis:', error)
    return NextResponse.json(
      { error: 'Failed to improve hypothesis' },
      { status: 500 }
    )
  }
}
