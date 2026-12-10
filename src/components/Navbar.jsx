import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'

export const studioLinks = [['Work', '#work'], ['Services', '#services'], ['Process', '#process']]

export function Brand() {
  return <a className="brand" href="#home"><img src="/north.svg" width="38" height="38" alt="" /><span>STUDIO<br />NORTH</span></a>
}

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const toggle = useRef(null)

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 12)
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])

  function onKeyDown(event) {
    if (event.key === 'Escape' && open) {
      setOpen(false)
      toggle.current.focus()
    }
  }

  function closeMenu(event) {
    if (open) document.querySelector(event.currentTarget.hash)?.focus({ preventScroll: true })
    setOpen(false)
  }

  return (
    <header className={scrolled ? 'site-header scrolled' : 'site-header'} onKeyDown={onKeyDown}>
      <div className="shell header-inner">
        <Brand />
        <button ref={toggle} type="button" className="menu-toggle" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="primary-nav" onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
        <nav id="primary-nav" className={open ? 'nav open' : 'nav'} aria-label="Main navigation">
          {studioLinks.map(([label, href]) => <a key={href} href={href} onClick={closeMenu}>{label}</a>)}
          <a className="button button-small" href="#contact" onClick={closeMenu}>Let’s Talk <ArrowUpRight size={16} aria-hidden="true" /></a>
        </nav>
      </div>
    </header>
  )
}
