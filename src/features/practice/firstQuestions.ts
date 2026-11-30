import type { Question } from './question'

export const firstQuestions: Question[] = [
  { id: 'first-0', skill: 'Integrating factors', prompt: String.raw`Which integrating factor works for $y' + 3ty = 6t$?`, options: [String.raw`$e^{3t}$`, String.raw`$e^{\frac{3t^{2}}{2}}$`, String.raw`$3t$`], correct: 1, hint: String.raw`First integrate the coefficient multiplying $y$.`, steps: [String.raw`The antiderivative of $3t$ is $\frac{3t^{2}}{2}$. Exponentiating gives $\mu = e^{\frac{3t^{2}}{2}}$.`] },
  { id: 'first-1', skill: 'Initial conditions', prompt: String.raw`Solve $y' + 2y = 6$ with $y(0) = 5$.`, options: [String.raw`$3 + 5e^{-2t}$`, String.raw`$5 - 2e^{-2t}$`, String.raw`$3 + 2e^{-2t}$`], correct: 2, hint: String.raw`Find the equilibrium, then use $y(0)$ to fix the transient.`, steps: [String.raw`The constant solution is $3$ and the transient is $Ce^{-2t}$. At $t = 0$, $C = 5 - 3 = 2$.`] },
  { id: 'first-2', skill: 'Unstable equilibrium', prompt: String.raw`For $y' - y = -2$ with $y(0) = 3$, what does the solution do?`, options: [String.raw`It grows away from $y = 2$.`, String.raw`It decays toward $y = 2$.`, String.raw`It stays at $y = 3$.`], correct: 0, hint: String.raw`Write the slope as $y' = y - 2$.`, steps: [String.raw`Above 2 the slope is positive and increases as $y$ grows. The solution is $y = 2 + e^t$.`] },
  {
    id: 'first-standard-form',
    skill: "Standard form",
    prompt: String.raw`On $x > 0$, what is the coefficient $p(x)$ after writing $x y' + 3y = x^{2}$ in standard form?`,
    options: [String.raw`$3$`, String.raw`$\frac{3}{x}$`, String.raw`$x^{2}$`],
    correct: 1,
    hint: String.raw`Divide every term by the coefficient of $y'$.`,
    steps: [
      String.raw`Divide by $x$ to get $y' + (\frac{3}{x})y = x$.`,
      String.raw`Compare with $y' + p(x)y = g(x)$. The coefficient multiplying $y$ is $\frac{3}{x}$.`,
    ],
  },
  {
    id: 'first-product-rule',
    skill: "Product rule",
    prompt: String.raw`After multiplying $y' - \frac{2}{x}y = x^2$ by $\mu = x^{-2}$ on $x > 0$, what equation results?`,
    options: [String.raw`$(x^{2}y)' = 1$`, String.raw`$(x^{-2}y)' = x^{2}$`, String.raw`$(x^{-2}y)' = 1$`],
    correct: 2,
    hint: "Multiply the right-hand side by the integrating factor too.",
    steps: [
      String.raw`The derivative of $x^{-2}$ is $-2x^{-3}$, so the two terms on the left combine as $(x^{-2}y)'$.`,
      String.raw`The right-hand side is $x^{-2} \cdot x^{2} = 1$.`,
    ],
  },
  {
    id: 'first-variable-coefficient',
    skill: "Variable coefficients",
    prompt: String.raw`Solve $x y' + 3y = x^{2}$ on $x > 0$ with $y(1) = 2$.`,
    options: [String.raw`$y = \frac{x^{2}}{5} + \frac{9}{5x^{3}}$`, String.raw`$y = \frac{x^{2}}{5} + \frac{2}{x^{3}}$`, String.raw`$y = \frac{x^{2}}{3} + \frac{5}{3x^{3}}$`],
    correct: 0,
    hint: String.raw`After dividing by $x$, use $\mu = x^{3}$.`,
    steps: [
      String.raw`Standard form gives $y' + (\frac{3}{x})y = x$, so multiplying by $x^{3}$ gives $(x^{3}y)' = x^{4}$.`,
      String.raw`Integrate and divide by $x^{3}$ to get $y = \frac{x^{2}}{5} + \frac{C}{x^{3}}$.`,
      String.raw`At $x = 1, 2 = \frac{1}{5} + C$, so $C = \frac{9}{5}$.`,
    ],
  },
  {
    id: 'first-exponential-forcing',
    skill: "Exponential forcing",
    prompt: String.raw`Solve $y' + y = e^{2t}$ with $y(0) = 0$.`,
    options: [String.raw`$y = e^{2t} - e^{-t}$`, String.raw`$y = \frac{e^{2t} - e^{-t}}{3}$`, String.raw`$y = \frac{e^{2t} - 1}{2}$`],
    correct: 1,
    hint: String.raw`Multiply by $e^t$ before integrating.`,
    steps: [
      String.raw`Multiplying by $e^t$ gives $(e^t y)' = e^{3t}$.`,
      String.raw`Integrate to obtain $e^t y = \frac{e^{3t}}{3} + C$. At $t = 0, C = -\frac{1}{3}$.`,
      String.raw`Divide by $e^t$ to get the solution.`,
    ],
  },
  {
    id: 'first-valid-interval',
    skill: "Interval of validity",
    prompt: String.raw`What is the largest interval on which the coefficients of $y' + [\frac{1}{t - 4}]y = t$ are continuous and that contains $t = 1$?`,
    options: [String.raw`$(0, 4)$`, String.raw`$(-\infty, \infty)$`, String.raw`$(-\infty, 4)$`],
    correct: 2,
    hint: String.raw`Find the singular point, then pick the side containing $t = 1$.`,
    steps: [
      String.raw`The coefficient of $y$ is undefined at $t = 4$. The right-hand side is continuous everywhere.`,
      String.raw`The full interval on the side containing 1 is $(-\infty, 4)$.`,
    ],
  },
  {
    id: 'first-cooling',
    skill: "Cooling model",
    prompt: String.raw`A sensor at 65 °C cools toward a room at 25 °C. If $T' = -\frac{T - 25}{5}$, when does it reach 35 °C?`,
    options: [String.raw`$5 \ln 2$`, String.raw`$5 \ln 4$`, String.raw`$\frac{\ln 4}{5}$`],
    correct: 1,
    hint: "Solve for the difference between the sensor and room temperatures.",
    steps: [
      String.raw`Let $z = T - 25$. Then $z' = -\frac{z}{5}$ with $z(0) = 40$, so $z(t) = 40e^{-\frac{t}{5}}$.`,
      String.raw`At $T = 35, z = 10$. Thus $e^{-\frac{t}{5}} = \frac{1}{4}$ and $t = 5 \ln 4$.`,
    ],
  },
  {
    id: 'first-steady-response',
    skill: "Transient and steady response",
    prompt: String.raw`For $y' + 4y = 8 + 5e^{-t}$, what is the limit of $y(t)$ as $t \to \infty$ for any finite initial value?`,
    options: [String.raw`$2$`, String.raw`$0$`, String.raw`$\frac{13}{4}$`],
    correct: 0,
    hint: "Find a constant contribution plus exponential contributions.",
    steps: [
      String.raw`A particular solution is $2 + (\frac{5}{3})e^{-t}$. The homogeneous contribution is $Ce^{-4t}$.`,
      String.raw`Both exponential terms vanish as $t$ increases, leaving 2.`,
    ],
  },
]
