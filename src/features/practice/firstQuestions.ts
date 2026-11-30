import type { Question } from './question'

export const firstQuestions: Question[] = [
  { id: 'first-0', skill: 'Integrating factors', prompt: 'Which integrating factor works for y′ + 3ty = 6t?', options: ['e^(3t)', 'e^(3t²/2)', '3t'], correct: 1, hint: 'First integrate the coefficient multiplying y.', steps: ['The antiderivative of 3t is 3t²/2. Exponentiating gives μ = e^(3t²/2).'] },
  { id: 'first-1', skill: 'Initial conditions', prompt: 'Solve y′ + 2y = 6 with y(0) = 5.', options: ['3 + 5e^(−2t)', '5 − 2e^(−2t)', '3 + 2e^(−2t)'], correct: 2, hint: 'Find the equilibrium, then use y(0) to fix the transient.', steps: ['The constant solution is 3 and the transient is Ce^(−2t). At t = 0, C = 5 − 3 = 2.'] },
  { id: 'first-2', skill: 'Unstable equilibrium', prompt: 'For y′ − y = −2, y(0) = 3, what does the solution do?', options: ['It grows away from y = 2.', 'It decays toward y = 2.', 'It stays at y = 3.'], correct: 0, hint: 'Write the slope as y′ = y − 2.', steps: ['Above 2 the slope is positive and increases as y grows. The solution is y = 2 + e^t.'] },
  {
    id: 'first-standard-form',
    skill: "Standard form",
    prompt: "On x > 0, what is the coefficient p(x) after writing x y′ + 3y = x² in standard form?",
    options: ["3","3/x","x²"],
    correct: 1,
    hint: "Divide every term by the coefficient of y′.",
    steps: [
      "Divide by x to get y′ + (3/x)y = x.",
      "Compare with y′ + p(x)y = g(x). The coefficient multiplying y is 3/x.",
    ],
  },
  {
    id: 'first-product-rule',
    skill: "Product rule",
    prompt: "After multiplying y′ − (2/x)y = x² by μ = x⁻² on x > 0, what equation results?",
    options: ["(x²y)′ = 1","(x⁻²y)′ = x²","(x⁻²y)′ = 1"],
    correct: 2,
    hint: "Multiply the right-hand side by the integrating factor too.",
    steps: [
      "The derivative of x⁻² is −2x⁻³, so the two terms on the left combine as (x⁻²y)′.",
      "The right-hand side is x⁻² · x² = 1.",
    ],
  },
  {
    id: 'first-variable-coefficient',
    skill: "Variable coefficients",
    prompt: "Solve x y′ + 3y = x² on x > 0 with y(1) = 2.",
    options: ["y = x²/5 + 9/(5x³)","y = x²/5 + 2/x³","y = x²/3 + 5/(3x³)"],
    correct: 0,
    hint: "After dividing by x, use μ = x³.",
    steps: [
      "Standard form gives y′ + (3/x)y = x, so multiplying by x³ gives (x³y)′ = x⁴.",
      "Integrate and divide by x³ to get y = x²/5 + C/x³.",
      "At x = 1, 2 = 1/5 + C, so C = 9/5.",
    ],
  },
  {
    id: 'first-exponential-forcing',
    skill: "Exponential forcing",
    prompt: "Solve y′ + y = e^(2t) with y(0) = 0.",
    options: ["y = e^(2t) − e^(−t)","y = [e^(2t) − e^(−t)]/3","y = [e^(2t) − 1]/2"],
    correct: 1,
    hint: "Multiply by e^t before integrating.",
    steps: [
      "Multiplying by e^t gives (e^t y)′ = e^(3t).",
      "Integrate to obtain e^t y = e^(3t)/3 + C. At t = 0, C = −1/3.",
      "Divide by e^t to get the solution.",
    ],
  },
  {
    id: 'first-valid-interval',
    skill: "Interval of validity",
    prompt: "What is the largest interval on which the coefficients of y′ + [1/(t − 4)]y = t are continuous and that contains t = 1?",
    options: ["(0, 4)","(−∞, ∞)","(−∞, 4)"],
    correct: 2,
    hint: "Find the singular point, then pick the side containing t = 1.",
    steps: [
      "The coefficient of y is undefined at t = 4. The right-hand side is continuous everywhere.",
      "The full interval on the side containing 1 is (−∞, 4).",
    ],
  },
  {
    id: 'first-cooling',
    skill: "Cooling model",
    prompt: "A sensor at 65 °C cools toward a room at 25 °C. If T′ = −(T − 25)/5, when does it reach 35 °C?",
    options: ["5 ln 2","5 ln 4","ln 4/5"],
    correct: 1,
    hint: "Solve for the difference between the sensor and room temperatures.",
    steps: [
      "Let z = T − 25. Then z′ = −z/5 with z(0) = 40, so z(t) = 40e^(−t/5).",
      "At T = 35, z = 10. Thus e^(−t/5) = 1/4 and t = 5 ln 4.",
    ],
  },
  {
    id: 'first-steady-response',
    skill: "Transient and steady response",
    prompt: "For y′ + 4y = 8 + 5e^(−t), what is the limit of y(t) as t → ∞ for any finite initial value?",
    options: ["2","0","13/4"],
    correct: 0,
    hint: "Find a constant contribution plus exponential contributions.",
    steps: [
      "A particular solution is 2 + (5/3)e^(−t). The homogeneous contribution is Ce^(−4t).",
      "Both exponential terms vanish as t increases, leaving 2.",
    ],
  },
]
