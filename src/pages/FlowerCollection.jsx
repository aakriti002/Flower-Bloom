import { useState } from 'react'
import FlowerCard from '../components/FlowerCard'
import Button from '../components/Button'
import { flowers } from '../data/flowers'
export default function FlowerCollection() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All Flowers')
  const shown = flowers.filter((f) => (category === 'All Flowers' || f.category === category) && f.name.toLowerCase().includes(search.trim().toLowerCase()))
  return (<>
    <h1>Flower collection and guide</h1>
    <input className="field" placeholder="Search flowers by name" value={search} onChange={(e) => setSearch(e.target.value)} />
    <div className="my-4 flex flex-wrap gap-2">
      {['All Flowers', 'Romantic', 'Cheerful', 'Elegant', 'Classic'].map((c) => <button key={c} className={`chip ${category === c ? 'on' : ''}`} onClick={() => setCategory(c)}>{c}</button>)}
      <Button to="/create">Go to builder</Button>
    </div>
    {shown.length === 0 && <p>No flowers match your search.</p>}
    <div className="grid-cards">{shown.map((f) => <FlowerCard key={f.id} flower={f} />)}</div>
  </>)
}
