import { modules, type ModuleId } from '../course/modules'

interface Step {
  title: string
  explanation: string
  formula: string
}
interface Lesson {
  title: string
  intro: string
  steps: Step[]
  extension: Step
}
const lessons: Record<ModuleId, Lesson> = {
  first: {
    title: 'Turn the left side into a product derivative',
    intro: 'A first-order linear equation can be written as y′ + p(t)y = g(t). The integrating factor μ(t) is chosen so that μ′ = pμ, which makes the product rule do the work.',
    steps: [
      { title: 'Find the integrating factor', explanation: 'For y′ + 2y = 6 with y(0) = 1, the coefficient p(t) is 2. Exponentiate an antiderivative of 2.', formula: 'μ(t) = e^(2t)' },
      { title: 'Multiply the entire equation', explanation: 'After multiplying, the product rule combines the two terms on the left. Integrate both sides.', formula: '(e^(2t)y)′ = 6e^(2t)  ⇒  e^(2t)y = 3e^(2t) + C' },
      { title: 'Use the initial condition', explanation: 'Divide through by the integrating factor, then set t = 0 to get C = −2. The transient decays, leaving the equilibrium y = 3.', formula: 'y(t) = 3 − 2e^(−2t)' },
    ],
    extension: { title: 'Try a variable coefficient', explanation: 'For y′ + ty = t and y(0) = 4, the same method works. The derivative of e^(t²/2) is t e^(t²/2), so integrating the right side is immediate.', formula: 'μ(t) = e^(t²/2),    y(t) = 1 + 3e^(−t²/2)' },
  },
  second: {
    title: 'Read the solution from the characteristic roots',
    intro: 'For y″ + ay′ + by = 0, try y = e^(rt). Substitution gives r² + ar + b = 0. A displacement and a velocity at t = 0 determine the two constants.',
    steps: [
      { title: 'Find both roots', explanation: 'Use y″ + 2y′ + 5y = 0 with y(0) = 1 and y′(0) = 0. The discriminant is negative, so the roots have real and imaginary parts.', formula: 'r² + 2r + 5 = 0  ⇒  r = −1 ± 2i' },
      { title: 'Build the real solution', explanation: 'The real part sets the exponential envelope and the imaginary part sets the angular frequency. Distinct real roots instead give two exponentials. A repeated root gives e^(rt) and t e^(rt).', formula: 'y(t) = e^(−t)[C cos(2t) + D sin(2t)]' },
      { title: 'Apply both initial conditions', explanation: 'The initial displacement gives C = 1. Differentiate and set t = 0 to get −C + 2D = 0.', formula: 'y(t) = e^(−t)[cos(2t) + ½ sin(2t)]' },
    ],
    extension: { title: 'Add a forcing term', explanation: 'For y″ + 2y′ + 5y = 10, a constant particular solution must satisfy 5y = 10. Add it to the homogeneous family, then impose the initial conditions on the full sum.', formula: 'y(t) = 2 + e^(−t)[C cos(2t) + D sin(2t)]' },
  },
  laplace: {
    title: 'Solve an initial-value problem in the s domain',
    intro: 'The Laplace transform integrates e^(−st)f(t) from 0 to ∞, for s where the integral converges. It is linear, and ℒ{y′} = sY(s) − y(0). For a second derivative, apply that identity twice.',
    steps: [
      { title: 'Transform the equation and initial condition', explanation: 'Solve y′ + 2y = u(t − 3), with y(0) = 0. The unit step u(t − 3) is zero before t = 3 and one afterwards. Its transform is e^(−3s)/s.', formula: '(s + 2)Y(s) = e^(−3s)/s' },
      { title: 'Isolate Y and split the rational expression', explanation: 'Keep the delay factor outside the partial fractions. The rational factor is the transform of the response to a step at t = 0.', formula: 'Y(s) = e^(−3s) · ½[1/s − 1/(s + 2)]' },
      { title: 'Invert and delay the response', explanation: 'The shift rule sends e^(−ds)F(s) to u(t − d)f(t − d). The output stays continuous at t = 3, even though its slope jumps.', formula: 'y(t) = ½u(t − 3)[1 − e^(−2(t − 3))]' },
    ],
    extension: { title: 'Try a second-order initial-value problem', explanation: 'For y″ + y = 0 with y(0) = 0 and y′(0) = 2, the second derivative contributes s²Y − 2. Solving in s and using the transform of sine gives the answer.', formula: 'Y(s) = 2/(s² + 1)  ⇒  y(t) = 2 sin(t)' },
  },
}

export function LessonView({ module }: { module: ModuleId }) {
  const lesson = lessons[module]
  return (
    <>
      <article className="card reading">
        <h2>{lesson.title}</h2>
        <p>{lesson.intro}</p>
        <h3 className="example-heading">Worked example</h3>
        {lesson.steps.map(step => (
          <details key={step.title}>
            <summary>{step.title}</summary>
            <p>{step.explanation}</p>
            <code className="formula">{step.formula}</code>
          </details>
        ))}
      </article>
      <article className="card reading">
        <h2>{lesson.extension.title}</h2>
        <p>{lesson.extension.explanation}</p>
        <code className="formula">{lesson.extension.formula}</code>
        <p className="source">Reading guide · Boyce, DiPrima &amp; Meade, <cite>Elementary Differential Equations and Boundary Value Problems</cite>, 11th ed., {modules[module].source}.</p>
      </article>
    </>
  )
}
