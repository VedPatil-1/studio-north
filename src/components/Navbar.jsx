import { useRef, useState } from 'react'
import { Menu, X } from 'lucide-react'

const links = [['Home', '#home'], ['Services', '#services'], ['Process', '#process'], ['Contact', '#contact']]

export function Brand() {
  return <a className="brand" href="#home"><img src="/north.svg" width="33" height="33" alt="" /> STUDIO NORTH</a>
}

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const toggle = useRef(null)

  function onKeyDown(event) {
    if (event.key === 'Escape' && open) {
      setOpen(false)
      toggle.current.focus()
    }
  }

  return (
    <header className="site-header" onKeyDown={onKeyDown}>
      <div className="shell header-inner">
        <Brand />
        <button ref={toggle} type="button" className="menu-toggle" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="primary-nav" onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
        <nav id="primary-nav" className={open ? 'nav open' : 'nav'} aria-label="Main navigation">
          {links.map(([label, href]) => <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>)}
          <a className="button button-small" href="#contact" onClick={() => setOpen(false)}>Book a Free Consultation</a>
        </nav>
      </div>
    </header>
  )
}
