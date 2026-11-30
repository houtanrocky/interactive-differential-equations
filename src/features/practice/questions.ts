import type { ModuleId } from '../course/modules'
import { basisQuestions } from './basisQuestions'
import { firstQuestions } from './firstQuestions'
import { laplaceQuestions } from './laplaceQuestions'
import type { Question } from './question'
import { secondQuestions } from './secondQuestions'

export const questions: Record<ModuleId, Question[]> = {
  first: firstQuestions,
  second: [...secondQuestions, ...basisQuestions],
  laplace: laplaceQuestions,
}
export const questionIds = Object.values(questions).flatMap(list => list.map(question => question.id))
