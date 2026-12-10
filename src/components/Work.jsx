export default function Work() {
  return (
    <section className="work shell" id="work" tabIndex={-1} aria-labelledby="work-title">
      <div className="work-visual" aria-hidden="true">
        <div className="concept-window">
          <div className="concept-bar"><span /><span /><span /></div>
          <div className="concept-content">
            <p>FORMA</p>
            <span>Spaces<br />to slow down.</span>
            <div className="concept-sun" />
          </div>
        </div>
      </div>
      <div className="work-copy" data-reveal>
        <p className="eyebrow"><span /> Studio concept</p>
        <h2 id="work-title">Forma</h2>
        <p>An original website concept for a fictional architecture studio. A restrained layout, generous type and warm geometry give the practice’s point of view room to come through.</p>
      </div>
    </section>
  )
}
