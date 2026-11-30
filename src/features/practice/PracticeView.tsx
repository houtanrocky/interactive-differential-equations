import { useState } from 'react'
import type { ModuleId } from '../course/modules'
import { ReadingGuide } from '../course/ReadingGuide'
import { questions } from './questions'

export function PracticeView({ module, solved, onSolve }: {
  module: ModuleId
  solved: string[]
  onSolve: (id: string) => void
}) {
  const list = questions[module]
  const [index, setIndex] = useState(0)
  const [answer, setAnswer] = useState<number>()
  const [hint, setHint] = useState(false)
  const [revealed, setRevealed] = useState(false)
  const question = list[index]
  const correct = answer === question.correct
  const solutionVisible = correct || revealed

  function goTo(next: number) {
    setIndex(next)
    setAnswer(undefined)
    setHint(false)
    setRevealed(false)
  }

  return (
    <section className="card reading">
      <div className="practice-header">
        <div className="quiz-status">Question {index + 1} of {list.length}{solved.includes(question.id) && ' · Solved'}</div>
        <label className="question-picker">
          Jump to question
          <select value={index} onChange={event => goTo(Number(event.currentTarget.value))}>
            {list.map((item, position) => (
              <option key={item.id} value={position}>{position + 1}. {item.skill}{solved.includes(item.id) ? ' ✓' : ''}</option>
            ))}
          </select>
        </label>
      </div>
      <h2 className="question-title">{question.prompt}</h2>
      <div className="options" role="group" aria-label="Answers">
        {question.options.map((option, choice) => (
          <button key={option} className="choice" aria-pressed={answer === choice} disabled={revealed}
            data-result={solutionVisible && choice === question.correct ? 'correct' : answer === choice ? 'wrong' : undefined}
            onClick={() => {
              setAnswer(choice)
              if (choice === question.correct) onSolve(question.id)
            }}>
            {option}
          </button>
        ))}
      </div>
      <p className="feedback" aria-live="polite">
        {correct ? 'Correct.' : revealed ? 'Answer revealed.' : answer !== undefined && 'Try again or use the hint.'}
      </p>
      {hint && <p className="muted">{question.hint}</p>}
      <div className="quiz-nav">
        <button className="action" disabled={index === 0} onClick={() => goTo(index - 1)}>Previous</button>
        <button className="action" aria-expanded={hint} onClick={() => setHint(current => !current)}>{hint ? 'Hide hint' : 'Show hint'}</button>
        <button className="action" aria-expanded={solutionVisible} disabled={correct} onClick={() => {
          setAnswer(undefined)
          setRevealed(current => !current)
        }}>{correct ? 'Answer shown' : revealed ? 'Hide answer' : 'Show answer'}</button>
        <button className="action" disabled={index === list.length - 1} onClick={() => goTo(index + 1)}>Next question</button>
      </div>
      {solutionVisible && (
        <div className="worked-answer">
          <h3>Worked answer</h3>
          <code className="formula">{question.options[question.correct]}</code>
          <ol>
            {question.steps.map(step => <li key={step}>{step}</li>)}
          </ol>
        </div>
      )}
      <ReadingGuide module={module} />
    </section>
  )
}
