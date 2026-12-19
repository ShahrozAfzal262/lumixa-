import { items, money } from '../data'

export default function EditionPicker({ name, ids, value, onChange }) {
  return (
    <fieldset>
      <legend>Edition</legend>
      {ids.map((id) => (
        <label key={id}>
          <input type="radio" name={name} checked={id === value} onChange={() => onChange(id)} />
          <span><b>{items[id].name}</b>{items[id].note}</span>
          <strong>{money(items[id].price)}</strong>
        </label>
      ))}
    </fieldset>
  )
}
