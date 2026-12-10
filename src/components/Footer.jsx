import { ArrowUpRight } from 'lucide-react'
import { Brand, studioLinks } from './Navbar'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="shell">
        <div className="footer-main">
          <div><Brand /><p>An independent studio for design, development and digital strategy.</p></div>
          <nav aria-label="Footer navigation">{studioLinks.map(([label, href]) => <a key={href} href={href}>{label}</a>)}</nav>
          <a className="button button-secondary" href="#contact">Let’s Talk <ArrowUpRight size={17} aria-hidden="true" /></a>
        </div>
        <div className="footer-bottom"><p>© {new Date().getFullYear()} Studio North</p><a className="back-top" href="#home">Back to top</a></div>
      </div>
    </footer>
  )
}
