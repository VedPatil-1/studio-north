import { PanelsTopLeft, CodeXml, Waypoints } from 'lucide-react'

const services = [
  { icon: PanelsTopLeft, name: 'Digital Experience Design', description: 'Make your offer easy to understand with a distinctive visual identity, clear journeys and intuitive interfaces.' },
  { icon: CodeXml, name: 'Web Development', description: 'Launch a fast, accessible website with a maintainable foundation that can evolve with your business.' },
  { icon: Waypoints, name: 'Brand & Digital Strategy', description: 'Define your audience, sharpen your positioning and decide where to invest before you start building.' },
]

export default function Services() {
  return (
    <section className="services" id="services" tabIndex={-1} aria-labelledby="services-title">
      <div className="shell section-space">
        <div className="section-heading" data-reveal>
          <div><p className="eyebrow"><span /> Services</p><h2 id="services-title">What we do</h2></div>
          <p>Work with us on a specific challenge or bring us in from the first conversation through launch.</p>
        </div>
        <ol className="service-grid" data-reveal>
          {services.map(({ icon: Icon, name, description }, index) => (
            <li key={name}>
              <div className="service-top"><div className="service-icon"><Icon size={25} aria-hidden="true" /></div><span aria-hidden="true">0{index + 1}</span></div>
              <h3>{name}</h3><p>{description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
