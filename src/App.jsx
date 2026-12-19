import { useEffect, useState } from 'react'
import Navbar from './component/Navbar'
import Hero from './component/Hero'
import Story from './component/Story'
import Product from './component/Product'
import Technology from './component/Technology'
import Experience from './component/Experience'
import Pricing from './component/Pricing'
import Footer from './component/Footer'
import Detail from './component/Detail'
import Cart from './component/Cart'
import { items } from './data'

// The cart is { itemId: quantity } and is kept in the browser between visits.
const loadCart = () => {
  try {
    const saved = Object.entries(JSON.parse(localStorage.getItem('lumixa-cart')) ?? {})
    return Object.fromEntries(saved.filter(([id, count]) => items[id] && Number.isInteger(count) && count > 0))
  } catch {
    return {}
  }
}

export default function App() {
  const [cart, setCart] = useState(loadCart)
  const [cartOpen, setCartOpen] = useState(false)
  const [detail, setDetail] = useState(null)

  useEffect(() => {
    try {
      localStorage.setItem('lumixa-cart', JSON.stringify(cart))
    } catch {
      // Storage is blocked: the cart still works until the page is closed.
    }
  }, [cart])

  const change = (id, by) =>
    setCart((old) => {
      const next = { ...old, [id]: (old[id] ?? 0) + by }
      if (next[id] <= 0) delete next[id]
      return next
    })

  const add = (id) => {
    change(id, 1)
    setDetail(null)
    setCartOpen(true)
  }

  const count = Object.values(cart).reduce((sum, n) => sum + n, 0)

  return (
    <>
      <Navbar count={count} onCart={() => setCartOpen(true)} />
      <main>
        <Hero onOpen={setDetail} />
        <Story />
        <Product onOpen={setDetail} />
        <Technology />
        <Experience onOpen={setDetail} />
        <Pricing onOpen={setDetail} onAdd={add} />
      </main>
      <Footer />
      {detail && <Detail item={detail} onAdd={add} onClose={() => setDetail(null)} />}
      {cartOpen && <Cart cart={cart} onChange={change} onClose={() => setCartOpen(false)} />}
    </>
  )
}
