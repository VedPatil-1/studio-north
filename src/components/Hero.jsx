import { Compass, ScanLine } from 'lucide-react'

export default function Hero() {
  return (
    <section className="shell hero" id="home" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="eyebrow"><span /> Independent digital studio</p>
        <h1 id="hero-title">Let’s Build Something That Moves Your <em>Business Forward.</em></h1>
        <p className="hero-description">Studio North brings web design, development and digital strategy together to create a clearer, more useful digital presence for your business.</p>
        <div className="flex flex-wrap gap-3">
          <a className="button" href="#contact">Start Your Project</a>
          <a className="button button-secondary" href="#services">Explore Our Services</a>
        </div>
        <ul className="trust">
          <li><Compass size={17} aria-hidden="true" /> Project-focused approach</li>
          <li><ScanLine size={17} aria-hidden="true" /> Client-first process</li>
        </ul>
      </div>
      <div className="hero-art" aria-hidden="true">
        <div className="art-frame" />
        <i className="cross cross-top">+</i><i className="cross cross-bottom">+</i>
        <div className="orbit">
          {Array.from({ length: 23 }, (_, index) => <i key={index} style={{ '--ring': index }} />)}
        </div>
        <div className="art-legend"><span>STUDIO NORTH</span><span>DESIGN IN MOTION</span></div>
      </div>
    </section>
  )
}
