import { useState } from 'react'
import { MathText } from '../../shared/math/MathText'
import type { ModuleId } from '../course/modules'
import { ReadingGuide } from '../course/ReadingGuide'
import { questions } from './questions'

export function PracticeView({ module, initialQuestionId, solved, onSolve }: {
  module: ModuleId
  initialQuestionId?: string
  solved: string[]
  onSolve: (id: string) => void
}) {
  const list = questions[module]
  const [index, setIndex] = useState(() => Math.max(0, list.findIndex(item => item.id === initialQuestionId)))
  const [answer, setAnswer] = useState<number>()
  const [draft, setDraft] = useState('')
  const [hint, setHint] = useState(false)
  const [revealed, setRevealed] = useState(false)
  const question = list[index]
  const choiceQuestion = 'options' in question ? question : undefined
  const correct = choiceQuestion !== undefined && answer === choiceQuestion.correct
  const solutionVisible = correct || revealed
  const alreadySolved = solved.includes(question.id)

  function goTo(next: number) {
    setIndex(next)
    setAnswer(undefined)
    setDraft('')
    setHint(false)
    setRevealed(false)
  }

  return (
    <section className="card reading">
      <div className="practice-header">
        <div className="quiz-status">Question {index + 1} of {list.length}{alreadySolved && ' · Solved'}</div>
        <label className="question-picker">
          Jump to question
          <select value={index} onChange={event => goTo(Number(event.currentTarget.value))}>
            {list.map((item, position) => (
              <option key={item.id} value={position}>{position + 1}. {item.skill}{solved.includes(item.id) ? ' ✓' : ''}</option>
            ))}
          </select>
        </label>
      </div>
      <h2 className="question-title"><MathText text={question.prompt} /></h2>
      {choiceQuestion ? <div className="options" role="group" aria-label="Answers">
        {choiceQuestion.options.map((option, choice) => (
          <button key={option} className="choice" aria-pressed={answer === choice} disabled={revealed}
            data-result={solutionVisible && choice === choiceQuestion.correct ? 'correct' : answer === choice ? 'wrong' : undefined}
            onClick={() => {
              setAnswer(choice)
              if (choice === choiceQuestion.correct) onSolve(question.id)
            }}>
            <MathText text={option} />
          </button>
        ))}
      </div> : (
        <label className="proof-draft">
          Your solution
          <textarea rows={4} value={draft} onChange={event => setDraft(event.currentTarget.value)} />
        </label>
      )}
      <p className="feedback" aria-live="polite">
        {correct ? 'Correct.' : revealed ? 'Answer revealed.' : answer !== undefined && 'Try again or use the hint.'}
      </p>
      {hint && <p className="muted"><MathText text={question.hint} /></p>}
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
          <div className="formula"><MathText text={'answer' in question ? question.answer : question.options[question.correct]} /></div>
          <ol>
            {question.steps.map(step => <li key={step}><MathText text={step} /></li>)}
          </ol>
          {!choiceQuestion && (
            <button type="button" className="action" disabled={alreadySolved} onClick={() => onSolve(question.id)}>
              {alreadySolved ? 'Marked as solved' : 'Mark as solved'}
            </button>
          )}
        </div>
      )}
      <ReadingGuide module={module} />
    </section>
  )
}
