import { useState } from 'react'
import type { ModuleId } from '../course/modules'

interface Question {
  prompt: string
  options: string[]
  correct: number
  hint: string
  explanation: string
}

export const questions: Record<ModuleId, Question[]> = {
  first: [
    { prompt: 'Which integrating factor works for y′ + 3ty = 6t?', options: ['e^(3t)', 'e^(3t²/2)', '3t'], correct: 1, hint: 'First integrate the coefficient multiplying y.', explanation: 'The antiderivative of 3t is 3t²/2. Exponentiating gives μ = e^(3t²/2).' },
    { prompt: 'Solve y′ + 2y = 6 with y(0) = 5.', options: ['3 + 5e^(−2t)', '5 − 2e^(−2t)', '3 + 2e^(−2t)'], correct: 2, hint: 'Find the equilibrium, then use y(0) to fix the transient.', explanation: 'The constant solution is 3 and the transient is Ce^(−2t). At t = 0, C = 5 − 3 = 2.' },
    { prompt: 'For y′ − y = −2, y(0) = 3, what does the solution do?', options: ['It grows away from y = 2.', 'It decays toward y = 2.', 'It stays at y = 3.'], correct: 0, hint: 'Write the slope as y′ = y − 2.', explanation: 'Above 2 the slope is positive and increases as y grows. The solution is y = 2 + e^t.' },
  ],
  second: [
    { prompt: 'Find the form of the general solution of y″ + 6y′ + 9y = 0.', options: ['C e^(−3t) + D e^(3t)', '(C + Dt)e^(−3t)', 'e^(−3t)[C cos(3t) + D sin(3t)]'], correct: 1, hint: 'The characteristic polynomial factors as (r + 3)².', explanation: 'The repeated root is −3. The second independent solution is t e^(−3t).' },
    { prompt: 'Solve y″ + 4y = 0 with y(0) = 0 and y′(0) = 6.', options: ['6 sin(2t)', '3 cos(2t)', '3 sin(2t)'], correct: 2, hint: 'Differentiating sin(2t) introduces a factor of 2.', explanation: 'The displacement kills the cosine term. The sine coefficient must be 3 to give slope 6 at t = 0.' },
    { prompt: 'What constant particular solution works for y″ + 2y′ + 4y = 12?', options: ['y = 3', 'y = 6', 'y = 12'], correct: 0, hint: 'Both derivatives of a constant vanish.', explanation: 'Substitution leaves 4y = 12. This constant can be added to any solution of the homogeneous equation.' },
  ],
  laplace: [
    { prompt: 'What is ℒ{y′} if y(0) = 4?', options: ['sY(s) + 4', 'Y(s)/s − 4', 'sY(s) − 4'], correct: 2, hint: 'The lower endpoint in integration by parts contributes the initial value.', explanation: 'The derivative rule is ℒ{y′} = sY(s) − y(0), so the constant enters with a minus sign.' },
    { prompt: 'What is the inverse Laplace transform of e^(−2s)/(s + 3)?', options: ['u(t − 2)e^(−3(t − 2))', 'u(t − 3)e^(−2(t − 3))', 'e^(−3t)'], correct: 0, hint: 'Read the delay from the coefficient multiplying s in the exponential.', explanation: 'The rational factor corresponds to e^(−3t). The delay is 2, so the step starts at 2 and the exponential uses t − 2.' },
    { prompt: 'Solve y′ + y = 2 with y(0) = 0. What is Y(s)?', options: ['2/(s + 1)', '2/[s(s + 1)]', '2s/(s + 1)'], correct: 1, hint: 'The transform of the constant input 2 is 2/s.', explanation: 'With zero initial value the left side becomes (s + 1)Y. Divide 2/s by s + 1.' },
  ],
}

export const questionIds = Object.entries(questions).flatMap(([module, list]) => list.map((_, index) => module + '-' + index))

export function PracticeView({ module, solved, onSolve }: {
  module: ModuleId
  solved: string[]
  onSolve: (id: string) => void
}) {
  const list = questions[module]
  const [index, setIndex] = useState(0)
  const [answer, setAnswer] = useState<number>()
  const [hint, setHint] = useState(false)
  const question = list[index]
  const id = module + '-' + index

  function goTo(next: number) {
    setIndex(next)
    setAnswer(undefined)
    setHint(false)
  }

  return (
    <section className="card reading">
      <div className="quiz-status">Question {index + 1} of {list.length}{solved.includes(id) && ' · Solved'}</div>
      <h2 className="question-title">{question.prompt}</h2>
      <div className="options" role="group" aria-label="Answers">
        {question.options.map((option, choice) => (
          <button key={option} className="choice" aria-pressed={answer === choice} data-result={answer === choice ? choice === question.correct ? 'correct' : 'wrong' : undefined} onClick={() => {
            setAnswer(choice)
            if (choice === question.correct) onSolve(id)
          }}>{option}</button>
        ))}
      </div>
      <p className="feedback" aria-live="polite">
        {answer === question.correct ? 'Correct. ' + question.explanation : answer !== undefined && 'Try again. ' + question.hint}
      </p>
      {hint && <p className="muted">{question.hint}</p>}
      <div className="quiz-nav">
        <button className="action" disabled={index === 0} onClick={() => goTo(index - 1)}>Previous</button>
        <button className="action" aria-expanded={hint} onClick={() => setHint(current => !current)}>{hint ? 'Hide hint' : 'Show hint'}</button>
        <button className="action" disabled={index === list.length - 1} onClick={() => goTo(index + 1)}>Next question</button>
      </div>
    </section>
  )
}
