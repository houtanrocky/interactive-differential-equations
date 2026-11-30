import { useEffect, useState } from 'react'
import { ExploreView } from '../explore/ExploreView'
import { LessonView } from '../learn/LessonView'
import { PracticeView } from '../practice/PracticeView'
import { questionIds } from '../practice/questions'
import { moduleIds, modules, type ModuleId } from './modules'

const views = [
  { id: 'explore', label: 'Explore', icon: '⌁' },
  { id: 'learn', label: 'Learn', icon: '▤' },
  { id: 'practice', label: 'Practice', icon: '◎' },
] as const
const progressKey = 'fieldwork-practice-v1'

function readRoute() {
  const [module, view, question] = window.location.hash.slice(1).split('/')
  return {
    module: moduleIds.find(id => id === module) ?? 'first',
    view: views.find(item => item.id === view)?.id ?? 'explore',
    question,
  }
}

function readProgress(): string[] {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(progressKey) ?? '[]')
    return Array.isArray(saved) ? questionIds.filter(id => saved.includes(id)) : []
  } catch {
    return []
  }
}

export function Course() {
  const [route, setRoute] = useState(readRoute)
  const [solved, setSolved] = useState(readProgress)
  const [saveAvailable, setSaveAvailable] = useState(true)
  const current = modules[route.module]

  useEffect(() => {
    const update = () => {
      if (window.location.hash !== '#workspace') setRoute(readRoute())
    }
    window.addEventListener('hashchange', update)
    return () => window.removeEventListener('hashchange', update)
  }, [])

  useEffect(() => {
    document.title = current.heading + ' · Fieldwork'
  }, [current])

  useEffect(() => {
    try {
      localStorage.setItem(progressKey, JSON.stringify(solved))
    } catch {
      setSaveAvailable(false)
    }
  }, [solved])

  function recordSolved(id: string) {
    setSolved(current => current.includes(id) ? current : [...current, id])
  }

  return (
    <>
      <a className="skip" href="#workspace">Skip to lesson</a>
      <div className="shell">
        <aside className="sidebar">
          <a className="brand" href="#first/explore"><span className="brand-icon" aria-hidden="true">∿</span><span>Fieldwork<small>DIFFERENTIAL EQUATIONS</small></span></a>
          <nav aria-label="Course modules">
            <p className="eyebrow nav-label">Course modules</p>
            {moduleIds.map((id: ModuleId) => (
              <a className="module" key={id} href={'#' + id + '/explore'} aria-current={route.module === id ? 'location' : undefined}>
                <span className="module-icon" aria-hidden="true">{modules[id].symbol}</span>
                <span>{modules[id].title}<small>{modules[id].subtitle}</small></span><i aria-hidden="true" />
              </a>
            ))}
          </nav>
          <div className="progress-block">
            <div className="progress-heading"><span>Practice progress</span><strong aria-live="polite">{solved.length} / {questionIds.length}</strong></div>
            <progress value={solved.length} max={questionIds.length} aria-label="Practice questions solved" />
            <small>{saveAvailable ? 'Saved in this browser' : 'Saved for this visit'}</small>
          </div>
        </aside>
        <main id="workspace" tabIndex={-1}>
          <div className="topbar"><span><span className="top-muted">Course</span><span aria-hidden="true" className="slash">/</span>{current.title}</span><span className="lab-label"><i aria-hidden="true" /> Interactive lab</span></div>
          <div className="content">
            <header className="intro">
              <div className="eyebrow topic">{current.topic}</div>
              <h1>{current.heading}</h1>
              <p>{current.description}</p>
            </header>
            <nav className="tabs" aria-label="Lesson views">
              {views.map(view => (
                <a key={view.id} href={'#' + route.module + '/' + view.id} aria-current={route.view === view.id ? 'page' : undefined}>
                  <span aria-hidden="true">{view.icon}</span> {view.label}
                </a>
              ))}
            </nav>
            {route.view === 'explore' && <ExploreView key={route.module} module={route.module} />}
            {route.view === 'learn' && <LessonView key={route.module} module={route.module} />}
            {route.view === 'practice' && (
              <PracticeView key={route.module + '/' + (route.question ?? '')} module={route.module}
                initialQuestionId={route.question} solved={solved} onSolve={recordSolved} />
            )}
          </div>
        </main>
      </div>
    </>
  )
}
