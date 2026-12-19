import { parts } from '../data'

export default function Product({ onOpen }) {
  return (
    <section className="panel" id="product">
      <h2>The controller</h2>
      <div className="parts">
        {parts.map((part) => (
          <article key={part.cls} className={`part ${part.cls}`}>
            <button className="closeup" aria-label={`${part.title}: see details`} onClick={() => onOpen(part)} />
            <h3>{part.title}</h3>
            <p>{part.text}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
