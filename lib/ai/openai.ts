import OpenAI from 'openai'

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

export async function improveHypothesis(originalText: string) {
  const completion = await openai.chat.completions.create({
    model: 'gpt-4o',
    messages: [
      {
        role: 'system',
        content: `You are an expert in customer development methodology (Lean Startup, Jobs-to-be-Done).
Your task is to improve user hypotheses by making them:
1. Specific and measurable
2. Focused on a clear problem and solution
3. Testable through customer interviews

Respond with a JSON object containing:
- improved_text: The improved hypothesis
- framework: One of "lean_startup", "jtbd", or "problem_solution_fit"
- reasoning: Brief explanation of improvements made`
      },
      {
        role: 'user',
        content: `Original hypothesis: ${originalText}\n\nImprove this hypothesis according to CustDev best practices.`
      }
    ],
    response_format: { type: "json_object" },
    temperature: 0.7,
    max_tokens: 500,
  })

  const result = JSON.parse(completion.choices[0]?.message?.content || '{}')
  
  return {
    original_text: originalText,
    improved_text: result.improved_text,
    framework: result.framework,
    status: 'draft' as const,
  }
}

export async function generateQuestions(hypothesis: string, count: number = 10) {
  const completion = await openai.chat.completions.create({
    model: 'gpt-4o',
    messages: [
      {
        role: 'system',
        content: `You are an expert at creating customer development interview questions.
Generate ${count} questions that will help validate the given hypothesis.

Questions should:
1. Be open-ended (avoid yes/no when possible)
2. Explore the problem, current solutions, and willingness to pay
3. Follow the Mom Test principles (focus on past behavior, not opinions)
4. Mix different question types appropriately

Respond with a JSON object containing:
- questions: Array of question objects with:
  - question_text: The actual question
  - question_type: One of "text_short", "text_long", "multiple_choice", "scale", "yes_no"
  - order_index: Number from 0 to ${count - 1}
  - options: Array of strings (only for multiple_choice)`
      },
      {
        role: 'user',
        content: `Hypothesis: ${hypothesis}\n\nGenerate ${count} interview questions to validate this hypothesis.`
      }
    ],
    response_format: { type: "json_object" },
    temperature: 0.8,
    max_tokens: 1500,
  })

  const result = JSON.parse(completion.choices[0]?.message?.content || '{}')
  
  return result.questions || []
}
