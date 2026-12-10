const steps = [
  ['Share Your Idea', 'Tell us what you want to build, who it’s for and what you want it to achieve.'],
  ['Discuss Your Requirements', 'We’ll use the consultation to discuss scope, timing and where we can help.'],
  ['Start Your Project', 'Once we agree on the scope, we’ll outline the first milestones and get to work.'],
]

export default function Process() {
  return (
    <section className="shell section-space" id="process" aria-labelledby="process-title">
      <p className="eyebrow"><span /> Process</p>
      <h2 id="process-title">How we work together</h2>
      <ol className="process-grid">
        {steps.map(([title, detail], index) => (
          <li key={title}><span className="step-number">{index + 1}</span><h3>{title}</h3><p>{detail}</p></li>
        ))}
      </ol>
    </section>
  )
}
