import { useMemo, useState } from 'react'
import './index.css'
import './App.css'

const PRODUCTS = [
  { id: 1, name: 'Vintage Backpack', category: 'Bags', price: 59.99 },
  { id: 2, name: 'Leather Boots', category: 'Shoes', price: 129.99 },
  { id: 3, name: 'Classic Watch', category: 'Accessories', price: 199.0 },
  { id: 4, name: 'Denim Jacket', category: 'Clothing', price: 89.5 },
  { id: 5, name: 'Canvas Sneakers', category: 'Shoes', price: 49.99 },
  { id: 6, name: 'Crossbody Bag', category: 'Bags', price: 39.99 },
]

const CATEGORY_STYLES = {
  Bags: { badge: 'bg-amber-100 text-amber-800', border: 'border-amber-200' },
  Shoes: { badge: 'bg-emerald-100 text-emerald-800', border: 'border-emerald-200' },
  Accessories: { badge: 'bg-violet-100 text-violet-800', border: 'border-violet-200' },
  Clothing: { badge: 'bg-sky-100 text-sky-800', border: 'border-sky-200' },
  default: { badge: 'bg-gray-100 text-gray-800', border: 'border-gray-200' },
}

function currency(n) {
  return n.toLocaleString(undefined, { style: 'currency', currency: 'USD' })
}

function App() {
  const [category, setCategory] = useState('All')
  const [maxPrice, setMaxPrice] = useState('')
  const [cart, setCart] = useState([])

  const categories = useMemo(() => [
    'All',
    ...Array.from(new Set(PRODUCTS.map((p) => p.category))),
  ], [])

  const filtered = useMemo(() => {
    return PRODUCTS.filter((p) => {
      if (category !== 'All' && p.category !== category) return false
      if (maxPrice && p.price > Number(maxPrice)) return false
      return true
    })
  }, [category, maxPrice])

  function addToCart(product) {
    setCart((c) => {
      const existing = c.find((i) => i.id === product.id)
      if (existing) {
        return c.map((i) => (i.id === product.id ? { ...i, qty: i.qty + 1 } : i))
      }
      return [...c, { ...product, qty: 1 }]
    })
  }

  function removeFromCart(id) {
    setCart((c) => c.filter((i) => i.id !== id))
  }

  function changeQty(id, qty) {
    setCart((c) => c.map((i) => (i.id === id ? { ...i, qty: Math.max(1, qty) } : i)))
  }

  const total = useMemo(() => cart.reduce((s, i) => s + i.price * i.qty, 0), [cart])

  return (
    <div className="min-h-screen p-6 bg-gray-100">
      <header className="max-w-6xl mx-auto mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Simple E‑Commerce</h1>
        <div className="text-sm text-gray-700">Cart items: {cart.length}</div>
      </header>

      <main className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
        <section className="md:col-span-2">
          <div className="mb-4 flex gap-4 items-center">
            <label className="flex items-center gap-2">
              <span className="text-sm">Category</span>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="ml-2 px-2 py-1 border rounded"
              >
                {categories.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex items-center gap-2">
              <span className="text-sm">Max price</span>
              <input
                type="number"
                min="0"
                step="0.01"
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
                placeholder="No limit"
                className="ml-2 px-2 py-1 border rounded w-32"
              />
            </label>

            <button
              onClick={() => {
                setCategory('All')
                setMaxPrice('')
              }}
              className="ml-auto px-3 py-1 bg-gray-200 rounded"
            >
              Reset
            </button>
          </div>

          <ul className="space-y-4">
            {filtered.map((p) => (
              <li
                key={p.id}
                className={`card flex items-center justify-between border ${
                  (CATEGORY_STYLES[p.category] || CATEGORY_STYLES.default).border
                } ${
                  p.category === 'Bags'
                    ? 'border-bags'
                    : p.category === 'Shoes'
                    ? 'border-shoes'
                    : p.category === 'Accessories'
                    ? 'border-accessories'
                    : p.category === 'Clothing'
                    ? 'border-clothing'
                    : 'border-default'
                }`}
              >
                <div>
                  <div className="text-lg font-medium">{p.name}</div>
                  <div className="mt-1">
                    <span
                      className={`inline-block text-xs font-medium px-2 py-0.5 rounded ${
                          (CATEGORY_STYLES[p.category] || CATEGORY_STYLES.default).badge
                        } ${
                          p.category === 'Bags'
                            ? 'badge-bags'
                            : p.category === 'Shoes'
                            ? 'badge-shoes'
                            : p.category === 'Accessories'
                            ? 'badge-accessories'
                            : p.category === 'Clothing'
                            ? 'badge-clothing'
                            : 'badge-default'
                        }`}
                    >
                      {p.category}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-lg font-semibold">{currency(p.price)}</div>
                  <button
                    onClick={() => addToCart(p)}
                    className="px-3 py-1 bg-indigo-600 text-white rounded"
                  >
                    Add
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <aside className="space-y-4">
          <div className="card">
            <h2 className="font-semibold mb-2">Cart</h2>
            {cart.length === 0 ? (
              <div className="text-sm text-gray-500">Your cart is empty</div>
            ) : (
              <ul className="space-y-2">
                {cart.map((item) => (
                  <li key={item.id} className="flex items-center justify-between gap-2">
                    <div>
                      <div className="font-medium">{item.name}</div>
                      <div className="text-sm text-gray-500">{currency(item.price)}</div>
                    </div>
                    <div className="flex items-center gap-2">
                      <input
                        aria-label={`qty-${item.id}`}
                        type="number"
                        min="1"
                        value={item.qty}
                        onChange={(e) => changeQty(item.id, Number(e.target.value))}
                        className="w-16 px-2 py-1 border rounded text-sm"
                      />
                      <button onClick={() => removeFromCart(item.id)} className="text-sm text-red-600">Remove</button>
                    </div>
                  </li>
                ))}
              </ul>
            )}

            <div className="mt-4 border-t pt-3 flex items-center justify-between">
              <div className="font-semibold">Total</div>
              <div className="font-semibold">{currency(total)}</div>
            </div>
          </div>

          <div className="card">
            <h3 className="font-medium mb-2">Summary</h3>
            <div className="text-sm text-gray-600">Items in cart: {cart.reduce((s, i) => s + i.qty, 0)}</div>
          </div>
        </aside>
      </main>
    </div>
  )
}

export default App
