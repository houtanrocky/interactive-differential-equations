import { useEffect, useRef } from 'react'
import { format, type Plot } from './models'

function gridStep(span: number, target: number) {
  const scale = 10 ** Math.floor(Math.log10(span / target))
  return ([1, 2, 5, 10].find(step => step * scale >= span / target) ?? 10) * scale
}

function draw(canvas: HTMLCanvasElement, plot: Plot) {
  const width = canvas.clientWidth
  const height = canvas.clientHeight
  const ratio = window.devicePixelRatio || 1
  const ctx = canvas.getContext('2d')
  if (!ctx || width < 100 || height < 100) return
  canvas.width = Math.round(width * ratio)
  canvas.height = Math.round(height * ratio)
  ctx.scale(ratio, ratio)

  const left = 43, top = 27, right = width - 30, bottom = height - 31
  const x = (n: number) => left + n * (right - left) / plot.xMax
  const y = (n: number) => bottom - (n - plot.yMin) * (bottom - top) / (plot.yMax - plot.yMin)
  function line(x1: number, y1: number, x2: number, y2: number, color: string) {
    ctx!.beginPath()
    ctx!.strokeStyle = color
    ctx!.moveTo(x1, y1)
    ctx!.lineTo(x2, y2)
    ctx!.stroke()
  }

  ctx.font = '12px Consolas, monospace'
  ctx.textAlign = 'center'
  ctx.fillStyle = '#9bafa3'
  const xStep = gridStep(plot.xMax, width < 420 ? 5 : 10)
  const yStep = gridStep(plot.yMax - plot.yMin, 7)
  const yStart = Math.ceil(plot.yMin / yStep) * yStep
  for (let t = 0; t <= plot.xMax; t += xStep) {
    line(x(t), top, x(t), bottom, t === 0 ? '#63766a' : '#27332d')
    ctx.fillText(format(t), x(t), bottom + 19)
  }
  ctx.textAlign = 'right'
  for (let n = yStart; n <= plot.yMax; n += yStep) {
    line(left, y(n), right, y(n), n === 0 ? '#63766a' : '#27332d')
    ctx.fillText(format(n), left - 8, y(n) + 4)
  }
  ctx.textAlign = 'left'
  ctx.fillText(plot.yLabel, left, 16)
  ctx.fillText(plot.xLabel, right + 14, bottom + 19)

  ctx.save()
  ctx.beginPath()
  ctx.rect(left, top - 3, right - left + 3, bottom - top + 6)
  ctx.clip()

  if (plot.slope) {
    const slopeColumns = width < 420 ? 14 : 23
    for (let col = 0; col < slopeColumns; col++) {
      for (let row = 0; row < 12; row++) {
        const yy = plot.yMin + (row + .5) * (plot.yMax - plot.yMin) / 12
        const xx = (col + .5) * plot.xMax / slopeColumns
        const slope = plot.slope(yy) * (y(0) - y(1)) / (x(1) - x(0))
        const dx = 6.5 / Math.hypot(1, slope)
        line(x(xx) - dx, y(yy) + slope * dx, x(xx) + dx, y(yy) - slope * dx, '#526a5c')
      }
    }
  }

  if (plot.marker !== undefined) {
    ctx.setLineDash([3, 5])
    line(x(plot.marker), top, x(plot.marker), bottom, '#688074')
    ctx.setLineDash([])
  }

  for (const curve of [...plot.curves].reverse()) {
    ctx.beginPath()
    ctx.strokeStyle = curve.color
    ctx.lineWidth = curve.dashed ? 1.6 : 2.8
    ctx.setLineDash(curve.dashed ? [6, 5] : [])
    const start = curve.start ?? 0
    ctx.moveTo(x(start), y(curve.value(start)))
    for (let sample = 1; sample <= 500; sample++) {
      const t = start + (plot.xMax - start) * sample / 500
      ctx.lineTo(x(t), y(curve.value(t)))
    }
    ctx.stroke()
    if (!curve.dashed && start === 0) {
      ctx.beginPath()
      ctx.fillStyle = curve.color
      ctx.arc(x(0), y(curve.value(0)), 4.5, 0, Math.PI * 2)
      ctx.fill()
    }
  }
  ctx.restore()
}

export function SolutionPlot({ plot, label }: { plot: Plot; label: string }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const element = canvas.current
    if (!element) return
    const render = () => draw(element, plot)
    const observer = new ResizeObserver(render)
    observer.observe(element)
    render()
    return () => observer.disconnect()
  }, [plot])

  return <canvas ref={canvas} role="img" aria-label={label}>{label}</canvas>
}
