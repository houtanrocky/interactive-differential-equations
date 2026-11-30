import type { Question } from './question'

export const secondQuestions: Question[] = [
  { id: 'second-0', skill: 'Repeated roots', prompt: 'Find the form of the general solution of y″ + 6y′ + 9y = 0.', options: ['C e^(−3t) + D e^(3t)', '(C + Dt)e^(−3t)', 'e^(−3t)[C cos(3t) + D sin(3t)]'], correct: 1, hint: 'The characteristic polynomial factors as (r + 3)².', steps: ['The repeated root is −3. The second independent solution is t e^(−3t).'] },
  { id: 'second-1', skill: 'Initial velocity', prompt: 'Solve y″ + 4y = 0 with y(0) = 0 and y′(0) = 6.', options: ['6 sin(2t)', '3 cos(2t)', '3 sin(2t)'], correct: 2, hint: 'Differentiating sin(2t) introduces a factor of 2.', steps: ['The displacement kills the cosine term. The sine coefficient must be 3 to give slope 6 at t = 0.'] },
  { id: 'second-2', skill: 'Constant forcing', prompt: 'What constant particular solution works for y″ + 2y′ + 4y = 12?', options: ['y = 3', 'y = 6', 'y = 12'], correct: 0, hint: 'Both derivatives of a constant vanish.', steps: ['Substitution leaves 4y = 12. This constant can be added to any solution of the homogeneous equation.'] },
  {
    id: 'second-real-roots',
    skill: "Distinct real roots",
    prompt: "Find the general solution of y″ + 7y′ + 10y = 0.",
    options: ["C e^(−2t) + D e^(5t)","C e^(−2t) + D e^(−5t)","(C + Dt)e^(−5t)"],
    correct: 1,
    hint: "Factor r² + 7r + 10.",
    steps: [
      "The characteristic equation factors as (r + 2)(r + 5) = 0.",
      "The distinct roots −2 and −5 give the two independent exponentials.",
    ],
  },
  {
    id: 'second-complex-roots',
    skill: "Complex roots",
    prompt: "For y″ + 4y′ + 13y = 0, what is the angular frequency of any nonzero oscillatory solution?",
    options: ["2","13","3"],
    correct: 2,
    hint: "The angular frequency comes from the imaginary part of a root.",
    steps: [
      "The characteristic equation gives (r + 2)² = −9, so r = −2 ± 3i.",
      "The trigonometric factors are cos(3t) and sin(3t), giving angular frequency 3.",
    ],
  },
  {
    id: 'second-repeated-root-ivp',
    skill: "Repeated-root initial values",
    prompt: "Solve y″ + 4y′ + 4y = 0 with y(0) = 2 and y′(0) = −1.",
    options: ["(2 + 3t)e^(−2t)","(2 − t)e^(−2t)","(2 + t)e^(−2t)"],
    correct: 0,
    hint: "Start with (C + Dt)e^(−2t), then evaluate its derivative at zero.",
    steps: [
      "The repeated root is −2, so y = (C + Dt)e^(−2t).",
      "The displacement gives C = 2. The velocity is y′(0) = D − 2C = −1, so D = 3.",
    ],
  },
  {
    id: 'second-critical-damping',
    skill: "Critical damping",
    prompt: "For 2y″ + cy′ + 18y = 0 with c > 0, what value of c gives critical damping?",
    options: ["6","12","36"],
    correct: 1,
    hint: "Critical damping corresponds to a repeated characteristic root.",
    steps: [
      "The discriminant of 2r² + cr + 18 is c² − 4·2·18 = c² − 144.",
      "Set it to zero and take the positive root c = 12.",
    ],
  },
  {
    id: 'second-wronskian',
    skill: "Linear independence",
    prompt: "What is the Wronskian of y₁ = e^(−t) and y₂ = t e^(−t) in that order?",
    options: ["0","t e^(−2t)","e^(−2t)"],
    correct: 2,
    hint: "Compute W = y₁y₂′ − y₁′y₂ using the product rule.",
    steps: [
      "The derivatives are y₁′ = −e^(−t) and y₂′ = (1 − t)e^(−t).",
      "The determinant is (1 − t)e^(−2t) + t e^(−2t) = e^(−2t). It is nonzero for every real t.",
    ],
  },
  {
    id: 'second-polynomial-forcing',
    skill: "Undetermined coefficients",
    prompt: "Find a particular solution of y″ + 3y′ + 2y = 4t + 1.",
    options: ["2t − 5/2","2t + 1/2","4t − 5/2"],
    correct: 0,
    hint: "Try yₚ = At + B and match the coefficient of t and the constant term.",
    steps: [
      "Substitution gives 2At + (3A + 2B) = 4t + 1.",
      "Match coefficients to get A = 2 and 6 + 2B = 1, so B = −5/2.",
    ],
  },
  {
    id: 'second-resonance',
    skill: "Resonant forcing",
    prompt: "For y″ + 9y = cos(3t), which is a particular solution?",
    options: ["cos(3t)/9","t sin(3t)/6","t cos(3t)/6"],
    correct: 1,
    hint: "The forcing frequency matches the homogeneous frequency. Use a trial with an extra factor of t.",
    steps: [
      "Take yₚ = A t sin(3t). Then yₚ″ + 9yₚ = 6A cos(3t).",
      "Set 6A = 1, giving yₚ = t sin(3t)/6.",
    ],
  },
]
