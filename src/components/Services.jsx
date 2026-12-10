import { PanelsTopLeft, CodeXml, Waypoints } from 'lucide-react'

const services = [
  { icon: PanelsTopLeft, name: 'Web Design', description: 'Distinctive, intuitive websites that make your offer clear and give people a reason to explore.' },
  { icon: CodeXml, name: 'Web Development', description: 'Fast, accessible builds that work across devices and are easy for your team to maintain.' },
  { icon: Waypoints, name: 'Digital Strategy', description: 'A focused plan for your audience, content and priorities before you invest in the build.' },
]

export default function Services() {
  return (
    <section className="services" id="services" aria-labelledby="services-title">
      <div className="shell section-space">
        <div className="section-heading">
          <div><p className="eyebrow"><span /> Services</p><h2 id="services-title">What we do</h2></div>
          <p>Bring us in for a specific challenge or work with us from strategy through launch.</p>
        </div>
        <div className="service-grid">
          {services.map(({ icon: Icon, name, description }) => (
            <article key={name}>
              <div className="service-icon"><Icon size={22} aria-hidden="true" /></div>
              <h3>{name}</h3><p>{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
