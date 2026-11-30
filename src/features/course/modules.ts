export const modules = {
  first: {
    title: 'First-order linear',
    heading: 'First-order linear equations',
    subtitle: 'Integrating factors',
    topic: 'Integrating factors & equilibrium',
    description: 'Read a slope field, predict where solutions go, and derive them with an integrating factor.',
    symbol: 'y′',
    source: '§1.1 and §§2.1, 2.3–2.5',
    schaum: 'chs. 6–7',
  },
  second: {
    title: 'Second-order linear',
    heading: 'Second-order linear equations',
    subtitle: 'Roots and damping',
    topic: 'Characteristic roots & forcing',
    description: 'See how two initial conditions and the roots of a quadratic shape a solution.',
    symbol: 'y″',
    source: '§§3.1–3.5 and §§3.7–3.8',
    schaum: 'chs. 8–9, 11, and 13–14',
  },
  laplace: {
    title: 'Laplace transforms',
    heading: 'Laplace transforms',
    subtitle: 'From time to algebra',
    topic: 'Transforms, inverses & step functions',
    description: 'Switch on a delayed input and see how a time shift appears in the transform.',
    symbol: 'ℒ',
    source: '§§6.1–6.4',
    schaum: 'chs. 21–24',
  },
} as const

export type ModuleId = keyof typeof modules
export const moduleIds = Object.keys(modules) as ModuleId[]
