import type { ModuleId } from '../course/modules'

interface Slider {
  label: string
  min: number
  max: number
  step: number
}
export type Parameters = [number, number, number, number]
export interface Curve {
  name: string
  color: string
  value: (x: number) => number
  start?: number
  dashed?: boolean
}
export interface Plot {
  curves: Curve[]
  slope?: (y: number) => number
  marker?: number
  xLabel: string
  yLabel: string
  xMax: number
  yMin: number
  yMax: number
}
interface Lab {
  title: string
  description: string
  defaults: Parameters
  sliders: Slider[]
  presets: { label: string; values: Parameters }[]
}
export const labs: Record<ModuleId, Lab> = {
  first: {
    title: 'Solution & slope field',
    description: 'Each small line shows the slope of a solution through that point.',
    defaults: [0.8, 2.4, 0.5, 0],
    sliders: [
      { label: 'Coefficient $a$', min: -1, max: 3, step: .1 },
      { label: 'Constant input $b$', min: -4, max: 6, step: .1 },
      { label: 'Initial value $y(0)$', min: -4, max: 5, step: .1 },
    ],
    presets: [
      { label: 'Decay', values: [0.8, 2.4, 4.5, 0] },
      { label: 'Growth', values: [-.5, 0, .4, 0] },
      { label: 'No $y$ term', values: [0, .5, 0, 0] },
      { label: 'Worked example', values: [2, 6, 1, 0] },
    ],
  },
  second: {
    title: 'Displacement over time',
    description: 'The curve is determined by the initial displacement and velocity.',
    defaults: [1, 4, 2, 0],
    sliders: [
      { label: 'Damping $a$', min: 0, max: 7, step: .1 },
      { label: 'Stiffness $b$', min: .25, max: 9, step: .25 },
      { label: 'Initial value $y(0)$', min: -3, max: 3, step: .1 },
      { label: "Initial velocity $y'(0)$", min: -4, max: 4, step: .1 },
    ],
    presets: [
      { label: 'Underdamped', values: [1, 4, 2, 0] },
      { label: 'Critical', values: [4, 4, 2, 0] },
      { label: 'Overdamped', values: [6, 4, 2, 0] },
      { label: 'Worked example', values: [2, 5, 1, 0] },
    ],
  },
  laplace: {
    title: 'A delayed step and its response',
    description: 'Compare the input with the output in time and in the $s$ domain.',
    defaults: [2, 3, 1, 0],
    sliders: [
      { label: 'Coefficient $a$', min: .25, max: 3, step: .25 },
      { label: 'Delay $d$', min: 0, max: 6, step: .25 },
      { label: 'Step height $A$', min: .5, max: 3, step: .25 },
    ],
    presets: [
      { label: 'No delay', values: [2, 0, 1, 0] },
      { label: 'Delayed step', values: [2, 3, 1, 0] },
      { label: 'Slow response', values: [.5, 2, 1, 0] },
    ],
  },
}

const lime = '#c2f785'
const teal = '#69c5af'
const texNumber = (n: number) => Number(n.toFixed(3)).toString()
export const format = (n: number) => texNumber(n).replace('-', '−')
const signed = (n: number) => n < 0 ? '- ' + texNumber(-n) : '+ ' + texNumber(n)

export function firstOrder(t: number, a: number, b: number, y0: number) {
  return a === 0 ? y0 + b * t : y0 * Math.exp(-a * t) - b * Math.expm1(-a * t) / a
}

export function secondOrder(t: number, a: number, b: number, y0: number, v0: number) {
  const center = -a / 2
  const square = center * center - b
  if (Math.abs(square) < 1e-10) return Math.exp(center * t) * (y0 + (v0 - center * y0) * t)
  const offset = Math.sqrt(Math.abs(square))
  const scale = (v0 - center * y0) / offset
  if (square < 0) return Math.exp(center * t) * (y0 * Math.cos(offset * t) + scale * Math.sin(offset * t))
  return ((y0 + scale) * Math.exp((center + offset) * t) + (y0 - scale) * Math.exp((center - offset) * t)) / 2
}

