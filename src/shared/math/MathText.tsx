import { Fragment, memo } from 'react'
import { renderToString } from 'katex'
import 'katex/dist/katex.min.css'

export const MathFormula = memo(function MathFormula({ tex }: { tex: string }) {
  const markup = renderToString(tex, { output: 'htmlAndMathml', throwOnError: false, trust: false })
  return <span className="math-formula" dangerouslySetInnerHTML={{ __html: markup }} />
})

// Course content uses single dollar signs to delimit inline LaTeX.
export function MathText({ text }: { text: string }) {
  if (!text.includes('$')) return text

  return text.split(/\$([^$\n]+)\$/).map((part, index) => (
    index % 2 === 0 ? <Fragment key={index}>{part}</Fragment> : <MathFormula key={index} tex={part} />
  ))
}
