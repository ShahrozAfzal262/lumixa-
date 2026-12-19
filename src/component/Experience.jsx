import { useState } from 'react'
import { games } from '../data'

export default function Experience({ onOpen }) {
  const [active, setActive] = useState(0)

  return (
    <section className="panel" id="experience">
      <h2>Games</h2>
      <div className="worlds">
        {games.map((game, i) => (
          <button key={game.title} className={`world ${i === active ? 'active' : ''}`}
            onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)} onClick={() => onOpen(game)}>
            <img src={game.image} alt="" loading="lazy" />
            <span className="world-text">
              <b>{game.title}</b>
              <span>{game.text}</span>
            </span>
          </button>
        ))}
      </div>
    </section>
  )
}
