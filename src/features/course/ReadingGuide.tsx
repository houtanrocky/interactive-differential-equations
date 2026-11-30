import { modules, type ModuleId } from './modules'

export function ReadingGuide({ module }: { module: ModuleId }) {
  const { source, schaum } = modules[module]
  return (
    <details className="reading-guide">
      <summary>Reading guide</summary>
      <ul className="source">
        <li>Boyce, DiPrima &amp; Meade, <cite>Elementary Differential Equations and Boundary Value Problems</cite>, 11th ed., {source}.</li>
        <li>Bronson &amp; Costa, <cite>Schaum’s Outline of Differential Equations</cite>, 4th ed., {schaum}.</li>
      </ul>
    </details>
  )
}
