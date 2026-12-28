import { createContext, useContext, useEffect, useState } from 'react'
import { flowers } from '../data/flowers'
import { load, save } from '../utils/localStorage'

const Ctx = createContext()
export const useBouquet = () => useContext(Ctx)
export const emptyBouquet = { items: {}, wrap: 'Classic cream', ribbon: 'Pink satin', style: 'Classic Round',
  to: '', from: '', occasion: 'Birthday', message: '', card: 'Soft pink floral' }

export function BouquetProvider({ children }) {
  const [bouquet, setBouquet] = useState(() => load('draft', emptyBouquet))
  const [saved, setSaved] = useState(() => load('creations', []))
  useEffect(() => { save('draft', bouquet) }, [bouquet])

  const update = (changes) => setBouquet((b) => ({ ...b, ...changes }))
  // items looks like { Rose: { qty: 2, colour: 'red' } }
  const changeQty = (id, step) => setBouquet((b) => {
    const items = { ...b.items }
    const old = items[id] || { qty: 0, colour: flowers.find((f) => f.id === id).colours[0] }
    const qty = Math.min(old.qty + step, 12)
    if (qty <= 0) delete items[id]
    else items[id] = { ...old, qty }
    return { ...b, items }
  })
  const setColour = (id, colour) => setBouquet((b) => ({ ...b, items: { ...b.items, [id]: { ...b.items[id], colour } } }))
  const storeCreations = (list) => { const ok = save('creations', list); if (ok) setSaved(list); return ok }
  const total = Object.values(bouquet.items).reduce((sum, i) => sum + i.qty, 0)

  return <Ctx.Provider value={{ bouquet, setBouquet, update, changeQty, setColour, total, saved, storeCreations }}>{children}</Ctx.Provider>
}
