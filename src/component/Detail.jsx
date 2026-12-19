import { useState } from 'react'
import Modal from './Modal'
import BuyLink from './BuyLink'
import EditionPicker from './EditionPicker'
import { items, money } from '../data'

export default function Detail({ item, onAdd, onClose }) {
  const [id, setId] = useState(item.buy[0])

  return (
    <Modal className="detail" label={item.title} onClose={onClose}>
      <div className={`detail-pic ${item.cls ?? ''}`}>
        {item.cls ? <div className="closeup" /> : <img src={item.image} alt="" />}
      </div>
      <div className="detail-text">
        <h2>{item.title}</h2>
        <p>{item.text}</p>
        <ul>{item.points.map((point) => <li key={point}>{point}</li>)}</ul>
        {item.buy.length > 1
          ? <EditionPicker name="detail-edition" ids={item.buy} value={id} onChange={setId} />
          : <p className="detail-price">{money(items[id].price)}</p>}
        <BuyLink as="button" onClick={() => onAdd(id)}>Add to cart</BuyLink>
      </div>
    </Modal>
  )
}
