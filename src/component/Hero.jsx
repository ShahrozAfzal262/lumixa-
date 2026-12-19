import BuyLink from './BuyLink'
import { controller, items, money } from '../data'

export default function Hero({ onOpen }) {
  return (
    <section className="hero" id="top">
      <div className="screen" aria-hidden="true"><div className="podium" /></div>
      <svg className="notch" viewBox="0 0 670 64" aria-hidden="true">
        <path d="M0 0C62 0 62 62 124 62H546C608 62 608 0 670 0Z" />
      </svg>

      <h1>Feel every move</h1>

      <div className="stage">
        <button className="pic" aria-label="Lumixa controller: see details" onClick={() => onOpen(controller)}>
          <img className="controller" src={controller.image} width="1480" height="1150" alt="" />
        </button>
        <i className="dot dot-a" />
        <i className="dot dot-b" />
        <p className="grip-note">Soft grip</p>
        <p className="price">
          From
          <strong>{money(items.core.price)}</strong>
          Taxes free
        </p>
      </div>

      <div className="intro">
        <p>A gaming controller that is fast, comfortable and easy to use.</p>
        <BuyLink href="#pricing">Buy now</BuyLink>
      </div>
    </section>
  )
}
