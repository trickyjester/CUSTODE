import { NextRequest, NextResponse } from 'next/server'
import { generateQuestions } from '@/lib/ai/openai'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { hypothesis, count = 10 } = body

    if (!hypothesis || typeof hypothesis !== 'string') {
      return NextResponse.json(
        { error: 'Hypothesis is required' },
        { status: 400 }
      )
    }

    const questions = await generateQuestions(hypothesis, count)

    return NextResponse.json({ questions })
  } catch (error) {
    console.error('Error generating questions:', error)
    return NextResponse.json(
      { error: 'Failed to generate questions' },
      { status: 500 }
    )
  }
}
