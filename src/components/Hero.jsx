import { ArrowDown, ArrowUpRight } from 'lucide-react'

export default function Hero() {
  return (
    <section className="hero" id="home" tabIndex={-1} aria-labelledby="hero-title">
      <div className="shell hero-grid">
        <div className="hero-copy">
          <p className="eyebrow"><span /> Independent digital studio</p>
          <h1 id="hero-title">Digital Experiences Built to Move <em>Businesses Forward.</em></h1>
          <p className="hero-description">We combine thoughtful strategy, distinctive design and modern technology to help ambitious businesses grow.</p>
          <div className="flex flex-wrap gap-3">
            <a className="button" href="#contact">Start a Project <ArrowUpRight size={18} aria-hidden="true" /></a>
            <a className="button button-secondary" href="#work">Explore Our Work <ArrowDown size={17} aria-hidden="true" /></a>
          </div>
          <p className="availability"><span /> Open for project inquiries</p>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="art-frame"><i /><i /><i /><i /></div>
          <div className="art-axis" />
          <div className="orbit">
            {Array.from({ length: 22 }, (_, index) => <i key={index} style={{ '--ring': index }} />)}
          </div>
          <div className="art-coordinate">N <span /> E</div>
        </div>
      </div>
    </section>
  )
}
