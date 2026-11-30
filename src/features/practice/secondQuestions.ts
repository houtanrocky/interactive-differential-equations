import type { Question } from './question'

export const secondQuestions: Question[] = [
  { id: 'second-0', skill: 'Repeated roots', prompt: String.raw`Find the form of the general solution of $y'' + 6y' + 9y = 0$.`, options: [String.raw`$C e^{-3t} + D e^{3t}$`, String.raw`$(C + Dt)e^{-3t}$`, String.raw`$e^{-3t}[C \cos(3t) + D \sin(3t)]$`], correct: 1, hint: String.raw`The characteristic polynomial factors as $(r + 3)^{2}$.`, steps: [String.raw`The repeated root is $-3$. The second independent solution is $t e^{-3t}$.`] },
  { id: 'second-1', skill: 'Initial velocity', prompt: String.raw`Solve $y'' + 4y = 0$ with $y(0) = 0$ and $y'(0) = 6$.`, options: [String.raw`$6 \sin(2t)$`, String.raw`$3 \cos(2t)$`, String.raw`$3 \sin(2t)$`], correct: 2, hint: String.raw`Differentiating $\sin(2t)$ introduces a factor of 2.`, steps: [String.raw`The displacement kills the cosine term. The sine coefficient must be 3 to give slope 6 at $t = 0$.`] },
  { id: 'second-2', skill: 'Constant forcing', prompt: String.raw`What constant particular solution works for $y'' + 2y' + 4y = 12$?`, options: [String.raw`$y = 3$`, String.raw`$y = 6$`, String.raw`$y = 12$`], correct: 0, hint: 'Both derivatives of a constant vanish.', steps: [String.raw`Substitution leaves $4y = 12$. This constant can be added to any solution of the homogeneous equation.`] },
  {
    id: 'second-real-roots',
    skill: "Distinct real roots",
    prompt: String.raw`Find the general solution of $y'' + 7y' + 10y = 0$.`,
    options: [String.raw`$C e^{-2t} + D e^{5t}$`, String.raw`$C e^{-2t} + D e^{-5t}$`, String.raw`$(C + Dt)e^{-5t}$`],
    correct: 1,
    hint: String.raw`Factor $r^{2} + 7r + 10$.`,
    steps: [
      String.raw`The characteristic equation factors as $(r + 2)(r + 5) = 0$.`,
      String.raw`The distinct roots $-2$ and $-5$ give the two independent exponentials.`,
    ],
  },
  {
    id: 'second-complex-roots',
    skill: "Complex roots",
    prompt: String.raw`For $y'' + 4y' + 13y = 0$, what is the angular frequency of any nonzero oscillatory solution?`,
    options: [String.raw`$2$`, String.raw`$13$`, String.raw`$3$`],
    correct: 2,
    hint: "The angular frequency comes from the imaginary part of a root.",
    steps: [
      String.raw`The characteristic equation gives $(r + 2)^{2} = -9$, so $r = -2 \pm 3i$.`,
      String.raw`The trigonometric factors are $\cos(3t)$ and $\sin(3t)$, giving angular frequency 3.`,
    ],
  },
  {
    id: 'second-repeated-root-ivp',
    skill: "Repeated-root initial values",
    prompt: String.raw`Solve $y'' + 4y' + 4y = 0$ with $y(0) = 2$ and $y'(0) = -1$.`,
    options: [String.raw`$(2 + 3t)e^{-2t}$`, String.raw`$(2 - t)e^{-2t}$`, String.raw`$(2 + t)e^{-2t}$`],
    correct: 0,
    hint: String.raw`Start with $(C + Dt)e^{-2t}$, then evaluate its derivative at zero.`,
    steps: [
      String.raw`The repeated root is $-2$, so $y = (C + Dt)e^{-2t}$.`,
      String.raw`The displacement gives $C = 2$. The velocity is $y'(0) = D - 2C = -1$, so $D = 3$.`,
    ],
  },
  {
    id: 'second-critical-damping',
    skill: "Critical damping",
    prompt: String.raw`For $2y'' + cy' + 18y = 0$ with $c > 0$, what value of $c$ gives critical damping?`,
    options: [String.raw`$6$`, String.raw`$12$`, String.raw`$36$`],
    correct: 1,
    hint: "Critical damping corresponds to a repeated characteristic root.",
    steps: [
      String.raw`The discriminant of $2r^2 + cr + 18$ is $c^{2} - 4\cdot 2\cdot 18 = c^{2} - 144$.`,
      String.raw`Set it to zero and take the positive root $c = 12$.`,
    ],
  },
  {
    id: 'second-wronskian',
    skill: "Linear independence",
    prompt: String.raw`What is the Wronskian of $y_1 = e^{-t}$ and $y_2 = t e^{-t}$ in that order?`,
    options: [String.raw`$0$`, String.raw`$t e^{-2t}$`, String.raw`$e^{-2t}$`],
    correct: 2,
    hint: String.raw`Compute $W = y_1y_2' - y_1'y_2$ using the product rule.`,
    steps: [
      String.raw`The derivatives are $y_1' = -e^{-t}$ and $y_2' = (1 - t)e^{-t}$.`,
      String.raw`The determinant is $(1 - t)e^{-2t} + t e^{-2t} = e^{-2t}$. It is nonzero for every real $t$.`,
    ],
  },
  {
    id: 'second-polynomial-forcing',
    skill: "Undetermined coefficients",
    prompt: String.raw`Find a particular solution of $y'' + 3y' + 2y = 4t + 1$.`,
    options: [String.raw`$2t - \frac{5}{2}$`, String.raw`$2t + \frac{1}{2}$`, String.raw`$4t - \frac{5}{2}$`],
    correct: 0,
    hint: String.raw`Try $y_p = At + B$ and match the coefficient of $t$ and the constant term.`,
    steps: [
      String.raw`Substitution gives $2At + (3A + 2B) = 4t + 1$.`,
      String.raw`Match coefficients to get $A = 2$ and $6 + 2B = 1$, so $B = -\frac{5}{2}$.`,
    ],
  },
  {
    id: 'second-resonance',
    skill: "Resonant forcing",
    prompt: String.raw`For $y'' + 9y = \cos(3t)$, which is a particular solution?`,
    options: [String.raw`$\frac{\cos(3t)}{9}$`, String.raw`$\frac{t \sin(3t)}{6}$`, String.raw`$\frac{t \cos(3t)}{6}$`],
    correct: 1,
    hint: String.raw`The forcing frequency matches the homogeneous frequency. Use a trial with an extra factor of $t$.`,
    steps: [
      String.raw`Take $y_p = A t \sin(3t)$. Then $y_p'' + 9y_p = 6A \cos(3t)$.`,
      String.raw`Set $6A = 1$, giving $y_p = \frac{t \sin(3t)}{6}$.`,
    ],
  },
]
