import BuyLink from './BuyLink'
import { links } from '../data'

// Links are shown like the button hints at the bottom of a console game.
const keys = ['A', 'B', 'X', 'Y']

export default function Footer() {
  return (
    <footer>
      <div className="foot-main">
        <h2>Ready to play?</h2>
        <p>Get your controller today.</p>
        <BuyLink href="#pricing">Buy now</BuyLink>
      </div>
      <div className="foot-bar">
        <a className="logo" href="#top">LUMIXA</a>
        <nav aria-label="Footer">
          {links.map((link, i) => (
            <a key={link} href={`#${link.toLowerCase()}`}><i aria-hidden="true">{keys[i]}</i>{link}</a>
          ))}
        </nav>
        <small>© 2026 Lumixa</small>
      </div>
    </footer>
  )
}
