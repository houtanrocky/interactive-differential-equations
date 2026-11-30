import type { Question } from './question'

export const laplaceQuestions: Question[] = [
  { id: 'laplace-0', skill: 'First derivative rule', prompt: 'What is ℒ{y′} if y(0) = 4?', options: ['sY(s) + 4', 'Y(s)/s − 4', 'sY(s) − 4'], correct: 2, hint: 'The lower endpoint in integration by parts contributes the initial value.', steps: ['The derivative rule is ℒ{y′} = sY(s) − y(0), so the constant enters with a minus sign.'] },
  { id: 'laplace-1', skill: 'Time shift', prompt: 'What is the inverse Laplace transform of e^(−2s)/(s + 3)?', options: ['u(t − 2)e^(−3(t − 2))', 'u(t − 3)e^(−2(t − 3))', 'e^(−3t)'], correct: 0, hint: 'Read the delay from the coefficient multiplying s in the exponential.', steps: ['The rational factor corresponds to e^(−3t). The delay is 2, so the step starts at 2 and the exponential uses t − 2.'] },
  { id: 'laplace-2', skill: 'First-order initial-value problem', prompt: 'Solve y′ + y = 2 with y(0) = 0. What is Y(s)?', options: ['2/(s + 1)', '2/[s(s + 1)]', '2s/(s + 1)'], correct: 1, hint: 'The transform of the constant input 2 is 2/s.', steps: ['With zero initial value the left side becomes (s + 1)Y. Divide 2/s by s + 1.'] },
  {
    id: 'laplace-definition',
    skill: "Transform from the definition",
    prompt: "What is ℒ{e^(−4t)} for real s where the integral converges?",
    options: ["1/(s − 4), s > 4","1/(s + 4), s > −4","4/s, s > 0"],
    correct: 1,
    hint: "Combine the exponential with the kernel e^(−st).",
    steps: [
      "The integrand is e^(−(s + 4)t), which decays precisely when s + 4 > 0.",
      "Integrating from 0 to ∞ gives 1/(s + 4).",
    ],
  },
  {
    id: 'laplace-frequency-shift',
    skill: "Exponential shift",
    prompt: "Find ℒ{e^(−2t) sin(5t)}.",
    options: ["5/[(s + 2)² + 25]","5/[(s − 2)² + 25]","(s + 2)/[(s + 2)² + 25]"],
    correct: 0,
    hint: "Start with the sine transform and replace s by s + 2.",
    steps: [
      "The sine transform is 5/(s² + 25).",
      "Multiplying by e^(−2t) changes the kernel from e^(−st) to e^(−(s + 2)t), so substitute s + 2.",
    ],
  },
  {
    id: 'laplace-complete-square',
    skill: "Complete the square",
    prompt: "Find the inverse transform of (s + 3)/(s² + 6s + 13).",
    options: ["e^(3t) cos(2t)","e^(−3t) sin(2t)","e^(−3t) cos(2t)"],
    correct: 2,
    hint: "Rewrite the denominator as (s + 3)² + 4.",
    steps: [
      "The numerator s + 3 matches the cosine form s/(s² + 4) after replacing s by s + 3.",
      "The inverse is e^(−3t) cos(2t).",
    ],
  },
  {
    id: 'laplace-partial-fractions',
    skill: "Partial fractions",
    prompt: "Find the inverse transform of 6/[(s + 1)(s + 4)].",
    options: ["2e^(−t) − 2e^(−4t)","6e^(−t) − 6e^(−4t)","2e^(−t) + 2e^(−4t)"],
    correct: 0,
    hint: "Write the fraction as A/(s + 1) + B/(s + 4).",
    steps: [
      "Clear the denominator and set s = −1 and then s = −4. This gives A = 2 and B = −2.",
      "Invert each first-order fraction to get 2e^(−t) − 2e^(−4t).",
    ],
  },
  {
    id: 'laplace-rectangular-pulse',
    skill: "Step functions",
    prompt: "An input is 4 for 2 ≤ t < 5 and zero otherwise. What is its Laplace transform?",
    options: ["4e^(−2s)/s","4[e^(−2s) − e^(−5s)]/s","4e^(−3s)/s"],
    correct: 1,
    hint: "Use one step to turn the input on and another to turn it off.",
    steps: [
      "The pulse equals 4[u(t − 2) − u(t − 5)].",
      "Apply ℒ{u(t − a)} = e^(−as)/s to both terms, then subtract.",
    ],
  },
  {
    id: 'laplace-second-derivative',
    skill: "Second derivative rule",
    prompt: "For y(0) = 2 and y′(0) = −3, what is ℒ{y″}?",
    options: ["s²Y(s) + 2s − 3","s²Y(s) − 2s − 3","s²Y(s) − 2s + 3"],
    correct: 2,
    hint: "Use s²Y(s) − sy(0) − y′(0) and watch the signs.",
    steps: [
      "The initial displacement contributes −2s.",
      "The initial velocity contributes −(−3) = +3, giving s²Y(s) − 2s + 3.",
    ],
  },
  {
    id: 'laplace-second-order-ivp',
    skill: "Second-order initial-value problem",
    prompt: "Use Laplace transforms to solve y″ + 4y = 0 with y(0) = 1 and y′(0) = −2.",
    options: ["cos(2t) − sin(2t)","cos(2t) − 2 sin(2t)","cos(2t) + sin(2t)"],
    correct: 0,
    hint: "Transform both derivatives and isolate Y(s).",
    steps: [
      "The transformed equation is s²Y − s + 2 + 4Y = 0, so Y = (s − 2)/(s² + 4).",
      "Invert s/(s² + 4) as cos(2t) and 2/(s² + 4) as sin(2t).",
    ],
  },
]
