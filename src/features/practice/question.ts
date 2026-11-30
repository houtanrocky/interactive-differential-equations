interface QuestionPrompt {
  id: string
  skill: string
  prompt: string
  hint: string
  steps: string[]
}

export interface ChoiceQuestion extends QuestionPrompt {
  options: string[]
  correct: number
}

export interface WrittenQuestion extends QuestionPrompt {
  answer: string
}

export type Question = ChoiceQuestion | WrittenQuestion
