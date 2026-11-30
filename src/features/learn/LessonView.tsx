import type { ModuleId } from '../course/modules'
import { MathText } from '../../shared/math/MathText'
import { ReadingGuide } from '../course/ReadingGuide'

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
    intro: String.raw`A first-order linear equation can be written as $y' + p(t)y = g(t)$. The integrating factor $\mu (t)$ is chosen so that $\mu ' = p\mu$, which makes the product rule do the work.`,
    steps: [
      { title: 'Find the integrating factor', explanation: String.raw`For $y' + 2y = 6$ with $y(0) = 1$, the coefficient $p(t)$ is 2. Exponentiate an antiderivative of 2.`, formula: String.raw`$\mu (t) = e^{2t}$` },
      { title: 'Multiply the entire equation', explanation: 'After multiplying, the product rule combines the two terms on the left. Integrate both sides.', formula: String.raw`$(e^{2t}y)' = 6e^{2t} \Rightarrow e^{2t}y = 3e^{2t} + C$` },
      { title: 'Use the initial condition', explanation: String.raw`Divide through by the integrating factor, then set $t = 0$ to get $C = -2$. The transient decays, leaving the equilibrium $y = 3$.`, formula: String.raw`$y(t) = 3 - 2e^{-2t}$` },
    ],
    extension: { title: 'Try a variable coefficient', explanation: String.raw`For $y' + ty = t$ and $y(0) = 4$, the same method works. The derivative of $e^{\frac{t^{2}}{2}}$ is $t e^{\frac{t^{2}}{2}}$, so integrating the right side is immediate.`, formula: String.raw`$\mu (t) = e^{\frac{t^{2}}{2}}, y(t) = 1 + 3e^{-\frac{t^{2}}{2}}$` },
  },
  second: {
    title: 'Read the solution from the characteristic roots',
    intro: String.raw`For $y'' + ay' + by = 0$, try $y=e^{rt}$. Substitution gives $r^2 + ar + b = 0$. A displacement and a velocity at $t=0$ determine the two constants.`,
    steps: [
      { title: 'Find both roots', explanation: String.raw`Use $y'' + 2y' + 5y = 0$ with $y(0) = 1$ and $y'(0) = 0$. The discriminant is negative, so the roots have real and imaginary parts.`, formula: String.raw`$r^{2} + 2r + 5 = 0 \Rightarrow r = -1 \pm 2i$` },
      { title: 'Build the real solution', explanation: String.raw`The real part sets the exponential envelope and the imaginary part sets the angular frequency. Distinct real roots instead give two exponentials. A repeated root gives $e^{rt}$ and $t e^{rt}$.`, formula: String.raw`$y(t) = e^{-t}[C \cos(2t) + D \sin(2t)]$` },
      { title: 'Apply both initial conditions', explanation: String.raw`The initial displacement gives $C = 1$. Differentiate and set $t = 0$ to get $-C + 2D = 0$.`, formula: String.raw`$y(t) = e^{-t}[\cos(2t) + \tfrac{1}{2} \sin(2t)]$` },
    ],
    extension: { title: 'Add a forcing term', explanation: String.raw`For $y'' + 2y' + 5y = 10$, a constant particular solution must satisfy $5y = 10$. Add it to the homogeneous family, then impose the initial conditions on the full sum.`, formula: String.raw`$y(t) = 2 + e^{-t}[C \cos(2t) + D \sin(2t)]$` },
  },
  laplace: {
    title: 'Solve an initial-value problem in the s domain',
    intro: String.raw`The Laplace transform is $\int_0^\infty e^{-st}f(t)\,dt$, for $s$ where the integral converges. It is linear, and $\mathcal{L}\{y'\}=sY(s)-y(0)$. For a second derivative, apply that identity twice.`,
    steps: [
      { title: 'Transform the equation and initial condition', explanation: String.raw`Solve $y' + 2y = u(t - 3)$, with $y(0) = 0$. The unit step $u(t - 3)$ is zero before $t = 3$ and one afterwards. Its transform is $\frac{e^{-3s}}{s}$.`, formula: String.raw`$(s + 2)Y(s) = \frac{e^{-3s}}{s}$` },
      { title: 'Isolate Y and split the rational expression', explanation: String.raw`Keep the delay factor outside the partial fractions. The rational factor is the transform of the response to a step at $t = 0$.`, formula: String.raw`$Y(s) = e^{-3s} \cdot \tfrac{1}{2}[\frac{1}{s} - \frac{1}{s + 2}]$` },
      { title: 'Invert and delay the response', explanation: String.raw`The shift rule sends $e^{-ds}F(s)$ to $u(t-d)f(t-d)$. The output stays continuous at $t=3$, even though its slope jumps.`, formula: String.raw`$y(t) = \tfrac{1}{2}u(t - 3)[1 - e^{-2(t - 3)}]$` },
    ],
    extension: { title: 'Try a second-order initial-value problem', explanation: String.raw`For $y'' + y = 0$ with $y(0) = 0$ and $y'(0) = 2$, the second derivative contributes $s^{2}Y - 2$. Solving in $s$ and using the transform of sine gives the answer.`, formula: String.raw`$Y(s) = \frac{2}{s^{2} + 1} \Rightarrow y(t) = 2 \sin(t)$` },
  },
}

export function LessonView({ module }: { module: ModuleId }) {
  const lesson = lessons[module]
  return (
    <>
      <article className="card reading">
        <h2>{lesson.title}</h2>
        <p><MathText text={lesson.intro} /></p>
        <h3 className="example-heading">Worked example</h3>
        {lesson.steps.map(step => (
          <details key={step.title}>
            <summary>{step.title}</summary>
            <p><MathText text={step.explanation} /></p>
            <div className="formula"><MathText text={step.formula} /></div>
          </details>
        ))}
      </article>
      <article className="card reading">
        <h2>{lesson.extension.title}</h2>
        <p><MathText text={lesson.extension.explanation} /></p>
        <div className="formula"><MathText text={lesson.extension.formula} /></div>
        <ReadingGuide module={module} />
      </article>
      {module === 'second' && (
        <article className="card reading">
          <h2>Find a basis from the equation</h2>
          <p>For a homogeneous equation, choose functions that solve it. Show that every solution is a linear combination of those functions. Then use their values and derivatives at one point to check independence.</p>
          <p><MathText text={String.raw`For $u'' - 9u = 0$, the roots $\pm 3$ give $e^{3x}$ and $e^{-3x}$. Their Wronskian at $x = 0$ is $-6$. This lets a unique linear combination match any pair of initial values. Uniqueness of the initial-value problem gives spanning.`} /></p>
          <a className="action practice-link" href="#second/practice/second-basis-real-roots">Practice finding a basis</a>
        </article>
      )}
    </>
  )
}
