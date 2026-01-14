'use client'

import { useState } from 'react'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Textarea } from '@/components/ui/Textarea'
import { Sparkles, CheckCircle2, Loader2 } from 'lucide-react'
import type { Hypothesis, Question } from '@/types/Survey.types'

export default function HypothesisBuilder() {
  const [hypothesis, setHypothesis] = useState('')
  const [improvedHypothesis, setImprovedHypothesis] = useState<Hypothesis | null>(null)
  const [questions, setQuestions] = useState<Question[]>([])
  const [isLoadingHypothesis, setIsLoadingHypothesis] = useState(false)
  const [isLoadingQuestions, setIsLoadingQuestions] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleImproveHypothesis = async () => {
    if (!hypothesis.trim()) {
      setError('Please enter a hypothesis first')
      return
    }

    setIsLoadingHypothesis(true)
    setError(null)

    try {
      const response = await fetch('/api/improve-hypothesis', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ hypothesis }),
      })

      if (!response.ok) {
        throw new Error('Failed to improve hypothesis')
      }

      const data = await response.json()
      setImprovedHypothesis(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong')
    } finally {
      setIsLoadingHypothesis(false)
    }
  }

  const handleGenerateQuestions = async () => {
    if (!improvedHypothesis?.improved_text) {
      setError('Please improve your hypothesis first')
      return
    }

    setIsLoadingQuestions(true)
    setError(null)

    try {
      const response = await fetch('/api/generate-questions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          hypothesis: improvedHypothesis.improved_text 
        }),
      })

      if (!response.ok) {
        throw new Error('Failed to generate questions')
      }

      const data = await response.json()
      setQuestions(data.questions)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong')
    } finally {
      setIsLoadingQuestions(false)
    }
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Step 1: Enter Hypothesis */}
      <Card>
        <CardHeader>
          <CardTitle>Step 1: Your Hypothesis</CardTitle>
          <CardDescription>
            Enter your initial hypothesis or idea that you want to validate
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Textarea
            placeholder="Example: I believe that product managers at tech startups need a faster way to conduct customer development interviews..."
            rows={4}
            value={hypothesis}
            onChange={(e) => setHypothesis(e.target.value)}
          />
          <Button
            variant="ai"
            onClick={handleImproveHypothesis}
            disabled={isLoadingHypothesis || !hypothesis.trim()}
          >
            {isLoadingHypothesis ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Improving...
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                Improve with AI
              </>
            )}
          </Button>
        </CardContent>
      </Card>

      {/* Step 2: Improved Hypothesis */}
      {improvedHypothesis && (
        <Card className="border-aurora-green-200 bg-gradient-to-br from-white to-aurora-green-50">
          <CardHeader>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-6 h-6 text-aurora-green-500" />
              <CardTitle>Improved Hypothesis</CardTitle>
            </div>
            <CardDescription>
              Framework: {improvedHypothesis.framework?.replace('_', ' ').toUpperCase()}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="bg-white p-4 rounded-lg border border-aurora-green-200">
              <p className="text-gray-900 leading-relaxed">
                {improvedHypothesis.improved_text}
              </p>
            </div>
            <Button
              variant="primary"
              onClick={handleGenerateQuestions}
              disabled={isLoadingQuestions}
            >
              {isLoadingQuestions ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Generating Questions...
                </>
              ) : (
                'Generate 10 Questions'
              )}
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Step 3: Generated Questions */}
      {questions.length > 0 && (
        <Card className="border-aurora-blue-200 bg-gradient-to-br from-white to-aurora-blue-50">
          <CardHeader>
            <CardTitle>Generated Questions ({questions.length})</CardTitle>
            <CardDescription>
              AI-generated questions to validate your hypothesis
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {questions.map((q, index) => (
                <div
                  key={index}
                  className="bg-white p-4 rounded-lg border border-gray-200 hover:border-aurora-blue-300 transition-colors"
                >
                  <div className="flex gap-3">
                    <div className="flex-shrink-0 w-8 h-8 bg-aurora-blue-100 rounded-full flex items-center justify-center">
                      <span className="text-aurora-blue-700 font-semibold text-sm">
                        {index + 1}
                      </span>
                    </div>
                    <div className="flex-1">
                      <p className="text-gray-900 font-medium mb-1">
                        {q.question_text}
                      </p>
                      <p className="text-xs text-gray-500">
                        Type: {q.question_type.replace('_', ' ')}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Error Display */}
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <p className="text-red-700">{error}</p>
        </div>
      )}
    </div>
  )
}
