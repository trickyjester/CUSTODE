export interface Hypothesis {
  id?: string
  original_text: string
  improved_text?: string
  framework?: 'lean_startup' | 'jtbd' | 'problem_solution_fit'
  status?: 'draft' | 'testing' | 'validated' | 'rejected'
  created_at?: string
}

export interface Question {
  id?: string
  question_text: string
  question_type: 'text_short' | 'text_long' | 'multiple_choice' | 'scale' | 'yes_no'
  options?: string[]
  order_index: number
}

export interface Survey {
  id?: string
  hypothesis_id?: string
  title: string
  questions: Question[]
  status?: 'draft' | 'active' | 'closed'
  created_at?: string
}
