import { useEffect, useState } from 'react'
import { links } from '../data'

export default function Navbar({ count, onCart }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const update = () => setScrolled(scrollY > 30)
    update()
    addEventListener('scroll', update, { passive: true })
    return () => removeEventListener('scroll', update)
  }, [])

  return (
    <header className={`nav ${scrolled || open ? 'solid' : ''}`}>
      <a className="logo" href="#top">LUMIXA</a>
      <nav id="menu" className={open ? 'open' : ''}>
        {links.map((link) => (
          <a key={link} href={`#${link.toLowerCase()}`} onClick={() => setOpen(false)}>{link}</a>
        ))}
      </nav>
      <button className="start" onClick={onCart}>Cart ({count})</button>
      <button className="menu-btn" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
        {open ? 'Close' : 'Menu'}
      </button>
    </header>
  )
}
