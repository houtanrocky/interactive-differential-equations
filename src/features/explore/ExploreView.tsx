import { useState } from 'react'
import { MathFormula, MathText } from '../../shared/math/MathText'
import type { ModuleId } from '../course/modules'
import { buildModel, format, labs, type Parameters } from './models'
import { SolutionPlot } from './SolutionPlot'

export function ExploreView({ module }: { module: ModuleId }) {
  const lab = labs[module]
  const [values, setValues] = useState(lab.defaults)
  const [transformed, setTransformed] = useState(false)
  const { plot, equations, insight } = buildModel(module, values, transformed)

  function setParameter(index: number, value: number) {
    setValues(current => {
      const next: Parameters = [...current]
      next[index] = value
      return next
    })
  }

  return (
    <>
      <div className="lab-grid">
        <section className="card plot-card">
          <div className="card-head">
            <div><h2>{lab.title}</h2><p><MathText text={lab.description} /></p></div>
            {module === 'laplace' && <div className="presets" role="group" aria-label="Plot domain">
              <button className="chip" aria-pressed={!transformed} onClick={() => setTransformed(false)}>Time domain</button>
              <button className="chip" aria-pressed={transformed} onClick={() => setTransformed(true)}>Laplace domain</button>
            </div>}
          </div>
          <div className="plot-wrap"><SolutionPlot plot={plot} label={lab.title + '. See What to notice for an explanation.'} /></div>
          <div className="legend" aria-label="Graph legend">
            {plot.curves.map(curve => <span key={curve.name}><i style={{ backgroundColor: curve.color }} /><MathText text={curve.name} /></span>)}
            {plot.slope && <span><i className="field" />Slope field</span>}
          </div>
          <div className="equation">{equations.map((tex, index) => <MathFormula key={index} tex={tex} />)}</div>
        </section>
        <section className="card controls">
          <div className="card-head">
            <h2>Parameters</h2>
            <button className="reset" onClick={() => { setValues(lab.defaults); setTransformed(false) }}>Reset</button>
          </div>
          <div className="slider-grid">
            {lab.sliders.map((slider, index) => (
              <div className="slider" key={slider.label}>
                <label className="slider-label" htmlFor={module + '-' + index}><span><MathText text={slider.label} /></span><span className="slider-value">{format(values[index])}</span></label>
                <input id={module + '-' + index} type="range" min={slider.min} max={slider.max} step={slider.step} value={values[index]} onChange={event => setParameter(index, event.currentTarget.valueAsNumber)} />
              </div>
            ))}
          </div>
          <p className="preset-label">Try a preset</p>
          <div className="presets">
            {lab.presets.map(preset => (
              <button className="chip" key={preset.label} aria-pressed={preset.values.every((value, index) => value === values[index])} onClick={() => setValues(preset.values)}><MathText text={preset.label} /></button>
            ))}
          </div>
        </section>
      </div>
      <aside className="insight">
        <span className="insight-icon" aria-hidden="true">✧</span>
        <div><strong>What to notice</strong><p><MathText text={insight} /></p></div>
      </aside>
    </>
  )
}