export function buildModel(module: ModuleId, values: Parameters, transformed: boolean) {
  const [a, b, y0, v0] = values
  const base = { xLabel: 't', yLabel: 'y', xMax: 10, yMin: -4, yMax: 6 }
  if (module === 'first') {
    const equilibrium = a === 0 ? undefined : b / a
    const curves: Curve[] = [{ name: 'Solution $y(t)$', color: lime, value: t => firstOrder(t, a, b, y0) }]
    if (equilibrium !== undefined) curves.push({ name: 'Equilibrium', color: teal, value: () => equilibrium, dashed: true })
    return {
      plot: { ...base, curves, slope: (y: number) => b - a * y },
      equations: ["y' " + signed(a) + 'y = ' + texNumber(b), 'y(0) = ' + texNumber(y0)],
      insight: equilibrium === undefined
        ? b === 0 ? 'Every initial value gives a constant solution.' : 'With $a = 0$, the slope is constant and the solution is a straight line.'
        : 'Equilibrium at $y = ' + texNumber(equilibrium) + '$. ' + (a > 0 ? 'A positive $a$ draws solutions toward it.' : 'A negative $a$ drives nearby solutions away from it.'),
    }
  }

  if (module === 'second') {
    const delta = Number((a * a - 4 * b).toFixed(8))
    const regime = delta < 0 ? (a === 0 ? 'Undamped' : 'Underdamped') : delta === 0 ? 'Critically damped' : 'Overdamped'
    const midpoint = -a / 2
    const offset = Math.sqrt(Math.abs(delta)) / 2
    const roots = delta < 0 ? texNumber(midpoint) + ' \\pm ' + texNumber(offset) + 'i' : delta === 0 ? texNumber(midpoint) : texNumber(midpoint + offset) + ', ' + texNumber(midpoint - offset)
    const extent = Math.max(3, Math.ceil(Math.hypot(y0, v0 / Math.sqrt(b))))
    return {
      plot: { ...base, yMin: -extent, yMax: extent, curves: [{ name: 'Displacement $y(t)$', color: lime, value: (t: number) => secondOrder(t, a, b, y0, v0) }] },
      equations: ["y'' + " + texNumber(a) + "y' + " + texNumber(b) + 'y = 0', 'y(0) = ' + texNumber(y0), "y'(0) = " + texNumber(v0)],
      insight: regime + '. Characteristic roots: $' + roots + '$. ' + (delta < 0 ? 'The imaginary part sets the oscillation frequency.' : delta === 0 ? 'A repeated root contributes both $e^{rt}$ and $t e^{rt}$.' : 'Two real roots contribute two decaying exponentials.'),
    }
  }

  const amplitude = y0
  const delay = b
  const plot: Plot = transformed ? {
    ...base, xLabel: 's', yLabel: 'transform', xMax: 5, yMin: 0,
    yMax: Math.max(1, Math.ceil(amplitude * Math.exp(-delay * .2) / .2 / Math.min(1, a + .2))),
    curves: [
      { name: 'Output $Y(s)$', color: lime, start: .2, value: s => amplitude * Math.exp(-delay * s) / (s * (s + a)) },
      { name: 'Input $U(s)$', color: teal, start: .2, value: s => amplitude * Math.exp(-delay * s) / s, dashed: true },
    ],
  } : {
    ...base, yMin: -1, yMax: Math.ceil(Math.max(amplitude, amplitude / a)) + 1, marker: delay,
    curves: [
      { name: 'Output $y(t)$', color: lime, value: t => t < delay ? 0 : -amplitude / a * Math.expm1(-a * (t - delay)) },
      { name: 'Input $A\\cdot u(t-d)$', color: teal, value: t => t < delay ? 0 : amplitude, dashed: true },
    ],
  }
  return {
    plot,
    equations: transformed
      ? ['Y(s) = \\frac{' + texNumber(amplitude) + ' e^{-' + texNumber(delay) + 's}}{s(s + ' + texNumber(a) + ')}']
      : ["y' + " + texNumber(a) + 'y = ' + texNumber(amplitude) + ' \\cdot u(t - ' + texNumber(delay) + ')', 'y(0) = 0'],
    insight: transformed
      ? 'The delay contributes the factor $e^{-ds}$ to both transforms. The additional factor $1/(s + a)$ turns the input into the output. The plot starts at $s = 0.2$.'
      : 'The response begins at $t = ' + texNumber(delay) + '$ and approaches $A/a = ' + texNumber(amplitude / a) + '$. Increase the delay to move the switch and response together.',
  }
}
