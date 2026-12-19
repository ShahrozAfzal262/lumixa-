import { useState } from 'react'
import BuyLink from './BuyLink'
import EditionPicker from './EditionPicker'
import { controller } from '../data'

export default function Pricing({ onOpen, onAdd }) {
  const [id, setId] = useState('core')

  return (
    <section className="pricing" id="pricing">
      <button className="pic" aria-label="Lumixa controller: see details" onClick={() => onOpen(controller)}>
        <img src={controller.image} alt="" loading="lazy" width="1480" height="1150" />
      </button>
      <form onSubmit={(e) => { e.preventDefault(); onAdd(id) }}>
        <h2>Pricing</h2>
        <EditionPicker name="edition" ids={controller.buy} value={id} onChange={setId} />
        <BuyLink as="button" type="submit">Add to cart</BuyLink>
      </form>
    </section>
  )
}
