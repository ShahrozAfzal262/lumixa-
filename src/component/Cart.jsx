import { useState } from 'react'
import Modal from './Modal'
import BuyLink from './BuyLink'
import { items, money } from '../data'

export default function Cart({ cart, onChange, onClose }) {
  const [notice, setNotice] = useState('')
  const lines = Object.entries(cart)
  const total = lines.reduce((sum, [id, count]) => sum + items[id].price * count, 0)

  return (
    <Modal className="cart" label="Cart" onClose={onClose}>
      <h2>Cart</h2>
      {lines.length === 0 ? (
        <p className="cart-empty">Your cart is empty. Click any picture to see details and add it.</p>
      ) : (
        <>
          <ul className="cart-lines">
            {lines.map(([id, count]) => (
              <li key={id}>
                <img src={items[id].image} alt="" />
                <div>
                  <b>{items[id].name}</b>
                  <div className="steps">
                    <button onClick={() => onChange(id, -1)} aria-label={`One less ${items[id].name}`}>−</button>
                    <span>{count}</span>
                    <button onClick={() => onChange(id, 1)} aria-label={`One more ${items[id].name}`}>+</button>
                  </div>
                </div>
                <div className="line-end">
                  <b>{money(items[id].price * count)}</b>
                  <button onClick={() => onChange(id, -count)} aria-label={`Remove ${items[id].name}`}>Remove</button>
                </div>
              </li>
            ))}
          </ul>
          <p className="total"><span>Total</span><b>{money(total)}</b></p>
          {/* TODO: send the cart to a real payment page here. */}
          <BuyLink as="button" onClick={() => setNotice('Online payment is not available yet.')}>Checkout</BuyLink>
          <p className="status" role="status">{notice}</p>
        </>
      )}
    </Modal>
  )
}
