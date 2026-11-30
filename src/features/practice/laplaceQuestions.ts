import type { Question } from './question'

export const laplaceQuestions: Question[] = [
  { id: 'laplace-0', skill: 'First derivative rule', prompt: String.raw`What is $\mathcal{L}\{y'\}$ if $y(0) = 4$?`, options: [String.raw`$sY(s) + 4$`, String.raw`$\frac{Y(s)}{s} - 4$`, String.raw`$sY(s) - 4$`], correct: 2, hint: 'The lower endpoint in integration by parts contributes the initial value.', steps: [String.raw`The derivative rule is $\mathcal{L}\{y'\} = sY(s) - y(0)$, so the constant enters with a minus sign.`] },
  { id: 'laplace-1', skill: 'Time shift', prompt: String.raw`What is the inverse Laplace transform of $\frac{e^{-2s}}{s + 3}$?`, options: [String.raw`$u(t - 2)e^{-3(t - 2)}$`, String.raw`$u(t - 3)e^{-2(t - 3)}$`, String.raw`$e^{-3t}$`], correct: 0, hint: String.raw`Read the delay from the coefficient multiplying $s$ in the exponential.`, steps: [String.raw`The rational factor corresponds to $e^{-3t}$. The delay is 2, so the step starts at 2 and the exponential uses $t - 2$.`] },
  { id: 'laplace-2', skill: 'First-order initial-value problem', prompt: String.raw`Solve $y' + y = 2$ with $y(0) = 0$. What is $Y(s)$?`, options: [String.raw`$\frac{2}{s + 1}$`, String.raw`$\frac{2}{s(s + 1)}$`, String.raw`$\frac{2s}{s + 1}$`], correct: 1, hint: String.raw`The transform of the constant input $2$ is $\frac{2}{s}$.`, steps: [String.raw`With zero initial value the left side becomes $(s + 1)Y$. Divide $\frac{2}{s}$ by $s + 1$.`] },
  {
    id: 'laplace-definition',
    skill: "Transform from the definition",
    prompt: String.raw`What is $\mathcal{L}\{e^{-4t}\}$ for real $s$ where the integral converges?`,
    options: [String.raw`$\frac{1}{s - 4}, s > 4$`, String.raw`$\frac{1}{s + 4}, s > -4$`, String.raw`$\frac{4}{s}, s > 0$`],
    correct: 1,
    hint: String.raw`Combine the exponential with the kernel $e^{-st}$.`,
    steps: [
      String.raw`The integrand is $e^{-(s + 4)t}$, which decays precisely when $s + 4 > 0$.`,
      String.raw`Integrating from 0 to $\infty$ gives $\frac{1}{s + 4}$.`,
    ],
  },
  {
    id: 'laplace-frequency-shift',
    skill: "Exponential shift",
    prompt: String.raw`Find $\mathcal{L}\{e^{-2t} \sin(5t)\}$.`,
    options: [String.raw`$\frac{5}{(s + 2)^{2} + 25}$`, String.raw`$\frac{5}{(s - 2)^{2} + 25}$`, String.raw`$\frac{s + 2}{(s + 2)^{2} + 25}$`],
    correct: 0,
    hint: String.raw`Start with the sine transform and replace $s$ by $s + 2$.`,
    steps: [
      String.raw`The sine transform is $\frac{5}{s^{2} + 25}$.`,
      String.raw`Multiplying by $e^{-2t}$ changes the kernel from $e^{-st}$ to $e^{-(s + 2)t}$, so substitute $s + 2$.`,
    ],
  },
  {
    id: 'laplace-complete-square',
    skill: "Complete the square",
    prompt: String.raw`Find the inverse transform of $\frac{s + 3}{s^{2} + 6s + 13}$.`,
    options: [String.raw`$e^{3t} \cos(2t)$`, String.raw`$e^{-3t} \sin(2t)$`, String.raw`$e^{-3t} \cos(2t)$`],
    correct: 2,
    hint: String.raw`Rewrite the denominator as $(s + 3)^{2} + 4$.`,
    steps: [
      String.raw`The numerator $s + 3$ matches the cosine form $\frac{s}{s^{2} + 4}$ after replacing $s$ by $s + 3$.`,
      String.raw`The inverse is $e^{-3t} \cos(2t)$.`,
    ],
  },
  {
    id: 'laplace-partial-fractions',
    skill: "Partial fractions",
    prompt: String.raw`Find the inverse transform of $\frac{6}{(s + 1)(s + 4)}$.`,
    options: [String.raw`$2e^{-t} - 2e^{-4t}$`, String.raw`$6e^{-t} - 6e^{-4t}$`, String.raw`$2e^{-t} + 2e^{-4t}$`],
    correct: 0,
    hint: String.raw`Write the fraction as $\frac{A}{s + 1} + \frac{B}{s + 4}$.`,
    steps: [
      String.raw`Clear the denominator and set $s = -1$ and then $s = -4$. This gives $A = 2$ and $B = -2$.`,
      String.raw`Invert each first-order fraction to get $2e^{-t} - 2e^{-4t}$.`,
    ],
  },
  {
    id: 'laplace-rectangular-pulse',
    skill: "Step functions",
    prompt: String.raw`An input is 4 for $2 \le t < 5$ and zero otherwise. What is its Laplace transform?`,
    options: [String.raw`$\frac{4e^{-2s}}{s}$`, String.raw`$\frac{4[e^{-2s} - e^{-5s}]}{s}$`, String.raw`$\frac{4e^{-3s}}{s}$`],
    correct: 1,
    hint: "Use one step to turn the input on and another to turn it off.",
    steps: [
      String.raw`The pulse equals $4[u(t - 2) - u(t - 5)]$.`,
      String.raw`Apply $\mathcal{L}\{u(t-a)\}=\frac{e^{-as}}{s}$ to both terms, then subtract.`,
    ],
  },
  {
    id: 'laplace-second-derivative',
    skill: "Second derivative rule",
    prompt: String.raw`For $y(0) = 2$ and $y'(0) = -3$, what is $\mathcal{L}\{y''\}$?`,
    options: [String.raw`$s^{2}Y(s) + 2s - 3$`, String.raw`$s^{2}Y(s) - 2s - 3$`, String.raw`$s^{2}Y(s) - 2s + 3$`],
    correct: 2,
    hint: String.raw`Use $s^{2}Y(s) - sy(0) - y'(0)$ and watch the signs.`,
    steps: [
      String.raw`The initial displacement contributes $-2s$.`,
      String.raw`The initial velocity contributes $-(-3) = +3$, giving $s^{2}Y(s) - 2s + 3$.`,
    ],
  },
  {
    id: 'laplace-second-order-ivp',
    skill: "Second-order initial-value problem",
    prompt: String.raw`Use Laplace transforms to solve $y'' + 4y = 0$ with $y(0) = 1$ and $y'(0) = -2$.`,
    options: [String.raw`$\cos(2t) - \sin(2t)$`, String.raw`$\cos(2t) - 2 \sin(2t)$`, String.raw`$\cos(2t) + \sin(2t)$`],
    correct: 0,
    hint: String.raw`Transform both derivatives and isolate $Y(s)$.`,
    steps: [
      String.raw`The transformed equation is $s^{2}Y - s + 2 + 4Y = 0$, so $Y = \frac{s - 2}{s^{2} + 4}$.`,
      String.raw`Invert $\frac{s}{s^{2} + 4}$ as $\cos(2t)$ and $\frac{2}{s^{2} + 4}$ as $\sin(2t)$.`,
    ],
  },
]
