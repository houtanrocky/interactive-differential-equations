export interface Question {
  id: string
  skill: string
  prompt: string
  options: string[]
  correct: number
  hint: string
  steps: string[]
}
