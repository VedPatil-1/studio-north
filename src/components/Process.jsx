const steps = [
  ['Discover', 'Share your goals and constraints. Together we’ll agree on the audience, scope and priorities.'],
  ['Design', 'Review the direction early. We’ll develop the layout, content structure and visual language with your feedback.'],
  ['Deliver', 'We’ll build and test across devices, then hand over a site your team can maintain.'],
]

export default function Process() {
  return (
    <section className="process" id="process" tabIndex={-1} aria-labelledby="process-title">
      <div className="shell section-space">
        <div data-reveal><p className="eyebrow"><span /> Process</p><h2 id="process-title">How we work</h2></div>
        <ol className="process-grid" data-reveal>
          {steps.map(([title, detail], index) => (
            <li key={title}><span className="step-number" aria-hidden="true">0{index + 1}</span><h3>{title}</h3><p>{detail}</p></li>
          ))}
        </ol>
      </div>
    </section>
  )
}
